import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  // Franchises Routes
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

  app.get(api.franchises.view.path, async (req, res) => {
    try {
      const id = Number(req.params.id);
      const franchise = await storage.getFranchiseById(id);
      
      if (!franchise) {
        return res.status(404).json({ message: "Franchise not found" });
      }

      await storage.incrementViewCount(id);
      const updated = await storage.getFranchiseById(id);
      
      res.json({ viewCount: updated?.viewCount || 0 });
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Failed to update view count" });
    }
  });

  return httpServer;
}
