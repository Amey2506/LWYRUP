# LWYRUP - Your Personal Legal Fixer ⚖️

> "In legal trouble? Don't drink and drive, but if you do, call me."

LWYRUP is a high-energy, fast-talking chatbot inspired by everyone's favorite "criminal" lawyer. Built with Next.js and powered by Groq's lightning-fast Llama 3.3 model, this app delivers pragmatic (and slightly shady) legal advice with the characteristic flair of a late-night TV ad.

## Features

- **Saul Goodman Persona**: Authentic, fast-talking, and metaphor-heavy legal "fixer" personality.
- **Burner Phone Aesthetic**: A gritty, dark UI with buzzing neon amber accents.
- **Real-time Streaming**: Powered by Groq AI for nearly instantaneous responses.
- **Secure Line**: A simulated secure connection vibe for all your sensitive "consultations".

## Tech Stack

- **Framework**: [Next.js 14+](https://nextjs.org/)
- **AI Integration**: [Vercel AI SDK](https://sdk.vercel.ai/docs)
- **Model**: [Groq](https://groq.com/) (Llama 3.3 70B)
- **Styling**: Tailwind CSS
- **Icons**: Lucide React

## Getting Started

### 1. Prerequisites
You'll need a Groq API key. Get one at [console.groq.com](https://console.groq.com/).

### 2. Setup
Clone the repo and install dependencies:

```bash
git clone https://github.com/Amey2506/LWYRUP.git
cd LWYRUP
npm install
```

### 3. Environment Variables
Create a `.env.local` file in the root directory:

```env
GROQ_API_KEY=your_groq_api_key_here
```

### 4. Run it
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) and start your consultation.

---

## Deployment on Vercel 🚀

Deploying this app is a breeze. Here’s how to do it "clean":

1. **Push to GitHub**: Make sure your code is pushed to your repo.
2. **Import to Vercel**: 
   - Go to [Vercel](https://vercel.com/new).
   - Connect your GitHub account and import the `LWYRUP` repository.
3. **Configure Environment Variables**:
   - In the "Environment Variables" section during setup, add:
     - `GROQ_API_KEY`: Your real Groq API key.
4. **Deploy**: Hit the deploy button. Vercel handles the build and serves it on a global edge network.

---

**DISCLAIMER**: This app is for entertainment purposes only. I'm a lawyer, but I'm not YOUR lawyer... yet. Always consult with a real, licensed professional for actual legal matters. 

*Better Call Saul!*
