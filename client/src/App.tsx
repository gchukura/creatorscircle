import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { HelmetProvider } from "react-helmet-async";
import { useEffect } from "react";
import { initGA } from "./lib/analytics";
import { useAnalytics } from "./hooks/use-analytics";

// Import pages
import Home from "@/pages/home";
import About from "@/pages/about";
import Contact from "@/pages/contact";
import NotFound from "@/pages/not-found";

// Import tool pages
import TitleGenerator from "@/pages/tools/title-generator";
import DescriptionGenerator from "@/pages/tools/description-generator";
import ScriptGenerator from "@/pages/tools/script-generator";
import TranscriptExtractor from "@/pages/tools/transcript-extractor";
import VideoSummarizer from "@/pages/tools/video-summarizer";
import EarningsCalculator from "@/pages/tools/earnings-calculator";
import RankTracker from "@/pages/tools/rank-tracker";
import KeywordResearch from "@/pages/tools/keyword-research";
import ChannelAudit from "@/pages/tools/channel-audit";
import HashtagGenerator from "@/pages/tools/hashtag-generator";
import TagExtractor from "@/pages/tools/tag-extractor";
import TagGenerator from "@/pages/tools/tag-generator";

function Router() {
  // Track page views when routes change
  useAnalytics();
  
  return (
    <Switch>
      {/* Home page */}
      <Route path="/" component={Home} />
      
      {/* Main pages */}
      <Route path="/about" component={About} />
      <Route path="/contact" component={Contact} />
      
      {/* YouTube Tool pages - SEO-optimized URLs */}
      {/* Row 1 */}
      <Route path="/youtube-title-generator" component={TitleGenerator} />
      <Route path="/youtube-description-generator" component={DescriptionGenerator} />
      <Route path="/youtube-script-generator" component={ScriptGenerator} />
      
      {/* Row 2 */}
      <Route path="/youtube-transcript-extractor" component={TranscriptExtractor} />
      <Route path="/youtube-video-summarizer" component={VideoSummarizer} />
      <Route path="/youtube-earnings-calculator" component={EarningsCalculator} />
      
      {/* Row 3 */}
      <Route path="/youtube-rank-tracker" component={RankTracker} />
      <Route path="/youtube-keyword-research" component={KeywordResearch} />
      <Route path="/youtube-channel-audit" component={ChannelAudit} />
      
      {/* Row 4 */}
      <Route path="/youtube-hashtag-generator" component={HashtagGenerator} />
      <Route path="/youtube-tag-extractor" component={TagExtractor} />
      <Route path="/youtube-tag-generator" component={TagGenerator} />
      
      {/* Fallback to 404 */}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  // Initialize Google Analytics when app loads
  useEffect(() => {
    // Verify required environment variable is present
    if (!import.meta.env.VITE_GA_MEASUREMENT_ID) {
      console.warn('Missing required Google Analytics key: VITE_GA_MEASUREMENT_ID');
    } else {
      initGA();
    }
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <HelmetProvider>
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </HelmetProvider>
    </QueryClientProvider>
  );
}

export default App;
