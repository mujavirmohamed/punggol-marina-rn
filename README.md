# Punggol Marina Residents Network Web Application

A modern, premium web application for the Punggol Marina Residents Network, built with cutting-edge technologies for easy maintenance and scalability.

## 🚀 Features

- **Events Management**: Browse and register for community events
- **Facility Booking**: Reserve BBQ pits, function rooms, sports courts, and more
- **Authentication**: Mock Singpass and OnePA integration for secure login
- **Responsive Design**: Optimized for mobile, tablet, and desktop
- **Premium UI**: Modern design with Tailwind CSS

## 🛠️ Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS 3.4
- **Icons**: Lucide React
- **State Management**: React Context API

## 📦 Installation

1. Clone the repository:
```bash
git clone https://github.com/mujavirmohamed/punggol-marina-rn.git
cd punggol-marina-rn
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🏗️ Project Structure

```
pmrn_webapp/
├── src/
│   ├── app/              # Next.js app router pages
│   │   ├── events/       # Events listing and details
│   │   ├── facilities/   # Facilities booking
│   │   ├── login/        # Authentication page
│   │   └── ...
│   ├── components/       # Reusable components (Navbar, Footer)
│   ├── context/          # React Context (AuthContext)
│   └── lib/              # Utilities and mock data
├── public/               # Static assets
└── ...
```

## 🔐 Authentication

The application uses **mock authentication** for development purposes:
- **Singpass**: Simulates Singapore's national digital identity system
- **OnePA**: Simulates People's Association authentication

For production deployment, integrate with actual Singpass NDI API and OnePA API.

## 📋 Deployment Requirements

### Hosting
- **Recommended**: Vercel (optimized for Next.js)
- **Alternatives**: AWS Amplify, Netlify, or VPS with Docker

### Database
- **Recommended**: Supabase (PostgreSQL)
- **Alternatives**: AWS RDS, Google Cloud SQL

### Domain & SSL
- Purchase a domain (e.g., `punggolmarinarn.org.sg`)
- SSL certificate (included with Vercel/Netlify)

### Authentication Services (Production)
- **Singpass API**: Apply to GovTech for NDI API access
- **OnePA API**: Partner with People's Association

### Email Service
- Resend or SendGrid for transactional emails

## 🧪 Build & Test

```bash
# Build for production
npm run build

# Run linting
npm run lint
```

## 📝 License

This project is created for the Punggol Marina Residents Network.

## 👥 Contributors

- Initial development by Antigravity AI Agent

---

**Note**: This is a demonstration project with mock data and authentication. For production use, integrate with real APIs and databases.
