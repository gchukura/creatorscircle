export interface Tool {
  id: string;
  title: string;
  description: string;
  icon: string;
  color: string;
  category: 'ai' | 'youtube' | 'analytics';
  url: string;
}

export const tools: Tool[] = [
  // Row 1
  {
    id: 'title-generator',
    title: 'Title Generator',
    description: 'Crafts engaging and SEO-optimized titles for YouTube videos.',
    icon: 'fas fa-pen-fancy',
    color: 'card-pink',
    category: 'ai',
    url: '/youtube-title-generator'
  },
  {
    id: 'description-generator',
    title: 'Description Generator',
    description: 'Composes detailed and keyword-rich descriptions for videos.',
    icon: 'fas fa-file-alt',
    color: 'card-purple',
    category: 'ai',
    url: '/youtube-description-generator'
  },
  {
    id: 'script-generator',
    title: 'Script Generator',
    description: 'Writes an SEO-optimized script for YouTube videos in seconds.',
    icon: 'fas fa-scroll',
    color: 'card-red',
    category: 'ai',
    url: '/youtube-script-generator'
  },
  // Row 2
  {
    id: 'transcript-extractor',
    title: 'Transcript Extractor',
    description: 'Extracts transcripts/promotional from YouTube videos in seconds.',
    icon: 'fas fa-closed-captioning',
    color: 'card-orange',
    category: 'youtube',
    url: '/youtube-transcript-extractor'
  },
  {
    id: 'video-summarizer',
    title: 'Video Summarizer',
    description: 'Provides a concise summary of a given YouTube video.',
    icon: 'fas fa-compress-alt',
    color: 'card-blue',
    category: 'ai',
    url: '/youtube-video-summarizer'
  },
  {
    id: 'earnings-calculator',
    title: 'Earnings Calculator',
    description: 'Estimates potential YouTube earnings based on views and niche category.',
    icon: 'fas fa-dollar-sign',
    color: 'card-green',
    category: 'analytics',
    url: '/youtube-earnings-calculator'
  },
  // Row 3
  {
    id: 'rank-tracker',
    title: 'Rank Tracker',
    description: 'Monitors video positions for targeted keywords on YouTube search results.',
    icon: 'fas fa-chart-line',
    color: 'card-yellow',
    category: 'analytics',
    url: '/youtube-rank-tracker'
  },
  {
    id: 'keyword-research',
    title: 'Keyword Research',
    description: 'Generates search-traffic for a given keyword or topic.',
    icon: 'fas fa-search',
    color: 'card-teal',
    category: 'ai',
    url: '/youtube-keyword-research'
  },
  {
    id: 'channel-audit',
    title: 'Channel Audit',
    description: 'Analyzes and provides insights on channel performance metrics.',
    icon: 'fas fa-analytics',
    color: 'card-cyan',
    category: 'youtube',
    url: '/youtube-channel-audit'
  },
  // Row 4
  {
    id: 'hashtag-generator',
    title: 'Hashtag Generator',
    description: 'Generates trending and niche-specific hashtags for video descriptions.',
    icon: 'fas fa-hashtag',
    color: 'card-lime',
    category: 'ai',
    url: '/youtube-hashtag-generator'
  },
  {
    id: 'tag-extractor',
    title: 'Tag Extractor',
    description: 'Retrieves and displays tags from a given YouTube video.',
    icon: 'fas fa-tags',
    color: 'card-coral',
    category: 'youtube',
    url: '/youtube-tag-extractor'
  },
  {
    id: 'tag-generator',
    title: 'Tag Generator',
    description: 'Creates relevant and searchable tags to boost video discoverability.',
    icon: 'fas fa-tag',
    color: 'card-lavender',
    category: 'ai',
    url: '/youtube-tag-generator'
  }
];

export const getToolById = (id: string): Tool | undefined => {
  return tools.find(tool => tool.id === id);
};

export const getToolsByCategory = (category: string): Tool[] => {
  return tools.filter(tool => tool.category === category);
};
