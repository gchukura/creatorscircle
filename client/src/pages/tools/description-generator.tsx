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
import { Textarea } from "@/components/ui/textarea";
import { descriptionGeneratorSchema, DescriptionGeneratorRequest } from "@shared/schema";
import { api } from "@/lib/api";

export default function DescriptionGenerator() {
  const [results, setResults] = useState<any>(null);

  const form = useForm<DescriptionGeneratorRequest>({
    resolver: zodResolver(descriptionGeneratorSchema),
    defaultValues: {
      topic: "",
      audience: "",
      cta: "",
      relatedContent: "",
      monetization: "",
      hookStyle: "",
    },
  });

  const mutation = useMutation({
    mutationFn: api.generateDescription,
    onSuccess: (data) => {
      setResults(data.data);
    },
  });

  const onSubmit = (data: DescriptionGeneratorRequest) => {
    mutation.mutate(data);
  };

  return (
    <>
      <Helmet>
        <title>YouTube Description Generator - CreatorsCircle</title>
        <meta name="description" content="Create detailed and keyword-rich YouTube video descriptions with our AI-powered description generator." />
      </Helmet>

      <div className="min-h-screen bg-gray-50">
        <Header />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <ToolForm
              title="Description Generator"
              description="Composes detailed and keyword-rich descriptions for videos"
              onSubmit={form.handleSubmit(onSubmit)}
              isLoading={mutation.isPending}
            >
              <Form {...form}>
                <FormField
                  control={form.control}
                  name="topic"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Video Topic/Main Points</FormLabel>
                      <FormControl>
                        <Textarea 
                          placeholder="Describe your video topic and main points..."
                          {...field}
                        />
                      </FormControl>
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="audience"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Target Audience Persona</FormLabel>
                      <FormControl>
                        <Input placeholder="Describe your target audience..." {...field} />
                      </FormControl>
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="cta"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Call-to-Action Goal</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select CTA goal" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="subscribe">Subscribe</SelectItem>
                          <SelectItem value="like-comment">Like & Comment</SelectItem>
                          <SelectItem value="visit-website">Visit Website</SelectItem>
                          <SelectItem value="buy-product">Buy Product</SelectItem>
                          <SelectItem value="join-community">Join Community</SelectItem>
                          <SelectItem value="watch-more">Watch More Videos</SelectItem>
                        </SelectContent>
                      </Select>
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="relatedContent"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Related Videos/Playlists (Optional)</FormLabel>
                      <FormControl>
                        <Textarea 
                          placeholder="List related videos or playlists to promote..."
                          {...field}
                        />
                      </FormControl>
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="monetization"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Monetization Type</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select monetization type" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="adsense">AdSense</SelectItem>
                          <SelectItem value="sponsorship">Sponsorship</SelectItem>
                          <SelectItem value="affiliate">Affiliate Marketing</SelectItem>
                          <SelectItem value="product-sales">Product Sales</SelectItem>
                          <SelectItem value="memberships">Channel Memberships</SelectItem>
                          <SelectItem value="donations">Donations/Tips</SelectItem>
                        </SelectContent>
                      </Select>
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="hookStyle"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Hook Style</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select hook style" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="question">Question-Based</SelectItem>
                          <SelectItem value="benefit">Benefit-Focused</SelectItem>
                          <SelectItem value="story">Story Hook</SelectItem>
                          <SelectItem value="statistic">Statistic/Fact</SelectItem>
                          <SelectItem value="problem">Problem-Solution</SelectItem>
                          <SelectItem value="teaser">Content Teaser</SelectItem>
                        </SelectContent>
                      </Select>
                    </FormItem>
                  )}
                />
              </Form>
            </ToolForm>

            {results && (
              <ResultsDisplay
                title="Generated Description"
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
