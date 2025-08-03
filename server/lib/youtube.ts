import { google } from 'googleapis';

const youtube = google.youtube({
  version: 'v3',
  auth: process.env.YOUTUBE_API_KEY || process.env.GOOGLE_API_KEY || "default_key"
});

export class YouTubeClient {
  
  extractVideoId(url: string): string | null {
    const patterns = [
      /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&\n?#]+)/,
      /^([a-zA-Z0-9_-]{11})$/
    ];
    
    for (const pattern of patterns) {
      const match = url.match(pattern);
      if (match) return match[1];
    }
    return null;
  }

  extractChannelId(url: string): string | null {
    const patterns = [
      /youtube\.com\/channel\/([^&\n?#]+)/,
      /youtube\.com\/c\/([^&\n?#]+)/,
      /youtube\.com\/@([^&\n?#]+)/,
      /^@?([a-zA-Z0-9_-]+)$/
    ];
    
    for (const pattern of patterns) {
      const match = url.match(pattern);
      if (match) return match[1];
    }
    return null;
  }

  async getVideoDetails(videoId: string): Promise<any> {
    try {
      const response = await youtube.videos.list({
        part: ['snippet', 'statistics', 'contentDetails'],
        id: [videoId]
      });

      if (!response.data.items || response.data.items.length === 0) {
        throw new Error('Video not found');
      }

      const video = response.data.items[0];
      return {
        title: video.snippet?.title,
        description: video.snippet?.description,
        tags: video.snippet?.tags || [],
        publishedAt: video.snippet?.publishedAt,
        channelTitle: video.snippet?.channelTitle,
        statistics: {
          viewCount: video.statistics?.viewCount,
          likeCount: video.statistics?.likeCount,
          commentCount: video.statistics?.commentCount
        },
        duration: video.contentDetails?.duration
      };
    } catch (error) {
      console.error('YouTube API Error (getVideoDetails):', error);
      throw new Error(`Failed to get video details: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  async getTranscript(videoId: string, language: string = 'auto'): Promise<string> {
    try {
      // First, get available captions
      const captionsResponse = await youtube.captions.list({
        part: ['snippet'],
        videoId: videoId
      });

      if (!captionsResponse.data.items || captionsResponse.data.items.length === 0) {
        throw new Error('No captions available for this video');
      }

      // Find the best caption track
      let captionId: string;
      if (language === 'auto') {
        // Prefer auto-generated English captions
        const autoCaptions = captionsResponse.data.items.find(
          item => item.snippet?.trackKind === 'asr' && item.snippet?.language === 'en'
        );
        const manualCaptions = captionsResponse.data.items.find(
          item => item.snippet?.trackKind === 'standard'
        );
        
        captionId = (autoCaptions || manualCaptions || captionsResponse.data.items[0]).id!;
      } else {
        const targetCaption = captionsResponse.data.items.find(
          item => item.snippet?.language === language
        );
        captionId = (targetCaption || captionsResponse.data.items[0]).id!;
      }

      // Download the caption track
      const transcriptResponse = await youtube.captions.download({
        id: captionId,
        tfmt: 'vtt' // WebVTT format
      });

      // Parse VTT format to extract text
      const vttContent = transcriptResponse.data as string;
      const textLines = vttContent
        .split('\n')
        .filter(line => line && !line.startsWith('WEBVTT') && !line.includes('-->'))
        .map(line => line.replace(/<[^>]*>/g, '')) // Remove HTML tags
        .filter(line => line.trim())
        .join(' ');

      return textLines;
    } catch (error) {
      console.error('YouTube API Error (getTranscript):', error);
      throw new Error(`Failed to get transcript: ${error instanceof Error ? error.message : 'No captions available'}`);
    }
  }

  async getChannelAnalytics(channelId: string, timeframe: string): Promise<any> {
    try {
      // Get channel details
      const channelResponse = await youtube.channels.list({
        part: ['snippet', 'statistics', 'contentDetails'],
        id: [channelId]
      });

      if (!channelResponse.data.items || channelResponse.data.items.length === 0) {
        throw new Error('Channel not found');
      }

      const channel = channelResponse.data.items[0];
      
      // Get recent videos
      const uploadsPlaylistId = channel.contentDetails?.relatedPlaylists?.uploads;
      let recentVideos: any[] = [];
      
      if (uploadsPlaylistId) {
        const videosResponse = await youtube.playlistItems.list({
          part: ['snippet'],
          playlistId: uploadsPlaylistId,
          maxResults: 50
        });
        
        recentVideos = videosResponse.data.items || [];
      }

      return {
        channelTitle: channel.snippet?.title,
        description: channel.snippet?.description,
        publishedAt: channel.snippet?.publishedAt,
        statistics: {
          subscriberCount: channel.statistics?.subscriberCount,
          videoCount: channel.statistics?.videoCount,
          viewCount: channel.statistics?.viewCount
        },
        recentVideos: (recentVideos as any[]).slice(0, 10),
        timeframe
      };
    } catch (error) {
      console.error('YouTube API Error (getChannelAnalytics):', error);
      throw new Error(`Failed to get channel analytics: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  async searchVideos(query: string, options: any = {}): Promise<any[]> {
    try {
      const response = await youtube.search.list({
        part: ['snippet'],
        q: query,
        type: ['video'],
        maxResults: options.maxResults || 25,
        regionCode: options.location || 'US',
        relevanceLanguage: options.relevanceLanguage || 'en'
      });

      return response.data.items?.map(item => ({
        videoId: item.id?.videoId,
        title: item.snippet?.title,
        channelTitle: item.snippet?.channelTitle,
        publishedAt: item.snippet?.publishedAt,
        description: item.snippet?.description
      })) || [];
    } catch (error) {
      console.error('YouTube API Error (searchVideos):', error);
      throw new Error(`Failed to search videos: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  categorizeTags(tags: string[]): any {
    // Simple tag categorization logic
    const categories = {
      brand: [] as string[],
      topic: [] as string[],
      format: [] as string[],
      audience: [] as string[],
      general: [] as string[]
    };

    const formatKeywords = ['tutorial', 'review', 'how to', 'guide', 'tips', 'walkthrough'];
    const audienceKeywords = ['beginner', 'advanced', 'kids', 'adults', 'professional'];

    tags.forEach(tag => {
      const lowerTag = tag.toLowerCase();
      
      if (formatKeywords.some(keyword => lowerTag.includes(keyword))) {
        categories.format.push(tag);
      } else if (audienceKeywords.some(keyword => lowerTag.includes(keyword))) {
        categories.audience.push(tag);
      } else if (lowerTag.length > 15) {
        categories.topic.push(tag);
      } else if (lowerTag.length < 8) {
        categories.brand.push(tag);
      } else {
        categories.general.push(tag);
      }
    });

    return categories;
  }

  analyzeCompetitors(searchResults: any[], competitorUrls: string): any {
    const competitors = competitorUrls.split('\n').map(url => url.trim()).filter(url => url);
    
    const competitorVideos = searchResults.filter(result => 
      competitors.some(competitor => 
        result.channelTitle?.toLowerCase().includes(competitor.toLowerCase()) ||
        competitor.toLowerCase().includes(result.channelTitle?.toLowerCase())
      )
    );

    return {
      totalCompetitors: competitors.length,
      competitorVideosInResults: competitorVideos.length,
      competitorVideos: competitorVideos.slice(0, 5),
      opportunities: searchResults.length - competitorVideos.length
    };
  }
}

export const youtubeClient = new YouTubeClient();
