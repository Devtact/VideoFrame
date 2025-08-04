import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, boolean, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const videos = pgTable("videos", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  filename: text("filename").notNull(),
  originalName: text("original_name").notNull(),
  mimeType: text("mime_type").notNull(),
  size: integer("size").notNull(),
  duration: integer("duration"), // in seconds
  width: integer("width"),
  height: integer("height"),
  path: text("path").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const settings = pgTable("settings", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  key: text("key").notNull().unique(),
  value: text("value").notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const insertVideoSchema = createInsertSchema(videos).pick({
  filename: true,
  originalName: true,
  mimeType: true,
  size: true,
  duration: true,
  width: true,
  height: true,
  path: true,
});

export const insertSettingSchema = createInsertSchema(settings).pick({
  key: true,
  value: true,
});

export type InsertVideo = z.infer<typeof insertVideoSchema>;
export type Video = typeof videos.$inferSelect;
export type InsertSetting = z.infer<typeof insertSettingSchema>;
export type Setting = typeof settings.$inferSelect;

// Settings keys enum for type safety
export const SettingKeys = {
  DEFAULT_VIDEO_ID: 'defaultVideoId',
  AUTO_PLAY: 'autoPlay',
  AUTO_HIDE_CONTROLS: 'autoHideControls',
  LOOP_VIDEOS: 'loopVideos',
  DEFAULT_VOLUME: 'defaultVolume',
  SCALING_MODE: 'scalingMode',
  CONTROL_HIDE_DELAY: 'controlHideDelay',
} as const;

export type SettingKey = typeof SettingKeys[keyof typeof SettingKeys];
