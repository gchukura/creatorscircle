import { Helmet } from "react-helmet-async";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";

export default function About() {
  return (
    <>
      <Helmet>
        <title>About CreatorsCircle - AI-Powered YouTube Optimization</title>
        <meta name="description" content="Learn about CreatorsCircle, the comprehensive AI-powered platform designed to help YouTube creators optimize their content and grow their channels." />
        <meta property="og:title" content="About CreatorsCircle" />
        <meta property="og:description" content="Discover how CreatorsCircle empowers YouTube creators with AI-driven tools for content optimization and channel growth." />
      </Helmet>

      <div className="min-h-screen bg-gray-50">
        <Header />
        
        <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="bg-white rounded-xl shadow-lg p-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-6">About CreatorsCircle</h1>
            
            <div className="prose prose-lg text-gray-600 max-w-none">
              <p className="text-xl leading-relaxed mb-6">
                CreatorsCircle is a comprehensive AI-powered platform designed to help YouTube creators optimize their content and grow their channels through intelligent automation and data-driven insights.
              </p>
              
              <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Our Mission</h2>
              <p className="mb-6">
                We believe every creator deserves access to professional-grade tools that can help them succeed on YouTube. Our platform combines cutting-edge AI technology with deep understanding of YouTube's ecosystem to provide creators with actionable insights and automated content optimization.
              </p>
              
              <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">What We Offer</h2>
              <ul className="list-disc pl-6 mb-6 space-y-2">
                <li><strong>AI-Powered Content Generation:</strong> Titles, descriptions, scripts, and hashtags tailored to your niche</li>
                <li><strong>YouTube Data Integration:</strong> Real-time analytics and insights from your videos and competitors</li>
                <li><strong>Performance Tracking:</strong> Monitor your rankings, earnings potential, and channel growth</li>
                <li><strong>Keyword Research:</strong> Discover trending topics and optimize for search visibility</li>
              </ul>
              
              <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Our Technology</h2>
              <p className="mb-6">
                CreatorsCircle leverages advanced AI models and YouTube's official APIs to provide authentic, real-time data and generate high-quality content suggestions. Our tools are designed to save you time while improving your content's performance and discoverability.
              </p>
              
              <div className="bg-gray-50 rounded-lg p-6 mt-8">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Ready to grow your channel?</h3>
                <p className="text-gray-600 mb-4">
                  Join thousands of creators who are already using CreatorsCircle to optimize their YouTube content and accelerate their growth.
                </p>
                <a href="/" className="inline-block bg-red-500 text-white px-6 py-3 rounded-lg font-medium hover:bg-red-600 transition-colors">
                  Start Using Our Tools
                </a>
              </div>
            </div>
          </div>
        </main>
        
        <Footer />
      </div>
    </>
  );
}