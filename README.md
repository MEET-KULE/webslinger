# 🕷️ WebSlinger Hack

WebSlinger Hack is a modern, interactive landing page created for a hackathon. The website provides participants with important information about the event, including hackathon details, tracks, timeline, rules, prizes, mentors, sponsors, FAQs, and registration.

## 🚀 Live Deployment

https://webslinger-hackathon.netlify.app

## 📌 Project Overview

The goal of WebSlinger Hack is to provide a visually engaging and responsive platform for a hackathon.

The website is designed around a Spider-Man inspired theme and presents the hackathon information through different interactive sections while providing a dedicated registration page for participants.

## ✨ Features Implemented

- 🕷️ Spider-Man inspired visual design
- 📱 Responsive layout for different screen sizes
- 🏠 Interactive hackathon landing page
- 📝 Dedicated registration page
- 🎯 Hackathon tracks
- 🗓️ Event timeline
- 📜 Rules and eligibility information
- 🏆 Prizes section
- 👨‍🏫 Mentors section
- 🤝 Sponsors section
- ❓ Frequently Asked Questions
- 📢 Final call-to-action section
- 🔗 Navigation between different sections
- 🎨 Reusable UI components
- ⚡ Production-ready Next.js build

## 🛠️ Technologies & Libraries Used

### Framework & Languages

- Next.js
- React
- TypeScript

### Styling

- Tailwind CSS
- Tailwind Merge
- CSS

### UI & Components

- shadcn/ui
- Base UI
- Lucide React
- Class Variance Authority
- clsx

### Animation & Analytics

- Motion
- Vercel Analytics

### Package Manager

- pnpm

## 📁 Project Structure

```text
webslinger/
├── app/
│   ├── register/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
│
├── components/
│   ├── about.tsx
│   ├── faq.tsx
│   ├── final-cta.tsx
│   ├── footer.tsx
│   ├── hero.tsx
│   ├── mentors.tsx
│   ├── navbar.tsx
│   ├── prizes.tsx
│   ├── sponsors.tsx
│   ├── timeline.tsx
│   ├── tracks.tsx
│   └── ...
│
├── lib/
├── public/
├── package.json
├── pnpm-lock.yaml
├── next.config.mjs
├── postcss.config.mjs
├── tsconfig.json
├── components.json
├── .gitignore
└── README.md
```

📸 Screenshots

Homepage
![WebSlinger Homepage](./public/screenshots/homepage.png)


Registration Page

![WebSlinger Registration](./public/screenshots/registeration_page.png)





💻 Run Locally

1. Clone the repository

git clone git@github.com:MEET-KULE/webslinger.git
cd webslinger

2. Install dependencies

pnpm install

3. Start the development server

pnpm dev

Open http://localhost:3000 in your browser.

📦 Production Build

To create an optimized production build:

pnpm build

🌐 Deployment

The project is deployed using Netlify.

Live Website:
https://webslinger-hackathon.netlify.app

👨‍💻 Project

WebSlinger Hack — Hackathon Landing Page

Built as a hackathon web project using modern React and Next.js technologies.

📄 License

This project is created for educational and hackathon purposes.
