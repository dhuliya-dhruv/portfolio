# 🚀 Dhruv Dhuliya — Portfolio

Modern, animated portfolio built with **Next.js 16 + Tailwind CSS + Framer Motion**.

---

## 🖥️ Run Locally

```bash
cd portfolio
npm install        # first time only
npm run dev        # start dev server
```

Open **http://localhost:3000** (or 3001 if 3000 is busy).

---

## ✏️ How to Customize

All your content lives in **one file** — easy to edit:

| What to change | File |
|----------------|------|
| Name, role, email, social links, resume | `src/lib/data.ts` → `profile` |
| About paragraphs | `src/lib/data.ts` → `about` |
| Stats (years, projects count) | `src/lib/data.ts` → `stats` |
| Skills / tech stack | `src/lib/data.ts` → `skills` |
| Projects | `src/lib/data.ts` → `projects` |
| Work experience | `src/lib/data.ts` → `experience` |
| Colors / theme | `src/app/globals.css` (`--accent` variables) |

### 📸 Replace the placeholder photo
1. Add your photo to the `public/` folder (e.g. `public/profile.jpg`)
2. Open `src/components/Hero.tsx`
3. Change `src="/profile.svg"` → `src="/profile.jpg"`
4. Recommended: square image, at least 500x500px

### 📄 Resume
Your resume is at `public/dhruv_dhuliya_resume.pdf`.
To update it, just replace that file (keep the same name).

---

## 🌐 Deploy to Vercel (FREE)

The easiest way to host a Next.js site:

### Option A — via GitHub (recommended)
1. Push this `portfolio` folder to a **new GitHub repo**:
   ```bash
   cd portfolio
   git init
   git add .
   git commit -m "Initial portfolio"
   git branch -M main
   git remote add origin https://github.com/dhuliya-dhruv/portfolio.git
   git push -u origin main
   ```
2. Go to **https://vercel.com** → Sign in with GitHub
3. Click **"Add New… → Project"** → import the `portfolio` repo
4. Vercel auto-detects Next.js → click **Deploy**
5. Done! Live in ~1 min at `https://portfolio-xxx.vercel.app`

### Option B — via Vercel CLI
```bash
npm i -g vercel
cd portfolio
vercel        # follow the prompts
```

### 🔗 Custom domain (optional)
In Vercel → Project → **Settings → Domains** → add your domain
(e.g. `dhruvdhuliya.dev`). Vercel gives you free HTTPS.

---

## 📦 Tech Stack
- **Next.js 16** (App Router)
- **React 19** + **TypeScript**
- **Tailwind CSS v4**
- **Framer Motion** (animations)
- **Lucide** + custom SVG brand icons
