# Real-Time ISS & News Dashboard

A production-ready React web application that provides real-time tracking of the International Space Station (ISS) alongside curated space and science news, featuring an integrated AI chatbot assistant.

## Features

- **Live ISS Tracking:**
  - Real-time location updates every 15 seconds.
  - Interactive Leaflet map with ISS trajectory path.
  - Speed calculation using the Haversine formula.
  - Nearest location identification via reverse geocoding.
  - Historical speed chart using Recharts.
  - Live count and list of astronauts currently in space.

- **Space & Science News:**
  - Curated news feed fetched via GNews API.
  - Filtering by category and search terms.
  - Sorting by date or source.
  - Distribution chart of news sources.
  - LocalStorage caching for 15 minutes to prevent rate-limiting.

- **AI Chatbot Assistant:**
  - Context-aware chatbot powered by Hugging Face (DeepSeek model).
  - Answers questions specifically using the current dashboard telemetry and news data.
  - Clean floating UI with typing indicators and chat persistence.

- **UI/UX:**
  - Fully responsive, mobile-first design using Tailwind CSS.
  - Persistent Light/Dark mode.
  - Skeleton loaders and graceful error handling.

## Tech Stack

- **Framework:** React + Vite
- **Styling:** Tailwind CSS v4
- **Maps:** Leaflet & React-Leaflet
- **Charts:** Recharts
- **Networking:** Axios
- **AI Integration:** OpenAI SDK targeting Hugging Face Router API

## Getting Started

### Prerequisites

- Node.js (v18+)
- Hugging Face API Token (for the Chatbot)
- News API Key (GNews or compatible alternative)

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/Raiyankhan111/new.git
   cd new
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure Environment Variables:
   Copy `.env.example` to `.env.local` and add your keys:
   ```bash
   cp .env.example .env.local
   ```
   *Edit `.env.local` to include your `VITE_NEWS_API_KEY` and `VITE_HF_TOKEN`.*

4. Run the development server:
   ```bash
   npm run dev
   ```

## Deployment

This project is Vercel-ready. To deploy:
1. Connect your GitHub repository to Vercel.
2. Ensure you add `VITE_NEWS_API_KEY` and `VITE_HF_TOKEN` in the Vercel Environment Variables settings.
3. Deploy!
