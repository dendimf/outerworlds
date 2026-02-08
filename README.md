# OUTER WORLDS 🌌

A stunning, interactive journey through our Solar System built with **Next.js 14** and **Supabase**.

![Next.js](https://img.shields.io/badge/Next.js-14-black)
![React](https://img.shields.io/badge/React-18-blue)
![Supabase](https://img.shields.io/badge/Supabase-Database-green)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)

## ✨ Features

- 🪐 **8 Planets**: Explore Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, and Neptune
- 🎨 **Beautiful UI**: Modern, space-themed design with smooth animations
- ⏱️ **Mars Countdown**: Real-time countdown to the next Mars mission
- 📸 **Gallery**: Stunning images from space missions
- 📱 **Responsive**: Works perfectly on desktop, tablet, and mobile
- 🚀 **Fast**: Built with Next.js 14 App Router for optimal performance
- 💾 **Supabase Backend**: Cloud database with real-time capabilities

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ installed
- Supabase account (free tier works!)

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd OUTER_WORLDS
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up Supabase**
   
   - Go to [Supabase](https://supabase.com) and create a new project
   - Copy your project URL and anon key
   - Update `.env.local` with your credentials (already configured)

4. **Create database tables**
   
   - Open Supabase SQL Editor
   - Run the SQL script from `scripts/setup-supabase.sql`
   - This will create tables and seed planet data

5. **Start development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
OUTER_WORLDS/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── layout.tsx         # Root layout
│   │   ├── page.tsx           # Home page
│   │   ├── [id]/[uuid]/       # Planet detail pages
│   │   └── api/               # API routes
│   │       ├── planets/       # Fetch planets
│   │       ├── gallery/       # Fetch gallery
│   │       └── mars-mission/  # Fetch Mars mission
│   ├── components/            # React components
│   │   ├── HomePage.tsx
│   │   ├── PlanetSection.tsx
│   │   ├── MarsCountdown.tsx
│   │   ├── MissionSection.tsx
│   │   ├── GallerySection.tsx
│   │   └── PlanetDetailPage.tsx
│   ├── hooks/                 # Custom React hooks
│   │   ├── usePlanets.ts
│   │   ├── useMarsMission.ts
│   │   └── useGallery.ts
│   ├── lib/                   # Utilities
│   │   └── supabase.ts       # Supabase client
│   └── types/                 # TypeScript types
│       └── index.ts
├── scripts/
│   └── setup-supabase.sql    # Database schema
├── .env.local                # Environment variables
└── package.json
```

## 🗄️ Database Schema

### Tables

- **planets**: All 8 planets with detailed information
- **galleries**: Space mission images
- **mars_mission**: Mars mission countdown data

All tables have Row Level Security (RLS) enabled with public read access.

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Database**: Supabase (PostgreSQL)
- **Fonts**: Inter, Outfit, JetBrains Mono
- **Deployment**: Vercel (recommended)

## 📝 Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
npm run seed     # Verify Supabase connection
```

## 🌐 Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Import project in [Vercel](https://vercel.com)
3. Add environment variables:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`
4. Deploy!

## 🎨 Customization

### Adding New Planets

1. Add planet data to Supabase `planets` table
2. The app will automatically fetch and display it

### Updating Styles

- Edit `tailwind.config.js` for theme colors
- Modify `src/app/globals.css` for global styles

## 📄 License

MIT License - feel free to use this project for learning and personal projects!

## 🙏 Credits

- Planet images: NASA, ESA, and various space agencies
- Inspiration: The beauty of our Solar System

---

**Built with ❤️ and ☕ for space enthusiasts**
