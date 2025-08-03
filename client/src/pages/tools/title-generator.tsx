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
import { titleGeneratorSchema, TitleGeneratorRequest } from "@shared/schema";
import { api } from "@/lib/api";

export default function TitleGenerator() {
  const [results, setResults] = useState<any>(null);

  const form = useForm<TitleGeneratorRequest>({
    resolver: zodResolver(titleGeneratorSchema),
    defaultValues: {
      topic: "",
      audience: "",
      hook: "",
      format: "",
      competitor: "",
      keywords: "",
    },
  });

  const mutation = useMutation({
    mutationFn: api.generateTitle,
    onSuccess: (data) => {
      setResults(data.data);
    },
  });

  const onSubmit = (data: TitleGeneratorRequest) => {
    mutation.mutate(data);
  };

  return (
    <>
      <Helmet>
        <title>YouTube Title Generator - Create Engaging Video Titles | CreatorsCircle</title>
        <meta name="description" content="Generate engaging and SEO-optimized YouTube video titles with our AI-powered title generator. Boost your video performance with compelling titles that get clicks and views." />
        <meta property="og:title" content="YouTube Title Generator - CreatorsCircle" />
        <meta property="og:description" content="Create engaging YouTube video titles that drive clicks and views with our AI-powered generator." />
      </Helmet>

      <div className="min-h-screen bg-gray-50">
        <Header />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <ToolForm
              title="Title Generator"
              description="Crafts engaging and SEO-optimized titles for YouTube videos"
              onSubmit={form.handleSubmit(onSubmit)}
              isLoading={mutation.isPending}
            >
              <Form {...form}>
                <FormField
                  control={form.control}
                  name="topic"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Video Topic/Niche</FormLabel>
                      <FormControl>
                        <Input placeholder="Enter your video topic..." {...field} />
                      </FormControl>
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="audience"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Target Audience</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select target audience" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="teens">Teens (13-19)</SelectItem>
                          <SelectItem value="young-adults">Young Adults (20-29)</SelectItem>
                          <SelectItem value="adults">Adults (30-49)</SelectItem>
                          <SelectItem value="mature">Mature (50+)</SelectItem>
                          <SelectItem value="general">General Audience</SelectItem>
                        </SelectContent>
                      </Select>
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="hook"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Emotional Hook</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select emotional hook" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="curiosity">Curiosity</SelectItem>
                          <SelectItem value="urgency">Urgency</SelectItem>
                          <SelectItem value="controversy">Controversy</SelectItem>
                          <SelectItem value="surprise">Surprise</SelectItem>
                          <SelectItem value="fear">Fear</SelectItem>
                          <SelectItem value="excitement">Excitement</SelectItem>
                        </SelectContent>
                      </Select>
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="format"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Video Format</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select video format" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="tutorial">Tutorial</SelectItem>
                          <SelectItem value="review">Review</SelectItem>
                          <SelectItem value="story">Story</SelectItem>
                          <SelectItem value="vlog">Vlog</SelectItem>
                          <SelectItem value="unboxing">Unboxing</SelectItem>
                          <SelectItem value="comparison">Comparison</SelectItem>
                        </SelectContent>
                      </Select>
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="competitor"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Competitor Channel (Optional)</FormLabel>
                      <FormControl>
                        <Input placeholder="Enter competitor channel name..." {...field} />
                      </FormControl>
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="keywords"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Keywords</FormLabel>
                      <FormControl>
                        <Textarea 
                          placeholder="Enter keywords separated by commas..."
                          {...field}
                        />
                      </FormControl>
                    </FormItem>
                  )}
                />
              </Form>
            </ToolForm>

            {results && (
              <ResultsDisplay
                title="Generated Titles"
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
