import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import type { NtsVerificationResult } from "@shared/schema";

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
