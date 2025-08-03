import { Link } from "wouter";
import { Tool } from "@/lib/tools-data";

interface ToolCardProps {
  tool: Tool;
}

export default function ToolCard({ tool }: ToolCardProps) {
  return (
    <Link href={`/tools/${tool.id}`}>
      <div className="bg-white rounded-xl shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 cursor-pointer border border-gray-100">
        <div className="p-6">
          <div className="flex items-center mb-4">
            <div className={`w-12 h-12 ${tool.color} rounded-lg flex items-center justify-center mr-4`}>
              <i className={`${tool.icon} text-gray-700 text-xl`}></i>
            </div>
            <h3 className="text-lg font-semibold text-gray-900">{tool.title}</h3>
          </div>
          <p className="text-gray-600 text-sm leading-relaxed">
            {tool.description}
          </p>
        </div>
      </div>
    </Link>
  );
}
