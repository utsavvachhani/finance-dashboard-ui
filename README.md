# Zorvyn Finance — Smart Financial Dashboard

![Zorvyn Dashboard](./public/screenshot.png) 

A high-end, production-ready SaaS Dashboard for personal finance and budgeting, featuring real-time analytics, transaction tracking, and **AI-powered strategic insights** using Google Gemini 2.5 Flash.

## ✨ Features
- **Modern Glassmorphism UI:** Premium aesthetic with dark mode and vibrant animations using Framer Motion.
- **AI Financial Analyst:** Real-time insights and budget forecasting powered by the Google Gemini API.
- **Dynamic Visualizations:** Balance trends and spending distribution charts.
- **Responsive Layout:** Sidebar, Topbar, and modular dashboard widgets.
- **Fully Type-Safe:** Built completely with TypeScript + React.

## 🛠️ Tech Stack
- **Framework:** Next.js (App Router)
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **AI Engine:** Google Gemini API 
- **Icons:** Lucide React
- **State Management:** Zustand

## 🚀 Getting Started

### 1. Clone the repository
```bash
git clone https://github.com/sheik7339/zorvyn-Frontend-Assignment.git
cd zorvyn-Frontend-Assignment
```

### 2. Install dependencies
```bash
npm install
```

### 3. Setup Environment Variables
Create a `.env.local` file in the root directory and add your Google Gemini API Key:
```env
GOOGLE_GEMINI_API_KEY="your-gemini-api-key-here"
```

### 4. Run the development server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## 🌐 Deploy on Vercel
1. Import the project into Vercel.
2. Under "Environment Variables", add `GOOGLE_GEMINI_API_KEY` with your selected value.
3. Click **Deploy**.

---
*Developed for the Zorvyn Frontend Assessment.*
