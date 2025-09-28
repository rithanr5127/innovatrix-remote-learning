import { useState, useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { 
  Play, 
  RotateCcw, 
  Save, 
  Settings,
  Code2,
  AlertCircle,
  CheckCircle,
  ExternalLink
} from "lucide-react";

const CodePlayground = () => {
  const [htmlCode, setHtmlCode] = useState(`<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>My Web Page</title>
</head>
<body>
    <h1>Hello World!</h1>
    <p>Welcome to the code playground.</p>
</body>
</html>`);

  const [cssCode, setCssCode] = useState(`body {
    font-family: Arial, sans-serif;
    margin: 0;
    padding: 20px;
    background-color: #f0f0f0;
}

h1 {
    color: #333;
    text-align: center;
}

p {
    color: #666;
    line-height: 1.6;
}`);

  const [jsCode, setJsCode] = useState(`// JavaScript code goes here
console.log("Hello from JavaScript!");

// Example: Add interactivity
document.addEventListener('DOMContentLoaded', function() {
    const heading = document.querySelector('h1');
    if (heading) {
        heading.addEventListener('click', function() {
            this.style.color = this.style.color === 'red' ? '#333' : 'red';
        });
    }
});`);

  const [activeTab, setActiveTab] = useState("html");
  const [isOutputOpen, setIsOutputOpen] = useState(false);
  const [errors, setErrors] = useState<string[]>([]);
  const [isRunning, setIsRunning] = useState(false);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  const validateCode = () => {
    const newErrors: string[] = [];

    // Basic HTML validation
    if (!htmlCode.includes('<!DOCTYPE html>')) {
      newErrors.push("HTML: Missing DOCTYPE declaration");
    }
    if (!htmlCode.includes('<html>') || !htmlCode.includes('</html>')) {
      newErrors.push("HTML: Missing html tags");
    }
    if (!htmlCode.includes('<head>') || !htmlCode.includes('</head>')) {
      newErrors.push("HTML: Missing head section");
    }
    if (!htmlCode.includes('<body>') || !htmlCode.includes('</body>')) {
      newErrors.push("HTML: Missing body section");
    }

    // Basic CSS validation
    const cssLines = cssCode.split('\n').filter(line => line.trim());
    cssLines.forEach((line, index) => {
      if (line.includes('{') && !line.includes('}') && !cssLines[index + 1]?.includes('}')) {
        // Check if there's a closing brace in subsequent lines
        let found = false;
        for (let i = index + 1; i < cssLines.length; i++) {
          if (cssLines[i].includes('}')) {
            found = true;
            break;
          }
        }
        if (!found) {
          newErrors.push(`CSS: Missing closing brace for selector on line ${index + 1}`);
        }
      }
    });

    // Basic JavaScript validation
    try {
      new Function(jsCode);
    } catch (error) {
      newErrors.push(`JavaScript: ${(error as Error).message}`);
    }

    setErrors(newErrors);
    return newErrors.length === 0;
  };

  const runCode = () => {
    setIsRunning(true);
    
    setTimeout(() => {
      const isValid = validateCode();
      
      if (isValid) {
        const combinedCode = `
          <!DOCTYPE html>
          <html lang="en">
          <head>
              <meta charset="UTF-8">
              <meta name="viewport" content="width=device-width, initial-scale=1.0">
              <title>Code Output</title>
              <style>
                  ${cssCode}
              </style>
          </head>
          <body>
              ${htmlCode.replace(/<!DOCTYPE html>[\s\S]*?<body[^>]*>/i, '').replace(/<\/body>[\s\S]*?<\/html>/i, '')}
              <script>
                  try {
                      ${jsCode}
                  } catch (error) {
                      console.error('JavaScript Error:', error);
                      document.body.innerHTML += '<div style="color: red; padding: 10px; background: #ffe6e6; border: 1px solid red; margin: 10px 0;">JavaScript Error: ' + error.message + '</div>';
                  }
              </script>
          </body>
          </html>
        `;

        if (iframeRef.current) {
          const iframe = iframeRef.current;
          iframe.srcdoc = combinedCode;
        }
        
        setIsOutputOpen(true);
      } else {
        setIsOutputOpen(true);
      }
      
      setIsRunning(false);
    }, 500);
  };

  const resetCode = () => {
    setHtmlCode(`<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>My Web Page</title>
</head>
<body>
    <h1>Hello World!</h1>
    <p>Welcome to the code playground.</p>
</body>
</html>`);
    
    setCssCode(`body {
    font-family: Arial, sans-serif;
    margin: 0;
    padding: 20px;
    background-color: #f0f0f0;
}

h1 {
    color: #333;
    text-align: center;
}

p {
    color: #666;
    line-height: 1.6;
}`);
    
    setJsCode(`// JavaScript code goes here
console.log("Hello from JavaScript!");

// Example: Add interactivity
document.addEventListener('DOMContentLoaded', function() {
    const heading = document.querySelector('h1');
    if (heading) {
        heading.addEventListener('click', function() {
            this.style.color = this.style.color === 'red' ? '#333' : 'red';
        });
    }
});`);
    
    setErrors([]);
  };

  const saveCode = () => {
    const codeData = {
      html: htmlCode,
      css: cssCode,
      js: jsCode,
      timestamp: new Date().toISOString()
    };
    
    localStorage.setItem('codePlaygroundData', JSON.stringify(codeData));
    
    // Show success message (you can implement a toast here)
    console.log('Code saved successfully!');
  };

  const getCurrentCode = () => {
    switch (activeTab) {
      case "html": return htmlCode;
      case "css": return cssCode;
      case "javascript": return jsCode;
      default: return "";
    }
  };

  const setCurrentCode = (code: string) => {
    switch (activeTab) {
      case "html": setHtmlCode(code); break;
      case "css": setCssCode(code); break;
      case "javascript": setJsCode(code); break;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold flex items-center gap-2">
            <Code2 className="h-8 w-8 text-primary" />
            Code Playground
          </h1>
          <p className="text-muted-foreground">Write and test HTML, CSS, and JavaScript code</p>
        </div>
        
        <div className="flex items-center gap-2">
          <Button variant="outline" onClick={saveCode}>
            <Save className="h-4 w-4 mr-2" />
            Save
          </Button>
          <Button variant="outline" onClick={resetCode}>
            <RotateCcw className="h-4 w-4 mr-2" />
            Reset
          </Button>
          <Button onClick={runCode} disabled={isRunning}>
            <Play className="h-4 w-4 mr-2" />
            {isRunning ? "Running..." : "Run Code"}
          </Button>
        </div>
      </div>

      {/* Error Display */}
      {errors.length > 0 && (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>
            <div className="space-y-1">
              <p className="font-medium">Code Errors Found:</p>
              <ul className="list-disc list-inside space-y-1">
                {errors.map((error, index) => (
                  <li key={index} className="text-sm">{error}</li>
                ))}
              </ul>
            </div>
          </AlertDescription>
        </Alert>
      )}

      {/* Success Message */}
      {errors.length === 0 && isOutputOpen && (
        <Alert className="border-green-200 bg-green-50">
          <CheckCircle className="h-4 w-4 text-green-600" />
          <AlertDescription className="text-green-800">
            Code executed successfully! Check the output below.
          </AlertDescription>
        </Alert>
      )}

      {/* Code Editor */}
      <Card className="shadow-card">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Code Editor</CardTitle>
            <div className="flex items-center gap-2">
              <Badge variant="secondary" className="text-xs">
                {activeTab.toUpperCase()}
              </Badge>
              <Button variant="ghost" size="sm">
                <Settings className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="html" className="flex items-center gap-2">
                <div className="w-3 h-3 bg-orange-500 rounded-sm"></div>
                HTML
              </TabsTrigger>
              <TabsTrigger value="css" className="flex items-center gap-2">
                <div className="w-3 h-3 bg-blue-500 rounded-sm"></div>
                CSS
              </TabsTrigger>
              <TabsTrigger value="javascript" className="flex items-center gap-2">
                <div className="w-3 h-3 bg-yellow-500 rounded-sm"></div>
                JavaScript
              </TabsTrigger>
            </TabsList>
            
            <div className="mt-4">
              <div className="relative border border-slate-700 rounded-md overflow-hidden bg-slate-900">
                {/* Line Numbers */}
                <div className="absolute left-0 top-0 w-12 bg-slate-800 border-r border-slate-700 text-slate-400 text-sm font-mono select-none z-10">
                  <div className="py-2">
                    {getCurrentCode().split('\n').map((_, index) => (
                      <div
                        key={index}
                        className="h-6 flex items-center justify-end pr-2 text-xs leading-6"
                      >
                        {index + 1}
                      </div>
                    ))}
                  </div>
                </div>
                
                {/* Code Editor */}
                <div className="relative">
                  <Textarea
                    value={getCurrentCode()}
                    onChange={(e) => setCurrentCode(e.target.value)}
                    placeholder={`Write your ${activeTab} code here...`}
                    className="min-h-[400px] w-full font-mono text-sm bg-slate-900 text-slate-100 border-0 pl-14 pr-4 py-2 resize-none focus:ring-0 focus:outline-none leading-6"
                    style={{ 
                      fontFamily: 'Monaco, Menlo, "Ubuntu Mono", monospace',
                      lineHeight: '24px'
                    }}
                    spellCheck={false}
                  />
                </div>
              </div>
            </div>
          </Tabs>
        </CardContent>
      </Card>

      {/* Output Dialog */}
      <Dialog open={isOutputOpen} onOpenChange={setIsOutputOpen}>
        <DialogContent className="max-w-4xl max-h-[80vh]">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <ExternalLink className="h-5 w-5" />
              Code Output
              {errors.length === 0 && (
                <Badge variant="secondary" className="ml-2">
                  <CheckCircle className="h-3 w-3 mr-1" />
                  Success
                </Badge>
              )}
              {errors.length > 0 && (
                <Badge variant="destructive" className="ml-2">
                  <AlertCircle className="h-3 w-3 mr-1" />
                  {errors.length} Error{errors.length > 1 ? 's' : ''}
                </Badge>
              )}
            </DialogTitle>
          </DialogHeader>
          
          <div className="space-y-4">
            {errors.length > 0 ? (
              <div className="space-y-2">
                <h3 className="font-medium text-destructive">Please fix the following errors:</h3>
                <div className="bg-destructive/10 border border-destructive/20 rounded-md p-4">
                  <ul className="space-y-2">
                    {errors.map((error, index) => (
                      <li key={index} className="flex items-start gap-2 text-sm">
                        <AlertCircle className="h-4 w-4 text-destructive mt-0.5 flex-shrink-0" />
                        <span>{error}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <p className="text-sm text-muted-foreground">
                  Fix these errors and run the code again to see the output.
                </p>
              </div>
            ) : (
              <div className="border rounded-md overflow-hidden">
                <div className="bg-muted px-3 py-2 border-b">
                  <p className="text-sm font-medium">Live Preview</p>
                </div>
                <iframe
                  ref={iframeRef}
                  className="w-full h-96 border-0"
                  title="Code Output"
                  sandbox="allow-scripts allow-same-origin"
                />
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default CodePlayground;
