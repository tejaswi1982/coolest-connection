# Coolest Connection

A minimal, polished web app that analyzes your LinkedIn connections export and instantly identifies your "coolest connection" based on a sophisticated scoring algorithm.

## Features

- **100% Client-Side Processing** - Your data never leaves your browser
- **Smart Scoring Algorithm** - Analyzes influence, role fit, and connection freshness
- **5 Modes** - Optimize for career mentorship, business leads, creative collaboration, investing insights, or just for fun
- **Personalized Outreach** - Get tailored message templates for each connection
- **Beautiful UI** - Clean, modern interface with drag-and-drop file upload
- **Robust Parsing** - Handles CSV and XLSX files with flexible column mapping

## Tech Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **PapaParse** (CSV parsing)
- **SheetJS (xlsx)** (Excel parsing)

## Quick Start

### Prerequisites

- Node.js 18+ and npm

### Installation

1. Clone or extract the repository
2. Install dependencies:

```bash
npm install
```

3. Run the development server:

```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## How to Use

### Step 1: Export Your LinkedIn Connections

1. Go to LinkedIn Settings & Privacy
2. Navigate to Data Privacy → Get a copy of your data
3. Select "Connections" only
4. Download the file (CSV or XLSX)

### Step 2: Upload to Coolest Connection

1. Choose your mode (what you want the connection for)
2. Upload your connections file
3. Get instant results!

### Try the Demo

Don't have a LinkedIn export handy? Use the sample file included at `/public/sample_connections.csv` to test the app immediately.

## Scoring Algorithm

The app uses a deterministic scoring model (0-100 points):

### Influence Score (0-55 points)
- **Seniority keywords**: Founder, CEO, Partner, VP, Director, etc.
- **Power domains**: VC, Consulting, Media, AI/ML, etc.
- **Influence boosters**: Global, Board, Advisory, etc.

### Mode-Fit Score (0-30 points)
- **Career/Mentorship**: Leaders, educators, mentors, senior titles
- **Business/Leads**: Sales, growth, partnerships, founders
- **Collab/Creative**: Creative directors, producers, designers
- **Investing/Markets**: Investors, analysts, fund managers
- **Just for Fun**: Unique/unexpected roles + high influence

### Freshness Score (0-15 points)
- Recent connections (≤90 days): 15 points
- Medium recency (≤365 days): 10 points
- Older connections: 6 points

### Tiebreakers
1. Higher mode-fit score
2. Higher influence score
3. Presence of profile URL
4. Alphabetical by name

## Project Structure

```
coolest-connection/
├── app/
│   ├── page.tsx           # Main page with UX flow
│   ├── layout.tsx         # Root layout
│   └── globals.css        # Global styles
├── components/
│   ├── UploadZone.tsx     # File upload component
│   └── ResultCard.tsx     # Results display component
├── lib/
│   ├── types.ts           # TypeScript types
│   ├── parse.ts           # CSV/XLSX parsing logic
│   ├── score.ts           # Scoring algorithm
│   └── explain.ts         # Explanation generation
├── public/
│   └── sample_connections.csv  # Sample data
└── package.json
```

## Data Privacy

- All processing happens entirely in your browser
- No data is sent to any server
- No login or authentication required
- Your LinkedIn data stays 100% private

## Supported File Formats

### CSV Files
Standard comma-separated values files exported from LinkedIn.

### XLSX Files
Excel files (both .xlsx and .xls formats).

### Column Mapping

The app automatically detects and maps various column names:

- **Name**: "First Name" + "Last Name", "Name"
- **Company**: "Company", "Company Name", "Organization"
- **Position**: "Position", "Job Title", "Title"
- **URL**: "URL", "Profile URL", "Public Profile URL"
- **Date**: "Connected On", "Connected On Date", "Connection Date"

## Building for Production

```bash
npm run build
npm start
```

## License

MIT

## Credits

Built with Next.js, TypeScript, and Tailwind CSS.
