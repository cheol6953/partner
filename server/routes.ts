import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import type { NtsVerificationResult, InsertFranchise } from "@shared/schema";
import * as XLSX from "xlsx";

// NTS API URL for business status check
const NTS_API_URL = "https://api.odcloud.kr/api/nts-businessman/v1/status";

// Helper function to verify business registration with NTS API
async function verifyBusinessWithNTS(businessNumber: string): Promise<NtsVerificationResult | null> {
  const apiKey = process.env.DATA_GO_KR_API_KEY;
  
  if (!apiKey) {
    console.error("DATA_GO_KR_API_KEY is not set");
    return null;
  }

  // Remove hyphens from business number
  const cleanedNumber = businessNumber.replace(/-/g, "");

  try {
    const response = await fetch(`${NTS_API_URL}?serviceKey=${encodeURIComponent(apiKey)}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json",
      },
      body: JSON.stringify({
        b_no: [cleanedNumber]
      }),
    });

    if (!response.ok) {
      console.error("NTS API error:", response.status, await response.text());
      return null;
    }

    const result = await response.json();
    
    if (result.data && result.data.length > 0) {
      return result.data[0] as NtsVerificationResult;
    }
    
    return null;
  } catch (error) {
    console.error("Error calling NTS API:", error);
    return null;
  }
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  // Franchises Routes - List all franchises with optional filters
  app.get(api.franchises.list.path, async (req, res) => {
    try {
      const region = req.query.region as string | undefined;
      const name = req.query.name as string | undefined;
      const sortBy = (req.query.sortBy as 'viewCount' | 'recent') || undefined;

      const franchises = await storage.getFranchises({ region, name, sortBy });
      res.json(franchises);
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Failed to fetch franchises" });
    }
  });

  // Create a new franchise
  app.post(api.franchises.create.path, async (req, res) => {
    try {
      const input = api.franchises.create.input.parse(req.body);
      const franchise = await storage.createFranchise(input);
      res.status(201).json(franchise);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  // Get franchise by ID
  app.get("/api/franchises/:id", async (req, res) => {
    try {
      const id = Number(req.params.id);
      if (isNaN(id)) {
        return res.status(400).json({ message: "Invalid franchise ID" });
      }
      
      const franchise = await storage.getFranchiseById(id);
      
      if (!franchise) {
        return res.status(404).json({ message: "Franchise not found" });
      }

      res.json(franchise);
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Failed to fetch franchise" });
    }
  });

  // Increment view count for a franchise
  app.post("/api/franchises/:id/view", async (req, res) => {
    try {
      const id = Number(req.params.id);
      if (isNaN(id)) {
        return res.status(400).json({ message: "Invalid franchise ID" });
      }
      
      const franchise = await storage.getFranchiseById(id);
      
      if (!franchise) {
        return res.status(404).json({ message: "Franchise not found" });
      }

      const newViewCount = await storage.incrementViewCount(id);
      
      res.json({ viewCount: newViewCount });
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Failed to update view count" });
    }
  });

  // Verify business registration with NTS API
  app.post("/api/franchises/:id/verify", async (req, res) => {
    try {
      const id = Number(req.params.id);
      if (isNaN(id)) {
        return res.status(400).json({ message: "Invalid franchise ID" });
      }
      
      const franchise = await storage.getFranchiseById(id);
      
      if (!franchise) {
        return res.status(404).json({ message: "Franchise not found" });
      }

      // Call NTS API
      const verificationResult = await verifyBusinessWithNTS(franchise.businessRegistrationNumber);
      
      if (!verificationResult) {
        return res.status(503).json({ 
          message: "사업자 정보를 조회할 수 없습니다. API 키를 확인하거나 잠시 후 다시 시도해주세요." 
        });
      }

      // Update franchise with verification result
      const updatedFranchise = await storage.updateFranchiseVerification(id, verificationResult);
      
      res.json({
        franchise: updatedFranchise,
        verification: verificationResult
      });
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Failed to verify business registration" });
    }
  });

  // Excel upload for bulk franchise import
  app.post("/api/admin/upload-excel", async (req, res) => {
    try {
      const { data } = req.body;
      
      if (!data) {
        return res.status(400).json({ message: "No file data provided" });
      }

      // Decode base64 data
      const buffer = Buffer.from(data, "base64");
      const workbook = XLSX.read(buffer, { type: "buffer" });
      const sheetName = workbook.SheetNames[0];
      const worksheet = workbook.Sheets[sheetName];
      const jsonData = XLSX.utils.sheet_to_json(worksheet);

      // Facility type mapping
      const facilityTypeMap: Record<string, string> = {
        "리조트": "resort",
        "호텔": "hotel",
        "펜션": "pension",
        "음식점": "restaurant",
        "제과점": "bakery",
        "한정식": "korean_cuisine",
        "카페": "cafe",
        "디저트": "dessert",
        "건어물": "dried_goods",
        "수산물": "seafood",
        "박물관": "museum",
        "미술관": "art_gallery",
        "전시관": "exhibition",
        "문학관/촌": "literary_hall",
        "화/수목원": "botanical_garden",
        "캠핑장": "campsite",
        "휴양림": "retreat_forest",
        "자연동굴": "cave",
        "계곡/폭포": "waterfall",
        "공원/정원": "park_garden",
        "출렁다리": "suspension_bridge",
        "케이블카": "cable_car",
        "체험마을": "experience_village",
        "건강검진": "health_checkup",
        "차량수리": "car_repair",
        "체육시설": "sports_facility",
        "의료시설": "medical_facility",
        "병원/의원": "hospital_clinic",
        "기타": "other",
      };

      const results: { success: number; failed: number; errors: string[] } = {
        success: 0,
        failed: 0,
        errors: [],
      };

      for (const row of jsonData as Record<string, unknown>[]) {
        try {
          const facilityTypeKorean = String(row["시설유형"] || "기타").trim();
          const facilityType = facilityTypeMap[facilityTypeKorean] || "other";
          
          const phoneNumber = String(row["휴대전화번호"] || "").replace(/[^0-9]/g, "");
          let registrationPassword = "";
          if (phoneNumber.startsWith("010") && phoneNumber.length >= 11) {
            registrationPassword = phoneNumber.slice(3, 11);
          }

          const franchiseData: InsertFranchise = {
            facilityType: facilityType as InsertFranchise["facilityType"],
            name: String(row["상호명"] || "").trim(),
            ownerName: String(row["성명(대표자)"] || row["성명"] || "").trim() || null,
            phoneNumber: phoneNumber || null,
            registrationPassword: registrationPassword || null,
            location: String(row["소재지"] || "").trim(),
            businessRegistrationNumber: String(row["사업자등록증번호"] || row["사업자등록번호"] || "").trim(),
            businessStatus: "영업중",
            imageUrl: String(row["이미지"] || "").trim() || null,
            region: null,
          };

          if (!franchiseData.name || !franchiseData.location || !franchiseData.businessRegistrationNumber) {
            results.failed++;
            results.errors.push(`Row missing required fields: ${franchiseData.name || "Unknown"}`);
            continue;
          }

          await storage.createFranchise(franchiseData);
          results.success++;
        } catch (err) {
          results.failed++;
          results.errors.push(`Error processing row: ${err instanceof Error ? err.message : "Unknown error"}`);
        }
      }

      res.json(results);
    } catch (err) {
      console.error("Excel upload error:", err);
      res.status(500).json({ message: "Failed to process Excel file" });
    }
  });

  // Bulk verify business registrations (admin)
  app.post("/api/admin/verify-all", async (req, res) => {
    try {
      const franchises = await storage.getFranchises();
      const results: { id: number; success: boolean; message: string }[] = [];

      for (const franchise of franchises) {
        try {
          const verificationResult = await verifyBusinessWithNTS(franchise.businessRegistrationNumber);
          
          if (verificationResult) {
            await storage.updateFranchiseVerification(franchise.id, verificationResult);
            results.push({ 
              id: franchise.id, 
              success: true, 
              message: verificationResult.b_stt || "확인됨" 
            });
          } else {
            results.push({ 
              id: franchise.id, 
              success: false, 
              message: "API 조회 실패" 
            });
          }
          
          // Small delay to avoid rate limiting
          await new Promise(resolve => setTimeout(resolve, 100));
        } catch (err) {
          results.push({ 
            id: franchise.id, 
            success: false, 
            message: "오류 발생" 
          });
        }
      }

      res.json({ results });
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Failed to verify businesses" });
    }
  });

  return httpServer;
}
