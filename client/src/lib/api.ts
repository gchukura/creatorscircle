import { apiRequest } from './queryClient';

export const api = {
  // AI Tools
  generateTitle: async (data: any) => {
    const res = await apiRequest('POST', '/api/tools/title-generator', data);
    return res.json();
  },

  generateDescription: async (data: any) => {
    const res = await apiRequest('POST', '/api/tools/description-generator', data);
    return res.json();
  },

  generateScript: async (data: any) => {
    const res = await apiRequest('POST', '/api/tools/script-generator', data);
    return res.json();
  },

  generateHashtags: async (data: any) => {
    const res = await apiRequest('POST', '/api/tools/hashtag-generator', data);
    return res.json();
  },

  generateTags: async (data: any) => {
    const res = await apiRequest('POST', '/api/tools/tag-generator', data);
    return res.json();
  },

  researchKeywords: async (data: any) => {
    const res = await apiRequest('POST', '/api/tools/keyword-research', data);
    return res.json();
  },

  // YouTube API Tools
  extractTranscript: async (data: any) => {
    const res = await apiRequest('POST', '/api/tools/transcript-extractor', data);
    return res.json();
  },

  summarizeVideo: async (data: any) => {
    const res = await apiRequest('POST', '/api/tools/video-summarizer', data);
    return res.json();
  },

  extractTags: async (data: any) => {
    const res = await apiRequest('POST', '/api/tools/tag-extractor', data);
    return res.json();
  },

  auditChannel: async (data: any) => {
    const res = await apiRequest('POST', '/api/tools/channel-audit', data);
    return res.json();
  },

  // Analytics Tools
  calculateEarnings: async (data: any) => {
    const res = await apiRequest('POST', '/api/tools/earnings-calculator', data);
    return res.json();
  },

  trackRanks: async (data: any) => {
    const res = await apiRequest('POST', '/api/tools/rank-tracker', data);
    return res.json();
  }
};
