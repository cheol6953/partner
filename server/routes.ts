import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import { insertFranchiseSchema } from "@shared/schema";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  // Franchises Routes
  app.get(api.franchises.list.path, async (req, res) => {
    const franchises = await storage.getFranchises();
    res.json(franchises);
  });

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

  // Seed Data
  const existing = await storage.getFranchises();
  if (existing.length === 0) {
    console.log("Seeding franchises...");
    const seedData = [
      {
        facilityType: "restaurant",
        name: "Sample Dakgalbi",
        location: "Gangwon-do Chuncheon-si Joyang-dong",
        businessRegistrationNumber: "123-45-67890",
        businessStatus: "Active",
        imageUrl: "https://placehold.co/600x400/png?text=Dakgalbi"
      },
      {
        facilityType: "museum",
        name: "Chuncheon National Museum",
        location: "Gangwon-do Chuncheon-si Seoksa-dong",
        businessRegistrationNumber: "987-65-43210",
        businessStatus: "Active",
        imageUrl: "https://placehold.co/600x400/png?text=Museum"
      },
      {
        facilityType: "cafe",
        name: "River View Cafe",
        location: "Gangwon-do Chuncheon-si Gubongsan",
        businessRegistrationNumber: "555-55-55555",
        businessStatus: "Active",
        imageUrl: "https://placehold.co/600x400/png?text=Cafe"
      }
    ];

    for (const data of seedData) {
      // We need to parse it to ensure it matches the schema types (though we wrote it manually)
      // insertFranchiseSchema handles the parsing implicitly or we can just pass it if types align
      // But facilityType needs to be one of the enum values.
      try {
        await storage.createFranchise(data as any);
      } catch (e) {
        console.error("Failed to seed item:", e);
      }
    }
    console.log("Seeding complete.");
  }

  return httpServer;
}
