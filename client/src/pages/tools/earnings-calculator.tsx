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
import { earningsCalculatorSchema, EarningsCalculatorRequest } from "@shared/schema";
import { api } from "@/lib/api";

export default function EarningsCalculator() {
  const [results, setResults] = useState<any>(null);

  const form = useForm<EarningsCalculatorRequest>({
    resolver: zodResolver(earningsCalculatorSchema),
    defaultValues: {
      niche: "",
      monthlyViews: 0,
      geography: "",
      contentType: "",
      monetizationMethods: [],
      authorityLevel: "",
    },
  });

  const mutation = useMutation({
    mutationFn: api.calculateEarnings,
    onSuccess: (data) => {
      setResults(data.data);
    },
  });

  const onSubmit = (data: EarningsCalculatorRequest) => {
    mutation.mutate(data);
  };

  const monetizationOptions = [
    { id: "adsense", label: "YouTube AdSense" },
    { id: "sponsorships", label: "Brand Sponsorships" },
    { id: "affiliate", label: "Affiliate Marketing" },
    { id: "merchandise", label: "Merchandise Sales" },
    { id: "memberships", label: "Channel Memberships" },
    { id: "super-chat", label: "Super Chat/Thanks" },
    { id: "courses", label: "Online Courses" },
    { id: "consulting", label: "Consulting Services" },
  ];

  return (
    <>
      <Helmet>
        <title>YouTube Earnings Calculator - CreatorsCircle</title>
        <meta name="description" content="Estimate your potential YouTube earnings based on views, niche, and monetization methods." />
      </Helmet>

      <div className="min-h-screen bg-gray-50">
        <Header />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <ToolForm
              title="Earnings Calculator"
              description="Estimates potential YouTube earnings based on views and niche category"
              onSubmit={form.handleSubmit(onSubmit)}
              isLoading={mutation.isPending}
            >
              <Form {...form}>
                <FormField
                  control={form.control}
                  name="niche"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Channel Niche/Category</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select your niche" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="tech">Technology</SelectItem>
                          <SelectItem value="finance">Finance/Business</SelectItem>
                          <SelectItem value="health">Health & Fitness</SelectItem>
                          <SelectItem value="education">Education</SelectItem>
                          <SelectItem value="entertainment">Entertainment</SelectItem>
                          <SelectItem value="gaming">Gaming</SelectItem>
                          <SelectItem value="lifestyle">Lifestyle</SelectItem>
                          <SelectItem value="food">Food & Cooking</SelectItem>
                          <SelectItem value="travel">Travel</SelectItem>
                          <SelectItem value="beauty">Beauty & Fashion</SelectItem>
                          <SelectItem value="music">Music</SelectItem>
                          <SelectItem value="diy">DIY & Crafts</SelectItem>
                        </SelectContent>
                      </Select>
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="monthlyViews"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Average Monthly Views</FormLabel>
                      <FormControl>
                        <Input 
                          type="number" 
                          placeholder="Enter your monthly views..." 
                          {...field}
                          onChange={(e) => field.onChange(parseInt(e.target.value) || 0)}
                        />
                      </FormControl>
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="geography"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Primary Audience Geography</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select primary geography" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="us">United States</SelectItem>
                          <SelectItem value="uk">United Kingdom</SelectItem>
                          <SelectItem value="canada">Canada</SelectItem>
                          <SelectItem value="australia">Australia</SelectItem>
                          <SelectItem value="germany">Germany</SelectItem>
                          <SelectItem value="france">France</SelectItem>
                          <SelectItem value="japan">Japan</SelectItem>
                          <SelectItem value="india">India</SelectItem>
                          <SelectItem value="brazil">Brazil</SelectItem>
                          <SelectItem value="global">Global/Mixed</SelectItem>
                        </SelectContent>
                      </Select>
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="contentType"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Content Type</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select content type" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="tutorials">Tutorials/How-to</SelectItem>
                          <SelectItem value="reviews">Product Reviews</SelectItem>
                          <SelectItem value="vlogs">Vlogs/Personal</SelectItem>
                          <SelectItem value="educational">Educational</SelectItem>
                          <SelectItem value="entertainment">Entertainment</SelectItem>
                          <SelectItem value="news">News/Commentary</SelectItem>
                          <SelectItem value="live-streams">Live Streams</SelectItem>
                          <SelectItem value="shorts">YouTube Shorts</SelectItem>
                        </SelectContent>
                      </Select>
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="monetizationMethods"
                  render={() => (
                    <FormItem>
                      <FormLabel>Monetization Methods</FormLabel>
                      <div className="grid grid-cols-2 gap-2">
                        {monetizationOptions.map((option) => (
                          <FormField
                            key={option.id}
                            control={form.control}
                            name="monetizationMethods"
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
                  name="authorityLevel"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Channel Authority Level</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select authority level" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="new">New Channel (0-6 months)</SelectItem>
                          <SelectItem value="growing">Growing (6-18 months)</SelectItem>
                          <SelectItem value="established">Established (1.5-3 years)</SelectItem>
                          <SelectItem value="authority">Authority (3+ years)</SelectItem>
                          <SelectItem value="viral">Viral/Trending Channel</SelectItem>
                        </SelectContent>
                      </Select>
                    </FormItem>
                  )}
                />
              </Form>
            </ToolForm>

            {results && (
              <ResultsDisplay
                title="Earnings Estimate"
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
