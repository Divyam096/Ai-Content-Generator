# 🔍 API Key Debugging Guide

## Common Issues & Solutions

### Issue 1: "Invalid API key" (401 Error)

**Possible Causes:**
1. ❌ API key is still a placeholder (`your_groq_api_key_here`)
2. ❌ Extra spaces in `.env.local` file
3. ❌ Wrong API key format
4. ❌ Server not restarted after adding key
5. ❌ Key copied incorrectly (missing characters)

### Issue 2: API Key Format

**Groq API Key:**
- Should start with: `gsk_`
- Length: ~56 characters
- Example: `gsk_1234567890abcdefghijklmnopqrstuvwxyz1234567890abcdefghijklmnop`

**Gemini API Key:**
- Should start with: `AIza`
- Length: ~39 characters
- Example: `AIzaSyBPA67QFocut4T3HhejHF8yVGyJQM3wO-A`

**OpenAI API Key:**
- Should start with: `sk-`
- Length: ~51 characters
- Example: `sk-proj-1234567890abcdefghijklmnopqrstuvwxyz1234567890abcdefghijklmnop`

### Issue 3: .env.local File Format

**✅ CORRECT:**
```env
GROQ_API_KEY=gsk_your_actual_key_here
```

**❌ WRONG (has spaces):**
```env
GROQ_API_KEY = gsk_your_actual_key_here
```

**❌ WRONG (has quotes):**
```env
GROQ_API_KEY="gsk_your_actual_key_here"
```

**❌ WRONG (placeholder):**
```env
GROQ_API_KEY=your_groq_api_key_here
```

## Step-by-Step Fix

### Step 1: Verify Your API Key
1. Go to https://console.groq.com
2. Check your API keys
3. Copy the FULL key (should start with `gsk_`)

### Step 2: Update .env.local
1. Open `.env.local` in your project root
2. Find the line: `GROQ_API_KEY=your_groq_api_key_here`
3. Replace it with: `GROQ_API_KEY=gsk_your_actual_key_here`
4. **NO spaces** around the `=`
5. **NO quotes** around the key
6. Save the file

### Step 3: Restart Server
1. Stop server: `Ctrl+C`
2. Start again: `npm run dev`
3. **This is CRITICAL** - Next.js only reads env vars on startup

### Step 4: Check Server Logs
When you try to generate content, check the terminal for:
```
=== GROQ API DEBUG ===
API Key exists: true
API Key length: 56
API Key prefix: gsk_1234...
Has placeholder: false
```

If you see `Has placeholder: true`, the key wasn't replaced correctly.

## Quick Test

Add this to your `.env.local` temporarily to test:
```env
GROQ_API_KEY=gsk_test_key_12345
```

Then check server logs - you should see the debug output showing the key format.

## Still Not Working?

1. **Double-check the key** - Copy it again from the provider's website
2. **Check for hidden characters** - Sometimes copying adds invisible characters
3. **Try a new API key** - Create a fresh key from the provider
4. **Check file encoding** - Make sure `.env.local` is saved as UTF-8
5. **Verify file location** - Must be in project root (same folder as `package.json`)

## Need Help?

Check the server console logs - they now show detailed debug information about:
- Whether the key exists
- Key length
- Key prefix
- Whether it contains placeholders

