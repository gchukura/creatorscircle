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
import { hashtagGeneratorSchema, HashtagGeneratorRequest } from "@shared/schema";
import { api } from "@/lib/api";

export default function HashtagGenerator() {
  const [results, setResults] = useState<any>(null);

  const form = useForm<HashtagGeneratorRequest>({
    resolver: zodResolver(hashtagGeneratorSchema),
    defaultValues: {
      category: "",
      mood: "",
      targetReach: "",
      trending: "",
      audienceSize: "",
    },
  });

  const mutation = useMutation({
    mutationFn: api.generateHashtags,
    onSuccess: (data) => {
      setResults(data.data);
    },
  });

  const onSubmit = (data: HashtagGeneratorRequest) => {
    mutation.mutate(data);
  };

  return (
    <>
      <Helmet>
        <title>YouTube Hashtag Generator - CreatorsCircle</title>
        <meta name="description" content="Generate trending and niche-specific hashtags for YouTube video descriptions with our AI-powered hashtag generator." />
      </Helmet>

      <div className="min-h-screen bg-gray-50">
        <Header />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <ToolForm
              title="Hashtag Generator"
              description="Generates trending and niche-specific hashtags for video descriptions"
              onSubmit={form.handleSubmit(onSubmit)}
              isLoading={mutation.isPending}
            >
              <Form {...form}>
                <FormField
                  control={form.control}
                  name="category"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Content Category/Niche</FormLabel>
                      <FormControl>
                        <Input placeholder="Enter your content category..." {...field} />
                      </FormControl>
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="mood"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Video Mood/Vibe</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select video mood" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="energetic">Energetic</SelectItem>
                          <SelectItem value="calm">Calm/Relaxed</SelectItem>
                          <SelectItem value="inspiring">Inspiring</SelectItem>
                          <SelectItem value="educational">Educational</SelectItem>
                          <SelectItem value="entertaining">Entertaining</SelectItem>
                          <SelectItem value="motivational">Motivational</SelectItem>
                          <SelectItem value="emotional">Emotional</SelectItem>
                          <SelectItem value="professional">Professional</SelectItem>
                        </SelectContent>
                      </Select>
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="targetReach"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Target Reach</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select target reach" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="local">Local/Regional</SelectItem>
                          <SelectItem value="national">National</SelectItem>
                          <SelectItem value="global">Global</SelectItem>
                          <SelectItem value="niche">Niche Community</SelectItem>
                          <SelectItem value="viral">Viral Potential</SelectItem>
                        </SelectContent>
                      </Select>
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="trending"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Trending Event/Season (Optional)</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., Christmas, Black Friday, Summer..." {...field} />
                      </FormControl>
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="audienceSize"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Audience Size Preference</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select audience size" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="broad">Broad Audience</SelectItem>
                          <SelectItem value="niche">Niche Audience</SelectItem>
                          <SelectItem value="micro">Micro Niche</SelectItem>
                          <SelectItem value="mixed">Mixed Strategy</SelectItem>
                        </SelectContent>
                      </Select>
                    </FormItem>
                  )}
                />
              </Form>
            </ToolForm>

            {results && (
              <ResultsDisplay
                title="Generated Hashtags"
                results={results}
                type="list"
              />
            )}
          </div>
        </div>

        <Footer />
      </div>
    </>
  );
}
