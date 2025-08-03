import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import ToolForm from "@/components/tool-form";
import ResultsDisplay from "@/components/results-display";
import { Form, FormControl, FormField, FormItem, FormLabel } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { videoSummarizerSchema, VideoSummarizerRequest } from "@shared/schema";
import { api } from "@/lib/api";

export default function VideoSummarizer() {
  const [results, setResults] = useState<any>(null);

  const form = useForm<VideoSummarizerRequest>({
    resolver: zodResolver(videoSummarizerSchema),
    defaultValues: {
      videoUrl: "",
      summaryLength: "",
      focusArea: "",
      targetAudience: "",
      includeTimestamps: false,
    },
  });

  const mutation = useMutation({
    mutationFn: api.summarizeVideo,
    onSuccess: (data) => {
      setResults(data.data);
    },
  });

  const onSubmit = (data: VideoSummarizerRequest) => {
    mutation.mutate(data);
  };

  return (
    <>
      <Helmet>
        <title>YouTube Video Summarizer - CreatorsCircle</title>
        <meta name="description" content="Get concise summaries of YouTube videos with our AI-powered video summarizer tool." />
      </Helmet>

      <div className="min-h-screen bg-gray-50">
        <Header />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <ToolForm
              title="Video Summarizer"
              description="Provides a concise summary of a given YouTube video"
              onSubmit={form.handleSubmit(onSubmit)}
              isLoading={mutation.isPending}
            >
              <Form {...form}>
                <FormField
                  control={form.control}
                  name="videoUrl"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>YouTube Video URL</FormLabel>
                      <FormControl>
                        <Input placeholder="https://www.youtube.com/watch?v=..." {...field} />
                      </FormControl>
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="summaryLength"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Summary Length</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select summary length" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="brief">Brief (100-150 words)</SelectItem>
                          <SelectItem value="detailed">Detailed (300-400 words)</SelectItem>
                          <SelectItem value="bullet">Bullet Points Only</SelectItem>
                          <SelectItem value="comprehensive">Comprehensive (500+ words)</SelectItem>
                        </SelectContent>
                      </Select>
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="focusArea"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Focus Area</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select focus area" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="key-takeaways">Key Takeaways</SelectItem>
                          <SelectItem value="actionable-items">Actionable Items</SelectItem>
                          <SelectItem value="main-arguments">Main Arguments</SelectItem>
                          <SelectItem value="educational-content">Educational Content</SelectItem>
                          <SelectItem value="entertainment-value">Entertainment Value</SelectItem>
                          <SelectItem value="technical-details">Technical Details</SelectItem>
                        </SelectContent>
                      </Select>
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="targetAudience"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Target Audience for Summary</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select target audience" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="general">General Audience</SelectItem>
                          <SelectItem value="professionals">Professionals</SelectItem>
                          <SelectItem value="students">Students</SelectItem>
                          <SelectItem value="beginners">Beginners</SelectItem>
                          <SelectItem value="experts">Experts</SelectItem>
                          <SelectItem value="researchers">Researchers</SelectItem>
                        </SelectContent>
                      </Select>
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="includeTimestamps"
                  render={({ field }) => (
                    <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                      <FormControl>
                        <Checkbox
                          checked={field.value}
                          onCheckedChange={field.onChange}
                        />
                      </FormControl>
                      <div className="space-y-1 leading-none">
                        <FormLabel>
                          Include timestamp references
                        </FormLabel>
                      </div>
                    </FormItem>
                  )}
                />
              </Form>
            </ToolForm>

            {results && (
              <ResultsDisplay
                title="Video Summary"
                results={results}
                type="text"
              />
            )}
          </div>
        </div>

        <Footer />
      </div>
    </>
  );
}
