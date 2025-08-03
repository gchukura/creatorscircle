import type { Express } from "express";
import { createServer, type Server } from "http";
import { z } from "zod";
import { 
  titleGeneratorSchema,
  descriptionGeneratorSchema,
  scriptGeneratorSchema,
  transcriptExtractorSchema,
  videoSummarizerSchema,
  earningsCalculatorSchema,
  rankTrackerSchema,
  keywordResearchSchema,
  channelAuditSchema,
  hashtagGeneratorSchema,
  tagExtractorSchema,
  tagGeneratorSchema
} from "@shared/schema";
import { claudeClient } from "./lib/claude";
import { youtubeClient } from "./lib/youtube.js";
import { 
  getTitlePrompt,
  getDescriptionPrompt,
  getScriptPrompt,
  getVideoSummarizerPrompt,
  getHashtagPrompt,
  getTagGeneratorPrompt,
  getKeywordResearchPrompt,
  getChannelAuditPrompt,
  getEarningsCalculatorPrompt
} from "./lib/prompts.js";

export async function registerRoutes(app: Express): Promise<Server> {
  
  // AI-Powered Tools (Claude API)
  
  // Title Generator
  app.post("/api/tools/title-generator", async (req, res) => {
    try {
      const data = titleGeneratorSchema.parse(req.body);
      const prompt = getTitlePrompt(data);
      
      const response = await claudeClient.messages.create({
        model: "claude-sonnet-4-20250514",
        max_tokens: 1024,
        messages: [{ role: 'user', content: prompt }],
      });

      const content = response.content[0];
      if (content.type === 'text') {
        // Parse the response to extract individual titles
        const titles = content.text.split('\n')
          .filter(line => line.trim().match(/^\d+\./))
          .map(line => line.replace(/^\d+\.\s*/, '').trim());

        res.json({ 
          success: true, 
          data: titles.length > 0 ? titles : [content.text]
        });
      } else {
        throw new Error("Unexpected response format");
      }
    } catch (error) {
      console.error("Title generation error:", error);
      res.status(500).json({ 
        success: false, 
        error: error instanceof Error ? error.message : "Failed to generate titles" 
      });
    }
  });

  // Description Generator
  app.post("/api/tools/description-generator", async (req, res) => {
    try {
      const data = descriptionGeneratorSchema.parse(req.body);
      const prompt = getDescriptionPrompt(data);
      
      const response = await claudeClient.messages.create({
        model: "claude-sonnet-4-20250514",
        max_tokens: 2048,
        messages: [{ role: 'user', content: prompt }],
      });

      const content = response.content[0];
      if (content.type === 'text') {
        res.json({ 
          success: true, 
          data: content.text
        });
      } else {
        throw new Error("Unexpected response format");
      }
    } catch (error) {
      console.error("Description generation error:", error);
      res.status(500).json({ 
        success: false, 
        error: error instanceof Error ? error.message : "Failed to generate description" 
      });
    }
  });

  // Script Generator
  app.post("/api/tools/script-generator", async (req, res) => {
    try {
      const data = scriptGeneratorSchema.parse(req.body);
      const prompt = getScriptPrompt(data);
      
      const response = await claudeClient.messages.create({
        model: "claude-sonnet-4-20250514",
        max_tokens: 3072,
        messages: [{ role: 'user', content: prompt }],
      });

      const content = response.content[0];
      if (content.type === 'text') {
        res.json({ 
          success: true, 
          data: content.text
        });
      } else {
        throw new Error("Unexpected response format");
      }
    } catch (error) {
      console.error("Script generation error:", error);
      res.status(500).json({ 
        success: false, 
        error: error instanceof Error ? error.message : "Failed to generate script" 
      });
    }
  });

  // Hashtag Generator
  app.post("/api/tools/hashtag-generator", async (req, res) => {
    try {
      const data = hashtagGeneratorSchema.parse(req.body);
      const prompt = getHashtagPrompt(data);
      
      const response = await claudeClient.messages.create({
        model: "claude-sonnet-4-20250514",
        max_tokens: 1024,
        messages: [{ role: 'user', content: prompt }],
      });

      const content = response.content[0];
      if (content.type === 'text') {
        // Extract hashtags from the response
        const hashtags = content.text.split('\n')
          .filter(line => line.trim().startsWith('#'))
          .map(line => line.trim());

        res.json({ 
          success: true, 
          data: hashtags.length > 0 ? hashtags : content.text.split('\n').filter(line => line.trim())
        });
      } else {
        throw new Error("Unexpected response format");
      }
    } catch (error) {
      console.error("Hashtag generation error:", error);
      res.status(500).json({ 
        success: false, 
        error: error instanceof Error ? error.message : "Failed to generate hashtags" 
      });
    }
  });

  // Tag Generator
  app.post("/api/tools/tag-generator", async (req, res) => {
    try {
      const data = tagGeneratorSchema.parse(req.body);
      const prompt = getTagGeneratorPrompt(data);
      
      const response = await claudeClient.messages.create({
        model: "claude-sonnet-4-20250514",
        max_tokens: 1536,
        messages: [{ role: 'user', content: prompt }],
      });

      const content = response.content[0];
      if (content.type === 'text') {
        // Parse tags from response
        const tags = content.text.split('\n')
          .map(line => line.trim())
          .filter(line => line && !line.match(/^(PRIMARY|LONG-TAIL|RELATED|TRENDING|GEOGRAPHIC|SEASONAL)/i));

        res.json({ 
          success: true, 
          data: tags.length > 0 ? tags : [content.text]
        });
      } else {
        throw new Error("Unexpected response format");
      }
    } catch (error) {
      console.error("Tag generation error:", error);
      res.status(500).json({ 
        success: false, 
        error: error instanceof Error ? error.message : "Failed to generate tags" 
      });
    }
  });

  // Keyword Research
  app.post("/api/tools/keyword-research", async (req, res) => {
    try {
      const data = keywordResearchSchema.parse(req.body);
      const prompt = getKeywordResearchPrompt(data);
      
      const response = await claudeClient.messages.create({
        model: "claude-sonnet-4-20250514",
        max_tokens: 2048,
        messages: [{ role: 'user', content: prompt }],
      });

      const content = response.content[0];
      if (content.type === 'text') {
        res.json({ 
          success: true, 
          data: content.text
        });
      } else {
        throw new Error("Unexpected response format");
      }
    } catch (error) {
      console.error("Keyword research error:", error);
      res.status(500).json({ 
        success: false, 
        error: error instanceof Error ? error.message : "Failed to research keywords" 
      });
    }
  });

  // YouTube API Tools
  
  // Transcript Extractor
  app.post("/api/tools/transcript-extractor", async (req, res) => {
    try {
      const data = transcriptExtractorSchema.parse(req.body);
      
      const videoId = youtubeClient.extractVideoId(data.videoUrl);
      if (!videoId) {
        throw new Error("Invalid YouTube URL");
      }

      const transcript = await youtubeClient.getTranscript(videoId, data.language);
      
      // Apply content filtering based on user preferences
      let processedTranscript = transcript;
      
      if (data.contentFiltering.includes("remove-filler")) {
        processedTranscript = processedTranscript.replace(/\b(um|uh|like|you know)\b/gi, '');
      }
      
      if (data.contentFiltering.includes("clean-grammar")) {
        // Basic grammar cleanup
        processedTranscript = processedTranscript.replace(/\s+/g, ' ').trim();
      }
      
      res.json({ 
        success: true, 
        data: processedTranscript
      });
    } catch (error) {
      console.error("Transcript extraction error:", error);
      res.status(500).json({ 
        success: false, 
        error: error instanceof Error ? error.message : "Failed to extract transcript" 
      });
    }
  });

  // Video Summarizer
  app.post("/api/tools/video-summarizer", async (req, res) => {
    try {
      const data = videoSummarizerSchema.parse(req.body);
      
      const videoId = youtubeClient.extractVideoId(data.videoUrl);
      if (!videoId) {
        throw new Error("Invalid YouTube URL");
      }

      // Get transcript first
      const transcript = await youtubeClient.getTranscript(videoId, 'auto');
      
      // Use Claude to summarize
      const prompt = getVideoSummarizerPrompt({ ...data, transcript });
      
      const response = await claudeClient.messages.create({
        model: "claude-sonnet-4-20250514",
        max_tokens: 1536,
        messages: [{ role: 'user', content: prompt }],
      });

      const content = response.content[0];
      if (content.type === 'text') {
        res.json({ 
          success: true, 
          data: content.text
        });
      } else {
        throw new Error("Unexpected response format");
      }
    } catch (error) {
      console.error("Video summarization error:", error);
      res.status(500).json({ 
        success: false, 
        error: error instanceof Error ? error.message : "Failed to summarize video" 
      });
    }
  });

  // Tag Extractor
  app.post("/api/tools/tag-extractor", async (req, res) => {
    try {
      const data = tagExtractorSchema.parse(req.body);
      
      const videoId = youtubeClient.extractVideoId(data.videoUrl);
      if (!videoId) {
        throw new Error("Invalid YouTube URL");
      }

      const videoDetails = await youtubeClient.getVideoDetails(videoId);
      const tags = videoDetails.tags || [];
      
      let result;
      if (data.analysisDepth === 'basic') {
        result = tags;
      } else {
        // Enhanced analysis with categorization
        result = {
          rawTags: tags,
          tagCount: tags.length,
          analysis: `Found ${tags.length} tags. Analysis depth: ${data.analysisDepth}`,
          categories: youtubeClient.categorizeTags(tags)
        };
      }
      
      res.json({ 
        success: true, 
        data: result
      });
    } catch (error) {
      console.error("Tag extraction error:", error);
      res.status(500).json({ 
        success: false, 
        error: error instanceof Error ? error.message : "Failed to extract tags" 
      });
    }
  });

  // Channel Audit
  app.post("/api/tools/channel-audit", async (req, res) => {
    try {
      const data = channelAuditSchema.parse(req.body);
      
      const channelId = youtubeClient.extractChannelId(data.channelUrl);
      if (!channelId) {
        throw new Error("Invalid channel URL");
      }

      const channelData = await youtubeClient.getChannelAnalytics(channelId, data.timeframe);
      
      // Use Claude for advanced analysis
      const prompt = getChannelAuditPrompt({ ...data, channelData });
      
      const response = await claudeClient.messages.create({
        model: "claude-sonnet-4-20250514",
        max_tokens: 3072,
        messages: [{ role: 'user', content: prompt }],
      });

      const content = response.content[0];
      if (content.type === 'text') {
        res.json({ 
          success: true, 
          data: {
            channelStats: channelData,
            auditReport: content.text
          }
        });
      } else {
        throw new Error("Unexpected response format");
      }
    } catch (error) {
      console.error("Channel audit error:", error);
      res.status(500).json({ 
        success: false, 
        error: error instanceof Error ? error.message : "Failed to audit channel" 
      });
    }
  });

  // Analytics Tools
  
  // Earnings Calculator
  app.post("/api/tools/earnings-calculator", async (req, res) => {
    try {
      const data = earningsCalculatorSchema.parse(req.body);
      
      // Use Claude for sophisticated earnings analysis
      const prompt = getEarningsCalculatorPrompt(data);
      
      const response = await claudeClient.messages.create({
        model: "claude-sonnet-4-20250514",
        max_tokens: 2048,
        messages: [{ role: 'user', content: prompt }],
      });

      const content = response.content[0];
      if (content.type === 'text') {
        res.json({ 
          success: true, 
          data: content.text
        });
      } else {
        throw new Error("Unexpected response format");
      }
    } catch (error) {
      console.error("Earnings calculation error:", error);
      res.status(500).json({ 
        success: false, 
        error: error instanceof Error ? error.message : "Failed to calculate earnings" 
      });
    }
  });

  // Rank Tracker
  app.post("/api/tools/rank-tracker", async (req, res) => {
    try {
      const data = rankTrackerSchema.parse(req.body);
      
      const keywords = data.keywords.split('\n').filter(k => k.trim());
      const results = [];
      
      for (const keyword of keywords) {
        const searchResults = await youtubeClient.searchVideos(keyword.trim(), {
          location: data.location,
          relevanceLanguage: 'en'
        });
        
        results.push({
          keyword: keyword.trim(),
          searchResults: searchResults.slice(0, 10), // Top 10 results
          competitorAnalysis: data.competitors ? 
            youtubeClient.analyzeCompetitors(searchResults, data.competitors) : null
        });
      }
      
      res.json({ 
        success: true, 
        data: results
      });
    } catch (error) {
      console.error("Rank tracking error:", error);
      res.status(500).json({ 
        success: false, 
        error: error instanceof Error ? error.message : "Failed to track rankings" 
      });
    }
  });

  // Contact form submission endpoint
  app.post("/api/contact", async (req, res) => {
    try {
      const { name, email, subject, type, message, timestamp } = req.body;
      
      // Validate required fields
      if (!name || !email || !subject || !type || !message) {
        return res.status(400).json({ 
          success: false, 
          error: "All fields are required" 
        });
      }

      // Send to Google Sheets (you'll need to set up the Google Apps Script URL)
      const googleScriptUrl = process.env.GOOGLE_SCRIPT_URL;
      
      if (!googleScriptUrl) {
        console.warn('GOOGLE_SCRIPT_URL not configured. Contact form submission received but not forwarded.');
        // Still return success to user, but log for admin
        return res.json({ 
          success: true, 
          message: "Message received (pending configuration)" 
        });
      }

      const formData = new URLSearchParams({
        name,
        email,
        subject,
        type,
        message,
        timestamp: timestamp || new Date().toISOString()
      });

      const response = await fetch(googleScriptUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: formData
      });

      if (response.ok) {
        res.json({ success: true, message: "Message sent successfully" });
      } else {
        const responseText = await response.text();
        console.error(`Google Script error: Status ${response.status}, Response: ${responseText}`);
        throw new Error(`Google Script responded with status: ${response.status} - ${responseText}`);
      }

    } catch (error) {
      console.error("Contact form submission error:", error);
      res.status(500).json({ 
        success: false, 
        error: "Failed to send message" 
      });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
