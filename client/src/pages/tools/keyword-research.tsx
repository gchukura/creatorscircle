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
import { keywordResearchSchema, KeywordResearchRequest } from "@shared/schema";
import { api } from "@/lib/api";

export default function KeywordResearch() {
  const [results, setResults] = useState<any>(null);

  const form = useForm<KeywordResearchRequest>({
    resolver: zodResolver(keywordResearchSchema),
    defaultValues: {
      seedKeyword: "",
      contentFormat: "",
      competition: "",
      geographic: "",
      seasonal: false,
      expansion: false,
    },
  });

  const mutation = useMutation({
    mutationFn: api.researchKeywords,
    onSuccess: (data) => {
      setResults(data.data);
    },
  });

  const onSubmit = (data: KeywordResearchRequest) => {
    mutation.mutate(data);
  };

  return (
    <>
      <Helmet>
        <title>YouTube Keyword Research - CreatorsCircle</title>
        <meta name="description" content="Generate search traffic data for keywords and topics with our comprehensive YouTube keyword research tool." />
      </Helmet>

      <div className="min-h-screen bg-gray-50">
        <Header />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <ToolForm
              title="Keyword Research"
              description="Generates search-traffic for a given keyword or topic"
              onSubmit={form.handleSubmit(onSubmit)}
              isLoading={mutation.isPending}
            >
              <Form {...form}>
                <FormField
                  control={form.control}
                  name="seedKeyword"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Seed Keyword/Topic</FormLabel>
                      <FormControl>
                        <Input placeholder="Enter your seed keyword..." {...field} />
                      </FormControl>
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="contentFormat"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Content Format</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select content format" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="tutorial">Tutorial</SelectItem>
                          <SelectItem value="review">Review</SelectItem>
                          <SelectItem value="comparison">Comparison</SelectItem>
                          <SelectItem value="how-to">How-to Guide</SelectItem>
                          <SelectItem value="list">List/Top X</SelectItem>
                          <SelectItem value="entertainment">Entertainment</SelectItem>
                          <SelectItem value="news">News/Update</SelectItem>
                          <SelectItem value="vlog">Vlog</SelectItem>
                        </SelectContent>
                      </Select>
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="competition"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Competition Level Preference</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select competition level" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="low">Low Competition</SelectItem>
                          <SelectItem value="medium">Medium Competition</SelectItem>
                          <SelectItem value="high">High Competition</SelectItem>
                          <SelectItem value="mixed">Mixed Levels</SelectItem>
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
                    <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                      <FormControl>
                        <Checkbox
                          checked={field.value}
                          onCheckedChange={field.onChange}
                        />
                      </FormControl>
                      <div className="space-y-1 leading-none">
                        <FormLabel>
                          Consider seasonal trends
                        </FormLabel>
                      </div>
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="expansion"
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
                          Expand to related topics
                        </FormLabel>
                      </div>
                    </FormItem>
                  )}
                />
              </Form>
            </ToolForm>

            {results && (
              <ResultsDisplay
                title="Keyword Research Results"
                results={results}
                type="json"
              />
            )}
          </div>
        </div>

        <Footer />
      </div>
    </>
  );
}
