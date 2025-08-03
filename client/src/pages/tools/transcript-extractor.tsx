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
import { transcriptExtractorSchema, TranscriptExtractorRequest } from "@shared/schema";
import { api } from "@/lib/api";

export default function TranscriptExtractor() {
  const [results, setResults] = useState<any>(null);

  const form = useForm<TranscriptExtractorRequest>({
    resolver: zodResolver(transcriptExtractorSchema),
    defaultValues: {
      videoUrl: "",
      format: "",
      language: "",
      contentFiltering: [],
      exportFormat: "",
    },
  });

  const mutation = useMutation({
    mutationFn: api.extractTranscript,
    onSuccess: (data) => {
      setResults(data.data);
    },
  });

  const onSubmit = (data: TranscriptExtractorRequest) => {
    mutation.mutate(data);
  };

  const filteringOptions = [
    { id: "remove-filler", label: "Remove filler words (um, uh, like)" },
    { id: "clean-grammar", label: "Clean grammar and punctuation" },
    { id: "format-timestamps", label: "Format timestamps" },
    { id: "remove-music", label: "Remove music/sound descriptions" },
  ];

  return (
    <>
      <Helmet>
        <title>YouTube Transcript Extractor - CreatorsCircle</title>
        <meta name="description" content="Extract transcripts from YouTube videos in seconds with our powerful transcript extraction tool." />
      </Helmet>

      <div className="min-h-screen bg-gray-50">
        <Header />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <ToolForm
              title="Transcript Extractor"
              description="Extracts transcripts from YouTube videos in seconds"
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
                  name="format"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Format Preference</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select format preference" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="raw">Raw Transcript</SelectItem>
                          <SelectItem value="formatted">Formatted Text</SelectItem>
                          <SelectItem value="timestamped">With Timestamps</SelectItem>
                          <SelectItem value="paragraphs">Organized Paragraphs</SelectItem>
                        </SelectContent>
                      </Select>
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="language"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Language</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select language" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="auto">Auto-detect</SelectItem>
                          <SelectItem value="en">English</SelectItem>
                          <SelectItem value="es">Spanish</SelectItem>
                          <SelectItem value="fr">French</SelectItem>
                          <SelectItem value="de">German</SelectItem>
                          <SelectItem value="pt">Portuguese</SelectItem>
                          <SelectItem value="ja">Japanese</SelectItem>
                          <SelectItem value="ko">Korean</SelectItem>
                        </SelectContent>
                      </Select>
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="contentFiltering"
                  render={() => (
                    <FormItem>
                      <FormLabel>Content Filtering</FormLabel>
                      <div className="space-y-2">
                        {filteringOptions.map((option) => (
                          <FormField
                            key={option.id}
                            control={form.control}
                            name="contentFiltering"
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

                <FormField
                  control={form.control}
                  name="exportFormat"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Export Format</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select export format" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="txt">Plain Text (.txt)</SelectItem>
                          <SelectItem value="srt">Subtitle (.srt)</SelectItem>
                          <SelectItem value="vtt">WebVTT (.vtt)</SelectItem>
                          <SelectItem value="json">JSON (.json)</SelectItem>
                        </SelectContent>
                      </Select>
                    </FormItem>
                  )}
                />
              </Form>
            </ToolForm>

            {results && (
              <ResultsDisplay
                title="Extracted Transcript"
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
