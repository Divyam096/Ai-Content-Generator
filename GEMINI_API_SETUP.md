# How to Get Your Gemini API Key

## Step 1: Visit Google AI Studio
Go to: **https://aistudio.google.com/apikey**

## Step 2: Sign In
- Sign in with your Google account
- If you don't have one, create a free Google account

## Step 3: Create API Key
1. Click **"Create API Key"** or **"Get API Key"** button
2. Select an existing Google Cloud project OR create a new one
3. Your API key will be generated and displayed
4. **Copy the API key immediately** (you won't be able to see it again)

## Step 4: Add to Your Project

### Create `.env.local` file in your project root:
```bash
# In the root directory: h:\nextjs project\ai-content-generator\.env.local
```

### Add your API key:
```env
GEMINI_API_KEY=your_api_key_here
```

**Important:** 
- Replace `your_api_key_here` with the actual key you copied
- Never commit `.env.local` to git (it should already be in `.gitignore`)
- The file should be in the same directory as `package.json`

## Step 5: Restart Your Dev Server
After adding the API key, restart your Next.js development server:
```bash
npm run dev
```

## Alternative Environment Variable Names
The code also accepts these variable names (in order of priority):
- `GEMINI_API_KEY` (recommended)
- `GOOGLE_API_KEY`
- `NEXT_PUBLIC_GEMINI_API_KEY`

## Optional: Set Custom Model
You can also specify a different Gemini model:
```env
GEMINI_API_KEY=your_api_key_here
GEMINI_MODEL=gemini-1.5-pro
```

Available models:
- `gemini-1.5-flash` (default - fast and free tier friendly)
- `gemini-1.5-pro` (more capable, slower)
- `gemini-2.0-flash-exp` (experimental)

## Free Tier Limits
- Google provides a generous free tier for Gemini API
- Check current limits at: https://ai.google.dev/pricing

## Troubleshooting
If you get an error about missing API key:
1. Make sure `.env.local` is in the project root
2. Make sure the variable name is exactly `GEMINI_API_KEY`
3. Restart your dev server after adding the key
4. Check that there are no extra spaces or quotes around the key


