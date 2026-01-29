# TravelDoc - Visa Requirements Checker

A production-ready, mobile-first Next.js PWA for checking visa requirements, optimized for Refugee Travel Document holders.

## Features

- Check visa requirements for 190+ countries
- Specialized for Refugee Travel Document holders
- Dark/Light mode support
- Recent searches history
- Save favorite countries
- Mobile-first, responsive design
- PWA installable

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** TailwindCSS + shadcn/ui
- **Icons:** lucide-react
- **State:** React hooks + localStorage

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd traveldoc

# Install dependencies
npm install

# Copy environment variables
cp .env.example .env.local

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `SHERPA_API_KEY` | API key for Sherpa visa data | No (uses mock data if not set) |

## Project Structure

```
traveldoc/
├── app/                    # Next.js App Router pages
│   ├── api/visa/          # API route for visa data
│   ├── countries/         # Browse countries page
│   ├── results/           # Search results page
│   └── settings/          # Settings page
├── components/
│   ├── ui/                # shadcn/ui components
│   ├── layout/            # Header, Footer, WhatsApp button
│   ├── home/              # Home page components
│   ├── results/           # Results page components
│   └── shared/            # Shared components
├── hooks/                 # Custom React hooks
├── lib/                   # Utilities and API clients
│   └── sherpa/            # Sherpa API integration
└── providers/             # React context providers
```

## Visa Categories

| Category | Description |
|----------|-------------|
| Visa-Free | No visa required |
| eVisa | Apply online before travel |
| Visa on Arrival | Get visa at destination |
| Embassy Visa | Must apply at embassy |
| Not Permitted | Entry not allowed |
| Unknown | Unable to determine |

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add environment variables if needed
4. Deploy!

### Manual Build

```bash
npm run build
npm start
```

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT

---

Created by Aboud Elzubair
