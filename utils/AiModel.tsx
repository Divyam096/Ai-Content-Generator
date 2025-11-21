/**
 * AI content generation helper - supports multiple providers
 * Currently configured for: Groq (fast, generous free tier)
 * Easy to switch to: OpenAI, Anthropic, Together AI, etc.
 */

// ===== CONFIGURATION =====
// Set your preferred provider in .env.local:
// AI_PROVIDER=groq (default) | openai | anthropic | together
const DEFAULT_PROVIDER = "groq";

// ===== GROQ IMPLEMENTATION =====
async function generateWithGroq(prompt: string): Promise<string> {
  const apiKey = process.env.GROQ_API_KEY || process.env.NEXT_PUBLIC_GROQ_API_KEY;
  
  // Debug logging
  console.log("=== GROQ API DEBUG ===");
  console.log("API Key exists:", !!apiKey);
  console.log("API Key length:", apiKey?.length || 0);
  console.log("API Key prefix:", apiKey?.substring(0, 10) || "none");
  console.log("API Key ends with:", apiKey?.substring(apiKey.length - 5) || "none");
  console.log("Has placeholder:", apiKey?.includes("your_groq") || apiKey?.includes("your_key") || false);
  console.log("GROQ_API_KEY env var:", !!process.env.GROQ_API_KEY);
  console.log("NEXT_PUBLIC_GROQ_API_KEY env var:", !!process.env.NEXT_PUBLIC_GROQ_API_KEY);
  console.log("=====================");
  
  if (!apiKey || apiKey.includes("your_groq") || apiKey.includes("your_key") || apiKey.trim() === "") {
    throw new Error(
      "Groq API key is missing or invalid. Please:\n" +
      "1. Get a free key at https://console.groq.com\n" +
      "2. Add GROQ_API_KEY=your_actual_key to .env.local (replace 'your_actual_key' with your real key)\n" +
      "3. Make sure there are NO spaces around the = sign\n" +
      "4. Restart your dev server after adding the key"
    );
  }

  // Trim any whitespace that might have been accidentally added
  const trimmedKey = apiKey.trim();
  
  // Try multiple model names in case one doesn't work
  // Updated list with currently available models (as of 2025)
  const defaultModel = process.env.GROQ_MODEL || "llama-3.1-8b-instant";
  const modelsToTry = [
    defaultModel,
    // Fallback models if the default doesn't work
    "llama-3.1-8b-instant", // Fast and reliable (if user set a different default)
    "mixtral-8x7b-32768", // Alternative option
  ].filter((model, index, self) => self.indexOf(model) === index); // Remove duplicates
  
  let lastError: Error | null = null;
  
  for (const model of modelsToTry) {
    try {
      console.log(`Attempting Groq API request with model: ${model}`);
      console.log("Using API key:", trimmedKey.substring(0, 10) + "...");
      
      const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${trimmedKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: model,
          messages: [
            {
              role: "user",
              content: prompt,
            },
          ],
          temperature: 0.7,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        const errorMsg = errorData?.error?.message || errorData?.message || `HTTP ${response.status}`;
        
        console.error(`Groq API Error (model: ${model}):`, {
          status: response.status,
          statusText: response.statusText,
          errorData: errorData
        });
        
        if (response.status === 401) {
          // Don't try other models if it's an auth error
          throw new Error(
            `Invalid Groq API key (401 Unauthorized).\n\n` +
            `Troubleshooting:\n` +
            `1. Verify your API key at https://console.groq.com\n` +
            `2. Make sure the key starts with 'gsk_' and is about 56 characters long\n` +
            `3. Check .env.local has: GROQ_API_KEY=gsk_your_actual_key (no spaces, no quotes)\n` +
            `4. RESTART your dev server after updating .env.local (Ctrl+C then npm run dev)\n` +
            `5. Current key length: ${trimmedKey.length} characters\n` +
            `6. Key prefix: ${trimmedKey.substring(0, 4)}...\n` +
            `7. Try creating a new API key if this one doesn't work`
          );
        }
        if (response.status === 429) {
          throw new Error("Groq rate limit exceeded. Wait a moment and try again.");
        }
        // If it's a model error (404, decommissioned, or model-related), try next model
        const isModelError = 
          response.status === 404 || 
          errorData?.error?.code === "model_decommissioned" ||
          errorMsg.toLowerCase().includes("model") ||
          errorMsg.toLowerCase().includes("decommissioned");
        
        if (isModelError) {
          console.log(`Model ${model} not available (${errorData?.error?.code || response.status}), trying next...`);
          lastError = new Error(`Model ${model} not available: ${errorMsg}`);
          continue;
        }
        // For other errors, throw immediately
        throw new Error(`Groq API error: ${errorMsg}`);
      }

      const data = await response.json();
      const content = data?.choices?.[0]?.message?.content;

      if (!content || typeof content !== "string") {
        throw new Error("Groq did not return any content.");
      }

      console.log(`✅ Successfully used Groq model: ${model}`);
      return content.trim();
    } catch (modelError) {
      if (modelError instanceof Error) {
        const errorMsg = modelError.message.toLowerCase();
        // If it's an auth error, don't try other models
        if (errorMsg.includes("401") || errorMsg.includes("unauthorized") || errorMsg.includes("invalid")) {
          throw modelError;
        }
        // If it's a quota error, don't try other models
        if (errorMsg.includes("429") || errorMsg.includes("quota") || errorMsg.includes("rate limit")) {
          throw modelError;
        }
      }
      lastError = modelError instanceof Error ? modelError : new Error(String(modelError));
      continue;
    }
  }
  
  // If all models failed, provide helpful error message
  if (lastError) {
    throw new Error(
      `All Groq models failed. Last error: ${lastError.message}\n\n` +
      `Please check:\n` +
      `1. Your API key is valid at https://console.groq.com\n` +
      `2. Try setting GROQ_MODEL=llama-3.1-8b-instant in .env.local\n` +
      `3. Check available models at https://console.groq.com/docs/models`
    );
  }
  throw new Error("All Groq models failed. Check your API key and try again.");
}

// ===== OPENAI IMPLEMENTATION =====
async function generateWithOpenAI(prompt: string): Promise<string> {
  const apiKey = process.env.OPENAI_API_KEY || process.env.NEXT_PUBLIC_OPENAI_API_KEY;
  
  if (!apiKey) {
    throw new Error(
      "OpenAI API key is missing. Get a key at https://platform.openai.com/api-keys and add OPENAI_API_KEY to .env.local"
    );
  }

  const model = process.env.OPENAI_MODEL || "gpt-3.5-turbo";
  
  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: model,
      messages: [
        {
          role: "user",
          content: prompt,
        },
      ],
      temperature: 0.7,
    }),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    const errorMsg = errorData?.error?.message || `HTTP ${response.status}`;
    
    if (response.status === 401) {
      throw new Error("Invalid OpenAI API key. Check your OPENAI_API_KEY in .env.local");
    }
    if (response.status === 429) {
      throw new Error("OpenAI rate limit exceeded. Wait a moment and try again.");
    }
    throw new Error(`OpenAI API error: ${errorMsg}`);
  }

  const data = await response.json();
  const content = data?.choices?.[0]?.message?.content;

  if (!content || typeof content !== "string") {
    throw new Error("OpenAI did not return any content.");
  }

  return content.trim();
}

// ===== ANTHROPIC (CLAUDE) IMPLEMENTATION =====
async function generateWithAnthropic(prompt: string): Promise<string> {
  const apiKey = process.env.ANTHROPIC_API_KEY || process.env.NEXT_PUBLIC_ANTHROPIC_API_KEY;
  
  if (!apiKey) {
    throw new Error(
      "Anthropic API key is missing. Get a key at https://console.anthropic.com and add ANTHROPIC_API_KEY to .env.local"
    );
  }

  const model = process.env.ANTHROPIC_MODEL || "claude-3-haiku-20240307";
  
  const response = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "x-api-key": apiKey,
      "anthropic-version": "2023-06-01",
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: model,
      max_tokens: 4096,
      messages: [
        {
          role: "user",
          content: prompt,
        },
      ],
    }),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    const errorMsg = errorData?.error?.message || `HTTP ${response.status}`;
    
    if (response.status === 401) {
      throw new Error("Invalid Anthropic API key. Check your ANTHROPIC_API_KEY in .env.local");
    }
    if (response.status === 429) {
      throw new Error("Anthropic rate limit exceeded. Wait a moment and try again.");
    }
    throw new Error(`Anthropic API error: ${errorMsg}`);
  }

  const data = await response.json();
  const content = data?.content?.[0]?.text;

  if (!content || typeof content !== "string") {
    throw new Error("Anthropic did not return any content.");
  }

  return content.trim();
}

// ===== MAIN EXPORT =====
export async function generateAIContent(prompt: string): Promise<string> {
  if (!prompt?.trim()) {
    throw new Error("Prompt is required.");
  }

  // Get provider from env or use default
  const provider = (process.env.AI_PROVIDER || DEFAULT_PROVIDER).toLowerCase();

  try {
    switch (provider) {
      case "groq":
        return await generateWithGroq(prompt);
      
      case "openai":
        return await generateWithOpenAI(prompt);
      
      case "anthropic":
      case "claude":
        return await generateWithAnthropic(prompt);
      
      default:
        throw new Error(
          `Unknown AI provider: ${provider}. Set AI_PROVIDER to: groq, openai, or anthropic`
        );
    }
  } catch (error) {
    console.error(`AI generation error (${provider}):`, error);
    
    if (error instanceof Error) {
      throw error; // Re-throw with the original error message
    }
    
    throw new Error(`Failed to generate content with ${provider}.`);
  }
}
