# ☁️ AWS Learning Logger

> A **dark-themed, cyberpunk-style** study tracker for the **AWS Certified Solutions Architect Associate (SAA-C03)** course.  
> Built with React + Vite + Tailwind CSS + Supabase. Deploy-ready for Netlify.

![stack](https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react)
![stack](https://img.shields.io/badge/Supabase-Database-3ECF8E?style=flat-square&logo=supabase)
![stack](https://img.shields.io/badge/Netlify-Deploy-00C7B7?style=flat-square&logo=netlify)
![stack](https://img.shields.io/badge/Tailwind-CSS-38BDF8?style=flat-square&logo=tailwindcss)

---

## Features

- 📝 **Log study sessions** — section, time, topics, hands-on labs, doubts
- ✅ **Section tracker** — click to mark all 33 course sections complete
- 📊 **Analytics** — weekly bar chart of study minutes
- 📧 **Update generator** — auto-generates your Wednesday/Friday manager update
- 💾 **Real database** — all data persists in Supabase (PostgreSQL)
- 🌐 **Deployable** — one-click Netlify deploy

---

## Tech Stack

| Layer     | Tech                        |
|-----------|-----------------------------|
| Frontend  | React 18 + Vite             |
| Styling   | Tailwind CSS + custom CSS   |
| Database  | Supabase (PostgreSQL)       |
| Charts    | Recharts                    |
| Icons     | Lucide React                |
| Toasts    | React Hot Toast             |
| Deploy    | Netlify                     |

---

## Setup — Step by Step

### Step 1: Clone & Install

```bash
git clone https://github.com/YOUR_USERNAME/aws-learning-tracker.git
cd aws-learning-tracker
npm install
```

---

### Step 2: Create Supabase Project

1. Go to [supabase.com](https://supabase.com) → **New Project**
2. Give it a name like `aws-tracker`, choose a region close to you (e.g. `ap-south-1` for India)
3. Set a strong database password and save it
4. Wait ~1 min for the project to spin up

---

### Step 3: Run the SQL Schema

1. In your Supabase project → **SQL Editor** → **New Query**
2. Copy the entire contents of `supabase_schema.sql` and paste it
3. Click **Run** — you should see "Success"

This creates:
- `study_logs` table
- `completed_sections` table
- Row Level Security policies (open/public — fine for personal use)

---

### Step 4: Get Your API Keys

1. Supabase project → **Settings** → **API**
2. Copy:
   - **Project URL** → looks like `https://abcxyz.supabase.co`
   - **anon / public key** → long JWT string

---

### Step 5: Configure Environment

```bash
cp .env.example .env
```

Open `.env` and fill in your values:

```env
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

> ⚠️ Never commit `.env` to GitHub — it's already in `.gitignore`

---

### Step 6: Run Locally

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) — you should see the tracker!

---

## Deploy to Netlify

### Option A: Drag & Drop (quickest)

```bash
npm run build
```

Then drag the `dist/` folder to [app.netlify.com/drop](https://app.netlify.com/drop)

> ⚠️ This won't include env vars — use Option B for a persistent deploy.

---

### Option B: GitHub + Netlify (recommended)

1. Push your code to GitHub:
   ```bash
   git init
   git add .
   git commit -m "initial commit"
   git remote add origin https://github.com/YOUR_USERNAME/aws-learning-tracker.git
   git push -u origin main
   ```

2. Go to [netlify.com](https://netlify.com) → **Add new site** → **Import from Git**

3. Connect your GitHub repo

4. Build settings:
   | Setting       | Value          |
   |---------------|----------------|
   | Build command | `npm run build` |
   | Publish dir   | `dist`          |

5. Click **Environment variables** → Add:
   - `VITE_SUPABASE_URL` → your Supabase URL
   - `VITE_SUPABASE_ANON_KEY` → your anon key

6. Click **Deploy site** 🚀

Your app will be live at `https://your-site-name.netlify.app`

---

## Project Structure

```
aws-learning-tracker/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Header.jsx          # Top nav with progress bar
│   │   ├── StatsGrid.jsx       # 4 stat cards
│   │   ├── LogForm.jsx         # Study session form
│   │   ├── LogHistory.jsx      # Log entries list
│   │   ├── SectionTracker.jsx  # 33 section checklist
│   │   ├── UpdateGenerator.jsx # Manager update message
│   │   └── WeeklyChart.jsx     # Bar chart (Recharts)
│   ├── hooks/
│   │   └── useTracker.js       # All Supabase data logic
│   ├── data.js                 # Course sections + phases
│   ├── supabase.js             # Supabase client init
│   ├── App.jsx                 # Main layout + tabs
│   ├── main.jsx                # React entry point
│   └── index.css               # Tailwind + custom styles
├── supabase_schema.sql         # Run this in Supabase first!
├── .env.example                # Copy to .env and fill keys
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── package.json
```

---

## How to Use

| Tab            | What it does                                              |
|----------------|-----------------------------------------------------------|
| **Log Session**  | Fill in section, time, topics, labs, doubts → Save      |
| **History**      | View all past sessions, delete entries                  |
| **Sections**     | Click any section to mark complete / incomplete         |
| **Get Update**   | Auto-generates your manager email — copy & paste!       |
| **Analytics**    | Bar chart of weekly study minutes                       |

---

## Customisation

- **Your name**: update `Geddada, Balasajay` in `App.jsx` and `UpdateGenerator.jsx`
- **Manager name**: update greeting in `UpdateGenerator.jsx`
- **Colors**: edit CSS variables in `tailwind.config.js` and `index.css`
- **Course sections**: edit `src/data.js`

---

## License

MIT — Personal project. Go build something awesome. 🚀
