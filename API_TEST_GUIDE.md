# Testing Your Gemini API Integration

## Quick Verification Steps

### 1. Verify Environment Variable
Make sure your `.env.local` file contains:
```env
GEMINI_API_KEY=your_actual_api_key_here
```

**Important:** 
- No spaces around the `=` sign
- No quotes around the API key
- File should be in the project root (same directory as `package.json`)

### 2. Restart Your Dev Server
After adding/updating `.env.local`, you MUST restart:
```bash
# Stop the current server (Ctrl+C)
# Then restart:
npm run dev
```

### 3. Test the API

#### Option A: Test via Browser Console
1. Open your app in browser (usually `http://localhost:3000`)
2. Navigate to any template (e.g., `/dashboard/content/instagram-hash-tag-generator`)
3. Fill in the form and click "Generate Content"
4. Check the browser console (F12) for any errors

#### Option B: Test via API Route Directly
Open your browser console and run:
```javascript
fetch('/api/generate', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ prompt: 'Write a short blog post about AI' })
})
  .then(r => r.json())
  .then(console.log)
  .catch(console.error)
```

### 4. Common Issues & Solutions

#### Issue: "Gemini API key is missing"
**Solution:**
- Check that `.env.local` exists in project root
- Verify variable name is exactly `GEMINI_API_KEY`
- Restart dev server after adding the key
- Check for typos or extra spaces

#### Issue: "Invalid or missing Gemini API key"
**Solution:**
- Verify the API key is correct (copy from Google AI Studio again)
- Make sure there are no extra characters or spaces
- Check that the key starts with `AIza...`
- Ensure you haven't exceeded free tier limits

#### Issue: "API quota exceeded"
**Solution:**
- Check your usage at: https://aistudio.google.com/apikey
- You may need to set up billing for higher limits
- Wait a bit and try again

#### Issue: "Model not found"
**Solution:**
- Default model is `gemini-1.5-flash`
- If you set `GEMINI_MODEL`, make sure it's a valid model name
- Available models: `gemini-1.5-flash`, `gemini-1.5-pro`, `gemini-2.0-flash-exp`

#### Issue: Server not reading environment variables
**Solution:**
- Make sure file is named exactly `.env.local` (not `.env` or `.env.local.txt`)
- Restart the dev server completely
- Check that Next.js is loading env vars (should see them in server logs)

### 5. Debug Mode

To see more detailed error messages, check:
- **Browser Console** (F12 → Console tab) - for client-side errors
- **Terminal/Server Logs** - for server-side errors and API responses

### 6. Verify API Key Format

Your API key should:
- Start with `AIza`
- Be about 39 characters long
- Look like: `AIzaSyBPA67QFocut4T3HhejHF8yVGyJQM3wO-A`

If your key looks different, you may have copied it incorrectly.

## Still Having Issues?

1. Double-check the API key in Google AI Studio
2. Try creating a new API key
3. Verify your `.env.local` file location and format
4. Check server logs for detailed error messages
5. Make sure you're using the latest version of `@google/genai` package

