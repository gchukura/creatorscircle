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
import { tagGeneratorSchema, TagGeneratorRequest } from "@shared/schema";
import { api } from "@/lib/api";

export default function TagGenerator() {
  const [results, setResults] = useState<any>(null);

  const form = useForm<TagGeneratorRequest>({
    resolver: zodResolver(tagGeneratorSchema),
    defaultValues: {
      topic: "",
      competitorUrls: "",
      searchVolume: "",
      geographic: "",
      seasonal: "",
    },
  });

  const mutation = useMutation({
    mutationFn: api.generateTags,
    onSuccess: (data) => {
      setResults(data.data);
    },
  });

  const onSubmit = (data: TagGeneratorRequest) => {
    mutation.mutate(data);
  };

  return (
    <>
      <Helmet>
        <title>YouTube Tag Generator - CreatorsCircle</title>
        <meta name="description" content="Create relevant and searchable tags to boost video discoverability with our AI-powered tag generator." />
      </Helmet>

      <div className="min-h-screen bg-gray-50">
        <Header />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <ToolForm
              title="Tag Generator"
              description="Creates relevant and searchable tags to boost video discoverability"
              onSubmit={form.handleSubmit(onSubmit)}
              isLoading={mutation.isPending}
            >
              <Form {...form}>
                <FormField
                  control={form.control}
                  name="topic"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Video Topic</FormLabel>
                      <FormControl>
                        <Input placeholder="Enter your video topic..." {...field} />
                      </FormControl>
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="competitorUrls"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Competitor Video URLs (Optional)</FormLabel>
                      <FormControl>
                        <Textarea 
                          placeholder="Enter competitor video URLs, one per line..."
                          {...field}
                        />
                      </FormControl>
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="searchVolume"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Target Search Volume</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select search volume target" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="high">High Volume (Competitive)</SelectItem>
                          <SelectItem value="medium">Medium Volume (Balanced)</SelectItem>
                          <SelectItem value="low">Low Volume (Niche)</SelectItem>
                          <SelectItem value="mixed">Mixed Strategy</SelectItem>
                        </SelectContent>
                      </Select>
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="geographic"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Geographic Targeting</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select geographic targeting" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="global">Global</SelectItem>
                          <SelectItem value="us">United States</SelectItem>
                          <SelectItem value="uk">United Kingdom</SelectItem>
                          <SelectItem value="canada">Canada</SelectItem>
                          <SelectItem value="australia">Australia</SelectItem>
                          <SelectItem value="germany">Germany</SelectItem>
                          <SelectItem value="france">France</SelectItem>
                          <SelectItem value="japan">Japan</SelectItem>
                          <SelectItem value="india">India</SelectItem>
                          <SelectItem value="brazil">Brazil</SelectItem>
                        </SelectContent>
                      </Select>
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="seasonal"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Seasonal/Trending Connection (Optional)</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., Christmas, Black Friday, Summer trends..." {...field} />
                      </FormControl>
                    </FormItem>
                  )}
                />
              </Form>
            </ToolForm>

            {results && (
              <ResultsDisplay
                title="Generated Tags"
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
