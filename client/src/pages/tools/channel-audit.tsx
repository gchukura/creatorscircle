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
import { Checkbox } from "@/components/ui/checkbox";
import { channelAuditSchema, ChannelAuditRequest } from "@shared/schema";
import { api } from "@/lib/api";

export default function ChannelAudit() {
  const [results, setResults] = useState<any>(null);

  const form = useForm<ChannelAuditRequest>({
    resolver: zodResolver(channelAuditSchema),
    defaultValues: {
      channelUrl: "",
      focusAreas: [],
      timeframe: "",
      competitors: "",
      priorityMetrics: [],
    },
  });

  const mutation = useMutation({
    mutationFn: api.auditChannel,
    onSuccess: (data) => {
      setResults(data.data);
    },
  });

  const onSubmit = (data: ChannelAuditRequest) => {
    mutation.mutate(data);
  };

  const focusAreaOptions = [
    { id: "content-strategy", label: "Content Strategy" },
    { id: "seo-optimization", label: "SEO Optimization" },
    { id: "audience-engagement", label: "Audience Engagement" },
    { id: "monetization", label: "Monetization" },
    { id: "growth-patterns", label: "Growth Patterns" },
    { id: "competitive-analysis", label: "Competitive Analysis" },
  ];

  const metricOptions = [
    { id: "subscriber-growth", label: "Subscriber Growth" },
    { id: "view-count", label: "View Count" },
    { id: "engagement-rate", label: "Engagement Rate" },
    { id: "upload-frequency", label: "Upload Frequency" },
    { id: "video-performance", label: "Video Performance" },
    { id: "audience-retention", label: "Audience Retention" },
  ];

  return (
    <>
      <Helmet>
        <title>YouTube Channel Audit - CreatorsCircle</title>
        <meta name="description" content="Analyze and get insights on channel performance metrics with our comprehensive YouTube channel audit tool." />
      </Helmet>

      <div className="min-h-screen bg-gray-50">
        <Header />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <ToolForm
              title="Channel Audit"
              description="Analyzes and provides insights on channel performance metrics"
              onSubmit={form.handleSubmit(onSubmit)}
              isLoading={mutation.isPending}
            >
              <Form {...form}>
                <FormField
                  control={form.control}
                  name="channelUrl"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Channel URL or Handle</FormLabel>
                      <FormControl>
                        <Input placeholder="https://www.youtube.com/@channelname or @channelname" {...field} />
                      </FormControl>
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="focusAreas"
                  render={() => (
                    <FormItem>
                      <FormLabel>Audit Focus Areas</FormLabel>
                      <div className="grid grid-cols-2 gap-2">
                        {focusAreaOptions.map((option) => (
                          <FormField
                            key={option.id}
                            control={form.control}
                            name="focusAreas"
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
                  name="timeframe"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Comparison Timeframe</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select timeframe" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="1-month">Past Month</SelectItem>
                          <SelectItem value="3-months">Past 3 Months</SelectItem>
                          <SelectItem value="6-months">Past 6 Months</SelectItem>
                          <SelectItem value="1-year">Past Year</SelectItem>
                          <SelectItem value="all-time">All Time</SelectItem>
                        </SelectContent>
                      </Select>
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="competitors"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Competitor Channels (Optional)</FormLabel>
                      <FormControl>
                        <Textarea 
                          placeholder="Enter competitor channel URLs or handles, one per line..."
                          {...field}
                        />
                      </FormControl>
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="priorityMetrics"
                  render={() => (
                    <FormItem>
                      <FormLabel>Priority Metrics</FormLabel>
                      <div className="grid grid-cols-2 gap-2">
                        {metricOptions.map((option) => (
                          <FormField
                            key={option.id}
                            control={form.control}
                            name="priorityMetrics"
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
                title="Channel Audit Report"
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
