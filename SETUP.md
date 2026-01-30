# 🚀 Coolest Connection - Setup Guide

## Quick Start (2 minutes)

```bash
cd coolest-connection
npm install
npm run dev
```

Then open http://localhost:3000

## Detailed Setup Instructions

### 1. Prerequisites

Make sure you have installed:
- **Node.js 18 or higher** ([download here](https://nodejs.org/))
- **npm** (comes with Node.js)

Verify your installation:
```bash
node --version  # Should be v18 or higher
npm --version   # Should be 9 or higher
```

### 2. Install Dependencies

Navigate to the project directory and install all required packages:

```bash
cd coolest-connection
npm install
```

This will install:
- Next.js 14
- React 18
- TypeScript
- Tailwind CSS
- PapaParse (CSV parser)
- xlsx (Excel parser)

### 3. Run Development Server

```bash
npm run dev
```

You should see:
```
✓ Ready in 2.3s
○ Local:        http://localhost:3000
```

### 4. Open the App

Open your browser and go to:
- **http://localhost:3000**

### 5. Test with Sample Data

The app includes a sample CSV file for testing:
1. Click "Don't have a file? Download a sample CSV to try it out"
2. Or directly use `/public/sample_connections.csv`
3. Upload it to see the analysis in action

## Using Your Real LinkedIn Data

### How to Export LinkedIn Connections

1. **Go to LinkedIn** → Settings & Privacy
2. **Data Privacy** → Get a copy of your data
3. **Select "Connections"** only (uncheck other data types)
4. **Request archive** → Wait for email (usually arrives within 10 minutes)
5. **Download** the file from the email
6. **Extract** the ZIP file
7. **Find** `Connections.csv` in the extracted folder
8. **Upload** this file to the app

## Project Structure

```
coolest-connection/
│
├── 📁 app/                    # Next.js App Router
│   ├── page.tsx              # Main application page
│   ├── layout.tsx            # Root layout component
│   └── globals.css           # Global CSS + Tailwind
│
├── 📁 components/             # React components
│   ├── UploadZone.tsx        # File upload UI
│   └── ResultCard.tsx        # Results display
│
├── 📁 lib/                    # Core logic
│   ├── types.ts              # TypeScript interfaces
│   ├── parse.ts              # CSV/XLSX parsing
│   ├── score.ts              # Scoring algorithm
│   └── explain.ts            # Message generation
│
├── 📁 public/                 # Static files
│   └── sample_connections.csv # Test data
│
├── package.json              # Dependencies
├── tsconfig.json             # TypeScript config
├── tailwind.config.js        # Tailwind config
├── next.config.js            # Next.js config
└── README.md                 # Documentation
```

## File Format Requirements

### Supported Formats
- ✅ CSV (`.csv`)
- ✅ XLSX (`.xlsx`)
- ✅ XLS (`.xls`)

### Required Columns

The app automatically detects these column names (case-insensitive):

| Data | Possible Column Names |
|------|----------------------|
| **Name** | "First Name" + "Last Name", or "Name" |
| **Company** | "Company", "Company Name", "Organization" |
| **Position** | "Position", "Job Title", "Title" |
| **Profile URL** | "URL", "Profile URL", "Public Profile URL" |
| **Connection Date** | "Connected On", "Connected On Date" |

### Minimum Requirements
- ✅ Must have name data (either combined or first+last)
- ⚠️ Other fields are optional but improve results

## Troubleshooting

### "No valid connections found"
- **Check** that your file has a name column
- **Verify** the file isn't empty
- **Try** the sample CSV to confirm the app works

### "Unsupported file format"
- **Confirm** file extension is .csv, .xlsx, or .xls
- **Re-download** from LinkedIn if corrupted
- **Don't use** ZIP files directly (extract first)

### Page won't load
- **Check** that you ran `npm install`
- **Verify** port 3000 isn't already in use
- **Try** `npm run dev` again

### Dependencies not installing
- **Delete** `node_modules` folder and `package-lock.json`
- **Run** `npm install` again
- **Update** Node.js to version 18+

## Build for Production

To create an optimized production build:

```bash
npm run build
npm start
```

The production build will be faster and more optimized.

## Features Overview

### 🎯 Five Modes
1. **Career / Mentorship** - Find senior leaders and mentors
2. **Business / Leads** - Find sales and partnership opportunities
3. **Collab / Creative** - Find creative collaborators
4. **Investing / Markets** - Find investors and analysts
5. **Just for Fun** - Find the most unique connection

### 🔒 Privacy-First
- Zero server uploads
- Client-side processing only
- No login required
- Your data stays in your browser

### 🎨 Clean UI
- Drag-and-drop file upload
- Instant analysis
- Beautiful results card
- Copy message templates
- Debug view for top 5 connections

### 🧠 Smart Scoring
- Analyzes 15+ seniority keywords
- Evaluates 15+ power domains
- Mode-specific keyword matching
- Connection freshness weighting
- Sophisticated tiebreakers

## Need Help?

If you encounter issues:
1. Check this SETUP.md file
2. Review the README.md
3. Verify all prerequisites are installed
4. Try the sample CSV first

## Next Steps

✅ Run `npm run dev`  
✅ Open http://localhost:3000  
✅ Try the sample CSV  
✅ Export your LinkedIn connections  
✅ Discover your coolest connection!

---

Built with ❤️ using Next.js, TypeScript, and Tailwind CSS
