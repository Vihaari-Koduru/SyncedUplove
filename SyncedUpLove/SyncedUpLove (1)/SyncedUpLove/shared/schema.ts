import { pgTable, text, serial, integer, date, time, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

// Data models for compatibility calculation
export const person = pgTable("person", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  gender: text("gender").notNull(),
  dateOfBirth: text("date_of_birth").notNull(),
  timeOfBirth: text("time_of_birth").notNull(),
  placeOfBirth: text("place_of_birth").notNull(),
});

export const insertPersonSchema = createInsertSchema(person).pick({
  name: true,
  gender: true,
  dateOfBirth: true,
  timeOfBirth: true,
  placeOfBirth: true,
});

export type InsertPerson = z.infer<typeof insertPersonSchema>;
export type Person = typeof person.$inferSelect;

export const compatibility = pgTable("compatibility", {
  id: serial("id").primaryKey(),
  person1Id: integer("person1_id").notNull(),
  person2Id: integer("person2_id").notNull(),
  overallScore: integer("overall_score").notNull(),
  communicationScore: integer("communication_score").notNull(),
  emotionalScore: integer("emotional_score").notNull(),
  physicalScore: integer("physical_score").notNull(),
  spiritualScore: integer("spiritual_score").notNull(),
});

export const insertCompatibilitySchema = createInsertSchema(compatibility).pick({
  person1Id: true,
  person2Id: true,
  overallScore: true,
  communicationScore: true,
  emotionalScore: true,
  physicalScore: true,
  spiritualScore: true,
});

export type InsertCompatibility = z.infer<typeof insertCompatibilitySchema>;
export type Compatibility = typeof compatibility.$inferSelect;

// Input schema for compatibility calculation
export const compatibilityRequestSchema = z.object({
  person1: z.object({
    name: z.string().min(2, { message: "Name is required" }),
    gender: z.string().min(1, { message: "Gender is required" }),
    dateOfBirth: z.string().min(1, { message: "Date of birth is required" }),
    timeOfBirth: z.string().min(1, { message: "Time of birth is required" }),
    placeOfBirth: z.string().min(2, { message: "Place of birth is required" }),
  }),
  person2: z.object({
    name: z.string().min(2, { message: "Name is required" }),
    gender: z.string().min(1, { message: "Gender is required" }),
    dateOfBirth: z.string().min(1, { message: "Date of birth is required" }),
    timeOfBirth: z.string().min(1, { message: "Time of birth is required" }),
    placeOfBirth: z.string().min(2, { message: "Place of birth is required" }),
  }),
});

export type CompatibilityRequest = z.infer<typeof compatibilityRequestSchema>;

// Response schema for compatibility calculation
export const zodiacSignSchema = z.object({
  name: z.string(),
  element: z.string(),
  quality: z.string(),
  ruler: z.string(),
  symbol: z.string(),
  dates: z.string(),
});

export type ZodiacSign = z.infer<typeof zodiacSignSchema>;

export const personHoroscopeSchema = z.object({
  name: z.string(),
  sign: zodiacSignSchema,
  moonSign: z.string(),
  risingSign: z.string(),
  venus: z.string(),
  mars: z.string(),
  description: z.string(),
});

export type PersonHoroscope = z.infer<typeof personHoroscopeSchema>;

export const improvementSuggestionSchema = z.object({
  title: z.string(),
  description: z.string(),
  icon: z.string(),
});

export type ImprovementSuggestion = z.infer<typeof improvementSuggestionSchema>;

export const compatibilityResponseSchema = z.object({
  overallScore: z.number(),
  title: z.string(),
  description: z.string(),
  communicationScore: z.number(),
  emotionalScore: z.number(),
  physicalScore: z.number(),
  spiritualScore: z.number(),
  person1Horoscope: personHoroscopeSchema,
  person2Horoscope: personHoroscopeSchema,
  improvementSuggestions: z.array(improvementSuggestionSchema),
});

export type CompatibilityResponse = z.infer<typeof compatibilityResponseSchema>;
