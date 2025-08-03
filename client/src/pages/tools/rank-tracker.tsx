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
import { rankTrackerSchema, RankTrackerRequest } from "@shared/schema";
import { api } from "@/lib/api";

export default function RankTracker() {
  const [results, setResults] = useState<any>(null);

  const form = useForm<RankTrackerRequest>({
    resolver: zodResolver(rankTrackerSchema),
    defaultValues: {
      keywords: "",
      competitors: "",
      location: "",
      deviceType: "",
      timePeriod: "",
      contentFormat: "",
    },
  });

  const mutation = useMutation({
    mutationFn: api.trackRanks,
    onSuccess: (data) => {
      setResults(data.data);
    },
  });

  const onSubmit = (data: RankTrackerRequest) => {
    mutation.mutate(data);
  };

  return (
    <>
      <Helmet>
        <title>YouTube Rank Tracker - CreatorsCircle</title>
        <meta name="description" content="Monitor video positions for targeted keywords on YouTube search results with our rank tracking tool." />
      </Helmet>

      <div className="min-h-screen bg-gray-50">
        <Header />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <ToolForm
              title="Rank Tracker"
              description="Monitors video positions for targeted keywords on YouTube search results"
              onSubmit={form.handleSubmit(onSubmit)}
              isLoading={mutation.isPending}
            >
              <Form {...form}>
                <FormField
                  control={form.control}
                  name="keywords"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Target Keywords</FormLabel>
                      <FormControl>
                        <Textarea 
                          placeholder="Enter target keywords, one per line..."
                          {...field}
                        />
                      </FormControl>
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="competitors"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Competitor Channel URLs (Optional)</FormLabel>
                      <FormControl>
                        <Textarea 
                          placeholder="Enter competitor channel URLs, one per line..."
                          {...field}
                        />
                      </FormControl>
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="location"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Geographic Location</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select geographic location" />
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
                  name="deviceType"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Device Type</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select device type" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="desktop">Desktop</SelectItem>
                          <SelectItem value="mobile">Mobile</SelectItem>
                          <SelectItem value="tablet">Tablet</SelectItem>
                          <SelectItem value="smart-tv">Smart TV</SelectItem>
                          <SelectItem value="all">All Devices</SelectItem>
                        </SelectContent>
                      </Select>
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="timePeriod"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Time Period</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select time period" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="current">Current Rankings</SelectItem>
                          <SelectItem value="1-week">Past Week</SelectItem>
                          <SelectItem value="1-month">Past Month</SelectItem>
                          <SelectItem value="3-months">Past 3 Months</SelectItem>
                          <SelectItem value="6-months">Past 6 Months</SelectItem>
                          <SelectItem value="1-year">Past Year</SelectItem>
                        </SelectContent>
                      </Select>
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
                          <SelectItem value="all">All Formats</SelectItem>
                          <SelectItem value="long-form">Long-form Videos</SelectItem>
                          <SelectItem value="shorts">YouTube Shorts</SelectItem>
                          <SelectItem value="live-streams">Live Streams</SelectItem>
                          <SelectItem value="premieres">Premieres</SelectItem>
                        </SelectContent>
                      </Select>
                    </FormItem>
                  )}
                />
              </Form>
            </ToolForm>

            {results && (
              <ResultsDisplay
                title="Ranking Analysis"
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
