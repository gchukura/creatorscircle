import { Helmet } from "react-helmet-async";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import ToolCard from "@/components/tool-card";
import { tools } from "@/lib/tools-data";

export default function Home() {
  return (
    <>
      <Helmet>
        <title>CreatorsCircle - Supercharge Your YouTube Performance</title>
        <meta name="description" content="Comprehensive AI-powered creator tools platform featuring 12 specialized YouTube optimization tools to boost your channel performance." />
        <meta property="og:title" content="CreatorsCircle - Supercharge Your YouTube Performance" />
        <meta property="og:description" content="12 powerful AI-driven tools to optimize your YouTube content, boost visibility, and grow your channel." />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
      </Helmet>

      <div className="min-h-screen bg-gray-50">
        <Header />
        
        {/* Hero Section */}
        <section className="bg-gray-50 py-16 lg:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="text-center lg:text-left">
                <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 leading-tight mb-6">
                  Supercharge Your
                  <span className="bg-red-500 text-white px-2 py-1 rounded-md inline-block mt-2 ml-2">
                    YouTube Performance
                  </span>
                </h1>
                <p className="text-xl text-gray-600 leading-relaxed mb-8 max-w-2xl">
                  An arsenal of free AI-powered tools that will help you create your content, optimize your performance and get ahead of your competition, choose why you loved below to get started.
                </p>
              </div>
              
              {/* Character Illustration Area */}
              <div className="flex justify-center lg:justify-end">
                <div className="relative w-full max-w-md">
                  <div className="bg-white rounded-2xl p-8 shadow-lg relative overflow-hidden">
                    {/* YouTube analytics mockup */}
                    <div className="bg-gray-100 rounded-lg p-4 mb-4">
                      <div className="flex items-center justify-between mb-2">
                        <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center">
                          <i className="fab fa-youtube text-white text-sm"></i>
                        </div>
                        <div className="flex space-x-2">
                          <div className="w-6 h-6 bg-blue-400 rounded-full flex items-center justify-center">
                            <i className="far fa-thumbs-up text-white text-xs"></i>
                          </div>
                          <div className="w-6 h-6 bg-pink-400 rounded-full flex items-center justify-center">
                            <i className="far fa-heart text-white text-xs"></i>
                          </div>
                        </div>
                      </div>
                      <div className="bg-teal-400 rounded h-24 flex items-center justify-center mb-2">
                        <i className="fas fa-play text-white text-2xl"></i>
                      </div>
                      <div className="w-full bg-gray-300 rounded-full h-1">
                        <div className="bg-red-500 h-1 rounded-full w-1/3"></div>
                      </div>
                    </div>
                    
                    {/* Character representation */}
                    <div className="text-center">
                      <div className="w-16 h-16 bg-gray-800 rounded-full mx-auto mb-2 flex items-center justify-center">
                        <div className="w-3 h-3 bg-white rounded-full"></div>
                      </div>
                      <div className="flex justify-center space-x-2 mb-4">
                        <div className="w-12 h-2 bg-orange-300 rounded-full"></div>
                        <div className="w-12 h-2 bg-orange-300 rounded-full"></div>
                      </div>
                    </div>
                    
                    {/* Floating elements */}
                    <div className="absolute -top-2 -right-2 w-8 h-8 bg-blue-400 rounded-full flex items-center justify-center">
                      <i className="fas fa-chart-line text-white text-xs"></i>
                    </div>
                    <div className="absolute top-4 -left-2 w-6 h-6 bg-pink-400 rounded-full flex items-center justify-center">
                      <i className="fas fa-heart text-white text-xs"></i>
                    </div>
                    <div className="absolute bottom-8 -right-3 w-10 h-6 bg-red-400 rounded-full flex items-center justify-center">
                      <span className="text-white text-xs font-bold">+1K</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Tools Grid */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {tools.map((tool) => (
                <ToolCard key={tool.id} tool={tool} />
              ))}
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
}
