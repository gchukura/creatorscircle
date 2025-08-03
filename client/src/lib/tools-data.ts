export interface Tool {
  id: string;
  title: string;
  description: string;
  icon: string;
  color: string;
  category: 'ai' | 'youtube' | 'analytics';
}

export const tools: Tool[] = [
  // Row 1
  {
    id: 'title-generator',
    title: 'Title Generator',
    description: 'Crafts engaging and SEO-optimized titles for YouTube videos.',
    icon: 'fas fa-pen-fancy',
    color: 'card-pink',
    category: 'ai'
  },
  {
    id: 'description-generator',
    title: 'Description Generator',
    description: 'Composes detailed and keyword-rich descriptions for videos.',
    icon: 'fas fa-file-alt',
    color: 'card-purple',
    category: 'ai'
  },
  {
    id: 'script-generator',
    title: 'Script Generator',
    description: 'Writes an SEO-optimized script for YouTube videos in seconds.',
    icon: 'fas fa-scroll',
    color: 'card-red',
    category: 'ai'
  },
  // Row 2
  {
    id: 'transcript-extractor',
    title: 'Transcript Extractor',
    description: 'Extracts transcripts/promotional from YouTube videos in seconds.',
    icon: 'fas fa-closed-captioning',
    color: 'card-orange',
    category: 'youtube'
  },
  {
    id: 'video-summarizer',
    title: 'Video Summarizer',
    description: 'Provides a concise summary of a given YouTube video.',
    icon: 'fas fa-compress-alt',
    color: 'card-blue',
    category: 'ai'
  },
  {
    id: 'earnings-calculator',
    title: 'Earnings Calculator',
    description: 'Estimates potential YouTube earnings based on views and niche category.',
    icon: 'fas fa-dollar-sign',
    color: 'card-green',
    category: 'analytics'
  },
  // Row 3
  {
    id: 'rank-tracker',
    title: 'Rank Tracker',
    description: 'Monitors video positions for targeted keywords on YouTube search results.',
    icon: 'fas fa-chart-line',
    color: 'card-yellow',
    category: 'analytics'
  },
  {
    id: 'keyword-research',
    title: 'Keyword Research',
    description: 'Generates search-traffic for a given keyword or topic.',
    icon: 'fas fa-search',
    color: 'card-teal',
    category: 'ai'
  },
  {
    id: 'channel-audit',
    title: 'Channel Audit',
    description: 'Analyzes and provides insights on channel performance metrics.',
    icon: 'fas fa-analytics',
    color: 'card-cyan',
    category: 'youtube'
  },
  // Row 4
  {
    id: 'hashtag-generator',
    title: 'Hashtag Generator',
    description: 'Generates trending and niche-specific hashtags for video descriptions.',
    icon: 'fas fa-hashtag',
    color: 'card-lime',
    category: 'ai'
  },
  {
    id: 'tag-extractor',
    title: 'Tag Extractor',
    description: 'Retrieves and displays tags from a given YouTube video.',
    icon: 'fas fa-tags',
    color: 'card-coral',
    category: 'youtube'
  },
  {
    id: 'tag-generator',
    title: 'Tag Generator',
    description: 'Creates relevant and searchable tags to boost video discoverability.',
    icon: 'fas fa-tag',
    color: 'card-lavender',
    category: 'ai'
  }
];

export const getToolById = (id: string): Tool | undefined => {
  return tools.find(tool => tool.id === id);
};

export const getToolsByCategory = (category: string): Tool[] => {
  return tools.filter(tool => tool.category === category);
};
