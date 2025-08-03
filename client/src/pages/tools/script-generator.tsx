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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { scriptGeneratorSchema, ScriptGeneratorRequest } from "@shared/schema";
import { api } from "@/lib/api";

export default function ScriptGenerator() {
  const [results, setResults] = useState<any>(null);

  const form = useForm<ScriptGeneratorRequest>({
    resolver: zodResolver(scriptGeneratorSchema),
    defaultValues: {
      format: "",
      length: "",
      personality: "",
      keyPoints: "",
      expertiseLevel: "",
      engagementElements: [],
    },
  });

  const mutation = useMutation({
    mutationFn: api.generateScript,
    onSuccess: (data) => {
      setResults(data.data);
    },
  });

  const onSubmit = (data: ScriptGeneratorRequest) => {
    mutation.mutate(data);
  };

  const engagementOptions = [
    { id: "polls", label: "Polls/Questions" },
    { id: "comments", label: "Comment Prompts" },
    { id: "subscribe", label: "Subscribe Reminders" },
    { id: "like", label: "Like Requests" },
    { id: "share", label: "Share Encouragement" },
    { id: "playlist", label: "Playlist Promotion" },
  ];

  return (
    <>
      <Helmet>
        <title>YouTube Script Generator - AI Video Script Writer | CreatorsCircle</title>
        <meta name="description" content="Generate professional YouTube video scripts with AI. Create engaging content scripts tailored to your audience and niche in seconds." />
        <meta property="og:title" content="YouTube Script Generator - CreatorsCircle" />
        <meta property="og:description" content="Write professional YouTube video scripts with AI assistance. Perfect for creators looking to streamline content creation." />
      </Helmet>

      <div className="min-h-screen bg-gray-50">
        <Header />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <ToolForm
              title="Script Generator"
              description="Writes an SEO-optimized script for YouTube videos in seconds"
              onSubmit={form.handleSubmit(onSubmit)}
              isLoading={mutation.isPending}
            >
              <Form {...form}>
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
                          <SelectItem value="vlog">Vlog</SelectItem>
                          <SelectItem value="interview">Interview</SelectItem>
                          <SelectItem value="presentation">Presentation</SelectItem>
                          <SelectItem value="entertainment">Entertainment</SelectItem>
                        </SelectContent>
                      </Select>
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="length"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Target Length</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select target length" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="short">Short (1-3 minutes)</SelectItem>
                          <SelectItem value="medium">Medium (5-10 minutes)</SelectItem>
                          <SelectItem value="long">Long (15-30 minutes)</SelectItem>
                          <SelectItem value="extended">Extended (30+ minutes)</SelectItem>
                        </SelectContent>
                      </Select>
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="personality"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Host Personality</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select host personality" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="enthusiastic">Enthusiastic</SelectItem>
                          <SelectItem value="professional">Professional</SelectItem>
                          <SelectItem value="casual">Casual/Friendly</SelectItem>
                          <SelectItem value="authoritative">Authoritative</SelectItem>
                          <SelectItem value="humorous">Humorous</SelectItem>
                          <SelectItem value="educational">Educational</SelectItem>
                        </SelectContent>
                      </Select>
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="keyPoints"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Key Points to Cover</FormLabel>
                      <FormControl>
                        <Textarea 
                          placeholder="List the main points you want to cover in your video..."
                          {...field}
                        />
                      </FormControl>
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="expertiseLevel"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Audience Expertise Level</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select audience level" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="beginner">Beginner</SelectItem>
                          <SelectItem value="intermediate">Intermediate</SelectItem>
                          <SelectItem value="advanced">Advanced</SelectItem>
                          <SelectItem value="mixed">Mixed Levels</SelectItem>
                        </SelectContent>
                      </Select>
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="engagementElements"
                  render={() => (
                    <FormItem>
                      <FormLabel>Engagement Elements</FormLabel>
                      <div className="grid grid-cols-2 gap-2">
                        {engagementOptions.map((option) => (
                          <FormField
                            key={option.id}
                            control={form.control}
                            name="engagementElements"
                            render={({ field }) => {
                              return (
                                <FormItem
                                  key={option.id}
                                  className="flex flex-row items-start space-x-3 space-y-0"
                                >
                                  <FormControl>
                                    <Checkbox
                                      checked={field.value?.includes(option.id)}
                                      onCheckedChange={(checked) => {
                                        return checked
                                          ? field.onChange([...field.value, option.id])
                                          : field.onChange(
                                              field.value?.filter(
                                                (value) => value !== option.id
                                              )
                                            )
                                      }}
                                    />
                                  </FormControl>
                                  <FormLabel className="text-sm font-normal">
                                    {option.label}
                                  </FormLabel>
                                </FormItem>
                              )
                            }}
                          />
                        ))}
                      </div>
                    </FormItem>
                  )}
                />
              </Form>
            </ToolForm>

            {results && (
              <ResultsDisplay
                title="Generated Script"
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
