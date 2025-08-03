import { z } from "zod";

// Tool request/response schemas
export const titleGeneratorSchema = z.object({
  topic: z.string().min(1, "Topic is required"),
  audience: z.string().min(1, "Target audience is required"),
  hook: z.string().min(1, "Emotional hook is required"),
  format: z.string().min(1, "Video format is required"),
  competitor: z.string().optional(),
  keywords: z.string().min(1, "Keywords are required"),
});

export const descriptionGeneratorSchema = z.object({
  topic: z.string().min(1, "Topic is required"),
  audience: z.string().min(1, "Target audience is required"),
  cta: z.string().min(1, "Call-to-action goal is required"),
  relatedContent: z.string().optional(),
  monetization: z.string().min(1, "Monetization type is required"),
  hookStyle: z.string().min(1, "Hook style is required"),
});

export const scriptGeneratorSchema = z.object({
  format: z.string().min(1, "Video format is required"),
  length: z.string().min(1, "Target length is required"),
  personality: z.string().min(1, "Host personality is required"),
  keyPoints: z.string().min(1, "Key points are required"),
  expertiseLevel: z.string().min(1, "Audience expertise level is required"),
  engagementElements: z.array(z.string()),
});

export const transcriptExtractorSchema = z.object({
  videoUrl: z.string().url("Please enter a valid YouTube URL"),
  format: z.string().min(1, "Format preference is required"),
  language: z.string().min(1, "Language is required"),
  contentFiltering: z.array(z.string()),
  exportFormat: z.string().min(1, "Export format is required"),
});

export const videoSummarizerSchema = z.object({
  videoUrl: z.string().url("Please enter a valid YouTube URL"),
  summaryLength: z.string().min(1, "Summary length is required"),
  focusArea: z.string().min(1, "Focus area is required"),
  targetAudience: z.string().min(1, "Target audience is required"),
  includeTimestamps: z.boolean(),
});

export const earningsCalculatorSchema = z.object({
  niche: z.string().min(1, "Channel niche is required"),
  monthlyViews: z.number().min(1, "Monthly views must be greater than 0"),
  geography: z.string().min(1, "Primary geography is required"),
  contentType: z.string().min(1, "Content type is required"),
  monetizationMethods: z.array(z.string()).min(1, "Select at least one monetization method"),
  authorityLevel: z.string().min(1, "Channel authority level is required"),
});

export const rankTrackerSchema = z.object({
  keywords: z.string().min(1, "Target keywords are required"),
  competitors: z.string().optional(),
  location: z.string().min(1, "Geographic location is required"),
  deviceType: z.string().min(1, "Device type is required"),
  timePeriod: z.string().min(1, "Time period is required"),
  contentFormat: z.string().min(1, "Content format is required"),
});

export const keywordResearchSchema = z.object({
  seedKeyword: z.string().min(1, "Seed keyword is required"),
  contentFormat: z.string().min(1, "Content format is required"),
  competition: z.string().min(1, "Competition level preference is required"),
  geographic: z.string().min(1, "Geographic targeting is required"),
  seasonal: z.boolean(),
  expansion: z.boolean(),
});

export const channelAuditSchema = z.object({
  channelUrl: z.string().url("Please enter a valid channel URL"),
  focusAreas: z.array(z.string()).min(1, "Select at least one focus area"),
  timeframe: z.string().min(1, "Comparison timeframe is required"),
  competitors: z.string().optional(),
  priorityMetrics: z.array(z.string()).min(1, "Select at least one priority metric"),
});

export const hashtagGeneratorSchema = z.object({
  category: z.string().min(1, "Content category is required"),
  mood: z.string().min(1, "Video mood/vibe is required"),
  targetReach: z.string().min(1, "Target reach is required"),
  trending: z.string().optional(),
  audienceSize: z.string().min(1, "Audience size preference is required"),
});

export const tagExtractorSchema = z.object({
  videoUrl: z.string().url("Please enter a valid YouTube URL"),
  analysisDepth: z.string().min(1, "Analysis depth is required"),
  exportFormat: z.string().min(1, "Export format is required"),
});

export const tagGeneratorSchema = z.object({
  topic: z.string().min(1, "Video topic is required"),
  competitorUrls: z.string().optional(),
  searchVolume: z.string().min(1, "Target search volume is required"),
  geographic: z.string().min(1, "Geographic targeting is required"),
  seasonal: z.string().optional(),
});

// Response types
export type ToolResponse = {
  success: boolean;
  data?: any;
  error?: string;
};

// Type exports
export type TitleGeneratorRequest = z.infer<typeof titleGeneratorSchema>;
export type DescriptionGeneratorRequest = z.infer<typeof descriptionGeneratorSchema>;
export type ScriptGeneratorRequest = z.infer<typeof scriptGeneratorSchema>;
export type TranscriptExtractorRequest = z.infer<typeof transcriptExtractorSchema>;
export type VideoSummarizerRequest = z.infer<typeof videoSummarizerSchema>;
export type EarningsCalculatorRequest = z.infer<typeof earningsCalculatorSchema>;
export type RankTrackerRequest = z.infer<typeof rankTrackerSchema>;
export type KeywordResearchRequest = z.infer<typeof keywordResearchSchema>;
export type ChannelAuditRequest = z.infer<typeof channelAuditSchema>;
export type HashtagGeneratorRequest = z.infer<typeof hashtagGeneratorSchema>;
export type TagExtractorRequest = z.infer<typeof tagExtractorSchema>;
export type TagGeneratorRequest = z.infer<typeof tagGeneratorSchema>;
