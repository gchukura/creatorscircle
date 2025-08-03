import { 
  TitleGeneratorRequest,
  DescriptionGeneratorRequest,
  ScriptGeneratorRequest,
  HashtagGeneratorRequest,
  TagGeneratorRequest,
  KeywordResearchRequest,
  ChannelAuditRequest,
  EarningsCalculatorRequest
} from "@shared/schema";

export function getTitlePrompt(data: TitleGeneratorRequest): string {
  return `You are a YouTube title optimization specialist with 10+ years of experience creating viral titles. Analyze the following parameters and generate 10 compelling, click-worthy titles:

Topic: ${data.topic}
Target Audience: ${data.audience}
Emotional Hook: ${data.hook}
Video Format: ${data.format}
Competitor Channel: ${data.competitor || 'N/A'}
Keywords to include: ${data.keywords}

For each title, apply these advanced strategies:
1. Use psychological triggers specific to the ${data.audience} demographic
2. Incorporate the ${data.hook} emotion authentically 
3. Apply format-specific title structures for ${data.format} content
4. Include power words that drive clicks without being clickbait
5. Optimize for YouTube's algorithm while maintaining human appeal
6. Ensure 50-70 character count for mobile optimization
7. If competitor provided, differentiate from their style while capturing their audience

Output format: Return 10 numbered titles with brief explanations of the psychological strategy used.`;
}

export function getDescriptionPrompt(data: DescriptionGeneratorRequest): string {
  return `You are a YouTube description copywriter who has generated over $10M in creator revenue through optimized descriptions. Create a comprehensive video description using these parameters:

Video Topic/Points: ${data.topic}
Target Audience Persona: ${data.audience}
Primary CTA Goal: ${data.cta}
Related Content: ${data.relatedContent || 'N/A'}
Monetization Strategy: ${data.monetization}
Hook Style: ${data.hookStyle}

Structure the description with these advanced elements:
1. HOOK (First 125 characters): Use ${data.hookStyle} approach to grab attention in search previews
2. VALUE PROPOSITION: Clearly state what the viewer will gain, tailored to ${data.audience}
3. CONTENT BREAKDOWN: Use timestamps and bullet points for key topics from ${data.topic}
4. STRATEGIC CTA: Implement ${data.cta} naturally within the content flow
5. MONETIZATION INTEGRATION: Seamlessly weave in ${data.monetization} elements without being pushy
6. RELATED CONTENT PROMOTION: Cross-promote ${data.relatedContent || 'upcoming content'} strategically
7. SEO OPTIMIZATION: Include relevant keywords naturally throughout
8. COMMUNITY BUILDING: Add engagement questions specific to the topic
9. SOCIAL PROOF: Suggest ways to incorporate credibility markers

Format: Provide the complete description (400-500 words) with clear section markers.`;
}

export function getScriptPrompt(data: ScriptGeneratorRequest): string {
  return `You are a YouTube script writer who has crafted scripts for channels with 100M+ combined views. Create a ${data.format} video script with these specifications:

Video Format: ${data.format}
Target Length: ${data.length}
Host Personality: ${data.personality}
Key Points to Cover: ${data.keyPoints}
Audience Level: ${data.expertiseLevel}
Engagement Elements: ${data.engagementElements.join(', ')}

Script Structure Requirements:
1. HOOK (0-15 seconds): Create pattern interrupt specific to ${data.personality} style that promises value for ${data.expertiseLevel} audience
2. INTRODUCTION (15-30 seconds): Build credibility and preview value using ${data.personality} tone
3. MAIN CONTENT: Break down ${data.keyPoints} into digestible segments appropriate for ${data.expertiseLevel}
   - Use ${data.personality} language patterns throughout
   - Include ${data.engagementElements.join(', ')} at strategic moments
   - Maintain pacing suitable for ${data.length} duration
4. TRANSITIONS: Create smooth bridges between points that maintain ${data.personality} voice
5. ENGAGEMENT MOMENTS: Integrate ${data.engagementElements.join(', ')} naturally (polls, comments, calls-to-action)
6. CONCLUSION: Strong finish with clear next steps and community building

Special Considerations:
- Match energy level to ${data.personality} throughout
- Adjust complexity for ${data.expertiseLevel} without being condescending
- Include retention hooks every 30-60 seconds for ${data.length} videos
- Add visual cue suggestions for key moments

Output: Full script with timing markers, engagement cues, and personality notes.`;
}

export function getHashtagPrompt(data: HashtagGeneratorRequest): string {
  return `You are a social media strategist specializing in YouTube hashtag optimization with expertise in viral content patterns. Generate a strategic hashtag mix based on these parameters:

Content Category: ${data.category}
Video Mood/Vibe: ${data.mood}
Target Reach: ${data.targetReach}
Trending Connection: ${data.trending || 'N/A'}
Audience Size Strategy: ${data.audienceSize}

Create a hashtag strategy with these components:

1. PRIMARY HASHTAGS (3-5): High-traffic tags in ${data.category} that match ${data.mood}
2. NICHE HASHTAGS (5-7): Specific to your exact content within ${data.category}
3. MOOD HASHTAGS (2-3): Capture the ${data.mood} emotion/energy
4. TRENDING HASHTAGS (1-2): Connect to ${data.trending || 'current trends'} if provided
5. REACH OPTIMIZATION: Balance based on ${data.audienceSize} preference
   - If "broad": Include high-competition, high-volume tags
   - If "niche": Focus on lower-competition, targeted tags
6. GEOGRAPHIC TAGS: Include location-based tags if relevant to ${data.targetReach}
7. COMMUNITY TAGS: Tags that encourage engagement within ${data.category}

Advanced Strategy:
- Mix hashtag sizes (mega, macro, micro) based on ${data.audienceSize}
- Include 2-3 "discovery" hashtags for new audience growth
- Add 1-2 branded/campaign hashtags if trending connection exists
- Ensure mood alignment across all selected hashtags

Output: 15-20 hashtags with brief strategy explanation for each category.`;
}

export function getTagGeneratorPrompt(data: TagGeneratorRequest): string {
  return `You are a YouTube SEO analyst who has optimized tags for videos with 500M+ total views. Generate strategic tags based on this analysis:

Video Topic: ${data.topic}
Competitor Videos: ${data.competitorUrls || 'N/A'}
Search Volume Target: ${data.searchVolume}
Geographic Focus: ${data.geographic}
Seasonal/Trending Element: ${data.seasonal || 'N/A'}

Tag Generation Strategy:

1. TOPIC ANALYSIS: Break down ${data.topic} into core concepts and related terms
2. COMPETITOR INTELLIGENCE: If ${data.competitorUrls || 'competitor analysis'} provided, suggest tags that could help outrank them
3. SEARCH VOLUME OPTIMIZATION: 
   - If "high": Include competitive, high-volume search terms
   - If "medium": Balance competition vs. discoverability  
   - If "low": Focus on long-tail, specific phrases
4. GEOGRAPHIC TARGETING: Include location-specific tags for ${data.geographic} market
5. SEASONAL OPTIMIZATION: Integrate ${data.seasonal || 'evergreen'} elements if provided
6. SEARCH INTENT MATCHING: Include tags for different search intents (how-to, review, comparison, etc.)

Tag Categories to Generate:
- PRIMARY TAGS (5-7): Direct topic matches with ${data.searchVolume} consideration
- LONG-TAIL TAGS (8-10): Specific phrases your ideal viewer would search
- RELATED TAGS (5-7): Adjacent topics that share audience overlap
- TRENDING TAGS (2-3): Current popular terms related to ${data.topic}
- GEOGRAPHIC TAGS (2-3): Location-based if ${data.geographic} specified
- SEASONAL TAGS (1-2): Time-sensitive tags if ${data.seasonal || 'none'} provided

Output: 25-30 tags organized by category with search volume estimates and ranking difficulty assessment.`;
}

export function getKeywordResearchPrompt(data: KeywordResearchRequest): string {
  return `You are a YouTube keyword research specialist with access to search trend data and competitive analysis tools. Conduct comprehensive keyword research:

Seed Keyword: ${data.seedKeyword}
Content Format: ${data.contentFormat}
Competition Preference: ${data.competition}
Geographic Target: ${data.geographic}
Include Seasonal Trends: ${data.seasonal}
Expand Related Topics: ${data.expansion}

Research Framework:

1. SEED ANALYSIS: Break down ${data.seedKeyword} into core concepts and search intents
2. KEYWORD EXPANSION: Generate 50+ related keywords using:
   - Question-based keywords (how, what, why, when)
   - Comparison keywords (vs, best, top)
   - Problem-solving keywords (fix, solve, help)
   - Format-specific keywords optimized for ${data.contentFormat}

3. COMPETITION ASSESSMENT: Categorize keywords by ${data.competition} preference:
   - Low: <100 competing videos, easier to rank
   - Medium: 100-1000 competing videos, moderate difficulty
   - High: 1000+ competing videos, high traffic potential

4. GEOGRAPHIC OPTIMIZATION: Include location-specific variations for ${data.geographic}
5. SEASONAL ANALYSIS: If ${data.seasonal}=true, identify time-sensitive opportunities
6. TOPIC EXPANSION: If ${data.expansion}=true, suggest adjacent topics with keyword overlap

7. OPPORTUNITY SCORING: Rank keywords by:
   - Search volume potential
   - Competition difficulty
   - Content format alignment
   - Geographic relevance
   - Trend momentum

Output: 30-50 prioritized keywords with search volume estimates, competition scores, and content format recommendations. Include seasonal calendar if applicable.`;
}

export function getChannelAuditPrompt(data: ChannelAuditRequest & { channelData: any }): string {
  return `You are a YouTube growth strategist who has audited 1000+ channels across all niches. Conduct a comprehensive channel audit:

Channel Data: ${JSON.stringify(data.channelData)}
Audit Focus Areas: ${data.focusAreas.join(', ')}
Analysis Timeframe: ${data.timeframe}
Competitor Channels: ${data.competitors || 'N/A'}
Priority Metrics: ${data.priorityMetrics.join(', ')}

Comprehensive Audit Framework:

1. PERFORMANCE ANALYSIS (${data.timeframe} period):
   - Subscriber growth trends and velocity
   - View count patterns and consistency
   - Engagement rate analysis (likes, comments, shares)
   - Upload frequency and timing optimization

2. CONTENT STRATEGY EVALUATION:
   - Content pillar analysis and topic clustering
   - Title and thumbnail effectiveness
   - Video length optimization for audience retention
   - Series and playlist performance

3. SEO & DISCOVERABILITY AUDIT:
   - Keyword optimization across titles, descriptions, tags
   - Search ranking performance for target terms
   - Suggested video algorithm performance
   - Cross-promotion and collaboration opportunities

4. COMPETITIVE BENCHMARKING:
   - Performance comparison with ${data.competitors || 'industry standards'}
   - Content gap analysis and opportunities
   - Audience overlap and differentiation strategies
   - Best practice adoption recommendations

5. MONETIZATION OPTIMIZATION:
   - Revenue stream diversification analysis
   - Audience demographic monetization potential
   - Sponsorship readiness and rate recommendations
   - Product/service integration opportunities

6. GROWTH ACCELERATION PLAN:
   - Priority improvements based on ${data.focusAreas.join(', ')}
   - 30/60/90-day action plan
   - Resource allocation recommendations
   - Success metrics and tracking setup

Output: Detailed audit report with executive summary, specific findings for each focus area, competitive analysis, and prioritized action plan with expected impact estimates.`;
}

export function getEarningsCalculatorPrompt(data: EarningsCalculatorRequest): string {
  return `You are a YouTube monetization analyst with access to industry data across all major niches. Calculate potential earnings using these parameters:

Channel Niche: ${data.niche}
Monthly Views: ${data.monthlyViews}
Primary Geography: ${data.geography}
Content Type: ${data.contentType}
Monetization Methods: ${data.monetizationMethods.join(', ')}
Channel Authority: ${data.authorityLevel}

Calculation Framework:

1. AD REVENUE ESTIMATION:
   - Base RPM by niche: ${data.niche} RPM data
   - Geographic multiplier for ${data.geography}
   - Content type adjustment for ${data.contentType}
   - Authority level modifier for ${data.authorityLevel}
   - Formula: (Monthly Views / 1000) × Adjusted RPM

2. ALTERNATIVE REVENUE STREAMS:
   - Sponsorship potential based on ${data.niche} and ${data.monthlyViews}
   - Affiliate marketing estimates for ${data.contentType}
   - Product/course sales potential in ${data.niche}
   - Channel membership revenue projections

3. GROWTH PROJECTIONS:
   - 6-month earning potential with current growth
   - 12-month projections with optimization
   - Revenue diversification recommendations

Output: Detailed breakdown with conservative, realistic, and optimistic scenarios. Include actionable recommendations for increasing revenue based on current metrics.`;
}

export function getVideoSummarizerPrompt(data: any): string {
  return `You are a content summarization expert specializing in YouTube video analysis. Using the provided transcript, create a strategic summary:

Video Transcript: ${data.transcript}
Summary Length: ${data.summaryLength}
Focus Area: ${data.focusArea}
Target Audience: ${data.targetAudience}
Include Timestamps: ${data.includeTimestamps}

Summary Requirements:

1. STRATEGIC ANALYSIS: Identify the video's core value proposition and key insights
2. AUDIENCE ADAPTATION: Tailor language and depth for ${data.targetAudience}
3. FOCUS OPTIMIZATION: Emphasize ${data.focusArea} elements throughout
4. LENGTH CONTROL: Create ${data.summaryLength} summary (brief=100-150 words, detailed=300-400 words, bullet=key points only)
5. TIMESTAMP INTEGRATION: If ${data.includeTimestamps}=true, include relevant time markers for key points
6. ACTIONABLE INSIGHTS: Extract practical takeaways the audience can implement
7. CONTEXT PRESERVATION: Maintain the video's tone and intent

Special Focus Areas:
- If "key takeaways": Prioritize actionable insights and main conclusions
- If "actionable items": Focus on step-by-step processes and implementable advice  
- If "main arguments": Highlight logical flow and supporting evidence
- If "educational content": Structure as learning objectives and key concepts

Output Format: Well-structured summary with clear sections, bullet points for key insights, and timestamp references where requested.`;
}
