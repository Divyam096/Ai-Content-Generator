"use client"

import templatesData from "@/lib/templates";
import React, { use, useMemo, useState } from "react";
import FormSection from "../_components/FormSection";
import OutputSection from "../_components/OutputSection";
import { TEMPLATE } from "@/app/dashboard/_component/templeatelistsearch";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

interface pageProps {
  params: Promise<{
    'template-slug': string
  }> | {
    'template-slug': string
  }
}

function CreateNewContent({ params }: pageProps) {
  // Handle both Promise and direct params for Next.js compatibility
  const resolvedParams = params instanceof Promise ? use(params) : params;
  
  // Ensure templates is an array
  const templatesArray = useMemo(() => {
    return Array.isArray(templatesData) 
      ? templatesData 
      : (templatesData as any)?.default || [];
  }, []);

  const selectedTemplate: TEMPLATE | undefined = useMemo(() => {
    return templatesArray.find(
      (template: TEMPLATE) => template.slug === resolvedParams['template-slug']
    );
  }, [templatesArray, resolvedParams]);
  const [loading, setLoading] = useState(false);
  const [aiOutput, setAiOutput] = useState<string>("");

  const GenerateAIContent = async (formData: Record<string, string>) => {
    if (!selectedTemplate) {
      return;
    }

    setLoading(true);

    try {
      const userInputs = Object.entries(formData)
        .filter(([, value]) => value && String(value).trim().length)
        .map(([key, value]) => `- ${key}: ${value}`)
        .join("\n");

      const finalPrompt = `
You are an expert AI content assistant that specializes in "${selectedTemplate.name}".

Template instructions:
${selectedTemplate.aiPrompt}

User inputs:
${userInputs || "- No additional context provided"}

Generate the final response using rich text formatting (headings, bullet points, numbered lists, tables when needed) so it can be rendered inside a WYSIWYG editor.
`.trim();

      const response = await fetch("/api/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          prompt: finalPrompt,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData?.error || `Server error: ${response.status}`);
      }

      const data = await response.json();
      console.log("API Response received:", { 
        hasResult: !!data.result, 
        resultLength: data.result?.length || 0,
        resultPreview: data.result?.substring(0, 100) || "none"
      });
      const content = data.result || "";
      console.log("Setting aiOutput:", content.substring(0, 50) + "...");
      setAiOutput(content);
    } catch (error) {
      console.error("AI generation error:", error);
      const errorMessage = error instanceof Error ? error.message : "Unknown error";
      setAiOutput(
        `Error: ${errorMessage}\n\nPlease check your API key and try again.`
      );
    } finally {
      setLoading(false);
    }
  };
  
  if (!selectedTemplate) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px]">
        <h1 className="text-2xl font-bold mb-4">Template not found</h1>
        <Link href="/dashboard">
          <Button>Go Back to Dashboard</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Back Button */}
      <Link href="/dashboard">
        <Button variant="default" className="bg-primary text-white hover:bg-primary/90">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back
        </Button>
      </Link>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {/* FormSection */}
        <div className="col-span-1">
          <FormSection
            selectedTemplate={selectedTemplate}
            userFormInput={GenerateAIContent}
            loading={loading}
          />
        </div>

        {/* OutputSection */}
        <div className="col-span-2">
          <OutputSection aiOutput={aiOutput} />
        </div>
      </div>
    </div>
  );
}

export default CreateNewContent