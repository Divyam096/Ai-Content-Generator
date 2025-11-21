# AI Provider Setup Guide

The app now supports multiple AI providers! Choose the one that works best for you.

## 🚀 Quick Setup

### Option 1: Groq (Recommended - Fast & Free)
**Best for:** Fast responses, generous free tier, no credit card needed

1. **Get API Key:**
   - Visit: https://console.groq.com
   - Sign up (free)
   - Go to API Keys section
   - Create a new API key

2. **Add to `.env.local`:**
   ```env
   AI_PROVIDER=groq
   GROQ_API_KEY=your_groq_api_key_here
   ```

3. **Free Tier:** Very generous, fast responses

---

### Option 2: OpenAI (GPT-3.5/GPT-4)
**Best for:** High quality, widely used, $5 free credit

1. **Get API Key:**
   - Visit: https://platform.openai.com/api-keys
   - Sign up (requires credit card for $5 free credit)
   - Create a new API key

2. **Add to `.env.local`:**
   ```env
   AI_PROVIDER=openai
   OPENAI_API_KEY=your_openai_api_key_here
   # Optional: OPENAI_MODEL=gpt-4 (default: gpt-3.5-turbo)
   ```

3. **Free Tier:** $5 free credit, then pay-as-you-go

---

### Option 3: Anthropic (Claude)
**Best for:** High quality, safety-focused, good free tier

1. **Get API Key:**
   - Visit: https://console.anthropic.com
   - Sign up
   - Go to API Keys section
   - Create a new API key

2. **Add to `.env.local`:**
   ```env
   AI_PROVIDER=anthropic
   ANTHROPIC_API_KEY=your_anthropic_api_key_here
   # Optional: ANTHROPIC_MODEL=claude-3-opus-20240229 (default: claude-3-haiku-20240307)
   ```

3. **Free Tier:** Good free tier available

---

## 📝 Complete `.env.local` Example

```env
# Choose your provider: groq, openai, or anthropic
AI_PROVIDER=groq

# Groq (if using Groq)
GROQ_API_KEY=gsk_your_key_here
# Optional: GROQ_MODEL=llama-3.1-70b-versatile

# OpenAI (if using OpenAI)
# OPENAI_API_KEY=sk-your_key_here
# Optional: OPENAI_MODEL=gpt-3.5-turbo

# Anthropic (if using Anthropic)
# ANTHROPIC_API_KEY=sk-ant-your_key_here
# Optional: ANTHROPIC_MODEL=claude-3-haiku-20240307
```

## 🔄 Switching Providers

Just change `AI_PROVIDER` in `.env.local` and add the corresponding API key:

```env
# Switch to OpenAI
AI_PROVIDER=openai
OPENAI_API_KEY=sk-...

# Or switch to Anthropic
AI_PROVIDER=anthropic
ANTHROPIC_API_KEY=sk-ant-...
```

**Important:** Restart your dev server after changing providers!

## 🎯 Provider Comparison

| Provider | Free Tier | Speed | Quality | Best For |
|----------|-----------|-------|---------|----------|
| **Groq** | ⭐⭐⭐⭐⭐ Very generous | ⚡⚡⚡ Very Fast | ⭐⭐⭐⭐ Good | Fast responses, high volume |
| **OpenAI** | ⭐⭐⭐ $5 credit | ⚡⚡ Fast | ⭐⭐⭐⭐⭐ Excellent | High quality, production |
| **Anthropic** | ⭐⭐⭐⭐ Good | ⚡⚡ Fast | ⭐⭐⭐⭐⭐ Excellent | Safety-focused, quality |

## 🚨 Troubleshooting

### "API key is missing"
- Make sure you added the correct key for your chosen provider
- Check the variable name matches (GROQ_API_KEY, OPENAI_API_KEY, etc.)
- Restart your dev server after adding the key

### "Rate limit exceeded"
- **Groq:** Wait a moment and try again (very generous limits)
- **OpenAI:** Check usage at https://platform.openai.com/usage
- **Anthropic:** Check usage at https://console.anthropic.com

### "Unknown AI provider"
- Make sure `AI_PROVIDER` is set to: `groq`, `openai`, or `anthropic`
- Check for typos in `.env.local`
- Restart your dev server

## 💡 Recommendation

**For development/testing:** Use **Groq** - it's fast, free, and easy to set up.

**For production:** Consider **OpenAI** or **Anthropic** for higher quality and reliability.

