import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Copy, Download } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface ResultsDisplayProps {
  title: string;
  results: any;
  type?: 'text' | 'list' | 'json';
}

export default function ResultsDisplay({ title, results, type = 'text' }: ResultsDisplayProps) {
  const { toast } = useToast();

  const copyToClipboard = async () => {
    try {
      const textToCopy = typeof results === 'string' ? results : JSON.stringify(results, null, 2);
      await navigator.clipboard.writeText(textToCopy);
      toast({
        title: "Copied!",
        description: "Results copied to clipboard",
      });
    } catch (err) {
      toast({
        title: "Error",
        description: "Failed to copy to clipboard",
        variant: "destructive",
      });
    }
  };

  const downloadResults = () => {
    const textToDownload = typeof results === 'string' ? results : JSON.stringify(results, null, 2);
    const blob = new Blob([textToDownload], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${title.toLowerCase().replace(/\s+/g, '-')}-results.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const renderResults = () => {
    if (type === 'list' && Array.isArray(results)) {
      return (
        <ul className="space-y-2">
          {results.map((item: any, index: number) => (
            <li key={index} className="p-3 bg-gray-50 rounded-lg">
              {typeof item === 'string' ? item : JSON.stringify(item)}
            </li>
          ))}
        </ul>
      );
    }
    
    if (type === 'json') {
      return (
        <pre className="bg-gray-50 p-4 rounded-lg overflow-auto text-sm">
          {JSON.stringify(results, null, 2)}
        </pre>
      );
    }
    
    return (
      <div className="bg-gray-50 p-4 rounded-lg whitespace-pre-wrap">
        {typeof results === 'string' ? results : JSON.stringify(results, null, 2)}
      </div>
    );
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <div className="flex justify-between items-center">
          <CardTitle>{title}</CardTitle>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={copyToClipboard}
              className="flex items-center gap-2"
            >
              <Copy className="h-4 w-4" />
              Copy
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={downloadResults}
              className="flex items-center gap-2"
            >
              <Download className="h-4 w-4" />
              Download
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        {renderResults()}
      </CardContent>
    </Card>
  );
}
