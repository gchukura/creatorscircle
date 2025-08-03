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
import { tagExtractorSchema, TagExtractorRequest } from "@shared/schema";
import { api } from "@/lib/api";

export default function TagExtractor() {
  const [results, setResults] = useState<any>(null);

  const form = useForm<TagExtractorRequest>({
    resolver: zodResolver(tagExtractorSchema),
    defaultValues: {
      videoUrl: "",
      analysisDepth: "",
      exportFormat: "",
    },
  });

  const mutation = useMutation({
    mutationFn: api.extractTags,
    onSuccess: (data) => {
      setResults(data.data);
    },
  });

  const onSubmit = (data: TagExtractorRequest) => {
    mutation.mutate(data);
  };

  return (
    <>
      <Helmet>
        <title>YouTube Tag Extractor - CreatorsCircle</title>
        <meta name="description" content="Retrieve and display tags from YouTube videos with our powerful tag extraction tool." />
      </Helmet>

      <div className="min-h-screen bg-gray-50">
        <Header />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <ToolForm
              title="Tag Extractor"
              description="Retrieves and displays tags from a given YouTube video"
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
                  name="analysisDepth"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Analysis Depth</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select analysis depth" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="basic">Basic - Raw tags only</SelectItem>
                          <SelectItem value="detailed">Detailed - Tag analysis & categorization</SelectItem>
                          <SelectItem value="competitive">Competitive - Compare with similar videos</SelectItem>
                          <SelectItem value="strategic">Strategic - Tag strategy insights</SelectItem>
                        </SelectContent>
                      </Select>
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
                          <SelectItem value="list">Simple List</SelectItem>
                          <SelectItem value="csv">CSV File</SelectItem>
                          <SelectItem value="json">JSON Data</SelectItem>
                          <SelectItem value="txt">Text File</SelectItem>
                          <SelectItem value="excel">Excel Spreadsheet</SelectItem>
                        </SelectContent>
                      </Select>
                    </FormItem>
                  )}
                />
              </Form>
            </ToolForm>

            {results && (
              <ResultsDisplay
                title="Extracted Tags"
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
