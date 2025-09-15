import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { compatibilityRequestSchema } from "@shared/schema";
import { calculateCompatibilityResults } from "./zodiac";

export async function registerRoutes(app: Express): Promise<Server> {
  // API route to calculate compatibility
  app.post("/api/compatibility", async (req, res) => {
    try {
      // Validate the request body
      const result = compatibilityRequestSchema.safeParse(req.body);
      
      if (!result.success) {
        return res.status(400).json({ 
          message: "Invalid input", 
          errors: result.error.format() 
        });
      }
      
      // Calculate compatibility results
      const compatibilityResults = calculateCompatibilityResults(result.data);
      
      // Return the results
      return res.json(compatibilityResults);
    } catch (error) {
      console.error("Error calculating compatibility:", error);
      return res.status(500).json({ message: "Failed to calculate compatibility" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
