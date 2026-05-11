# Travel Insights

A comprehensive travel planning and insights application built with React and Vite, powered by Firebase for real-time data management.

## Features

- **User Authentication**: Secure login and signup with Firebase Authentication
- **Trip Management**: Create, view, and manage your travel itineraries
- **Travel Modes**: Explore different transportation options (flights, trains, cars, etc.)
- **Food Choices**: Log and track food preferences during your travels
- **Stay Options**: Compare and select accommodation options
- **Travel Insights**: Get personalized recommendations and statistics about your travels
- **Rewards System**: Earn rewards for completing travel activities
- **Feedback Form**: Share your travel experiences and feedback
- **User Dashboard**: Centralized hub for all your travel information
- **Profile Management**: Customize your preferences and settings

## Tech Stack

- **Frontend**: React 19.1.1 with Vite 7.1.2
- **Styling**: Tailwind CSS 4.1.13
- **Database**: Firebase (Authentication & Firestore)
- **State Management**: React Context API
- **Routing**: React Router DOM 7.9.1
- **Charts**: Recharts 3.2.1
- **Animation**: Framer Motion 12.23.13
- **Export**: HTML2Canvas & jsPDF for document generation
- **Icons**: React Icons 5.5.0

## Project Structure

```
src/
├── components/        # Reusable UI components
├── context/          # React Context for state management
├── pages/            # Page components for different routes
├── services/         # Business logic and API services
├── App.jsx           # Main app component
├── main.jsx          # Entry point
├── firebase.js       # Firebase configuration
└── index.css         # Global styles
```

## Installation

1. Clone the repository:
```bash
git clone https://github.com/23pa1a12c5/Travel-Insights.git
cd Travel-Insights
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env
```

4. Update `.env` with your Firebase credentials.

## Development

Start the development server:
```bash
npm run dev
```

The app will be available at `http://localhost:5173/`

## Build

Build for production:
```bash
npm run build
```

## Deployment

### Firebase Hosting
```bash
firebase deploy --only hosting
```

### Firestore Rules
```bash
firebase deploy --only firestore:rules
```

## Live Demo

- **Local Development**: http://localhost:5173/
- **Production**: https://travel-insights-8ca2d.web.app

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run lint` - Run ESLint checks
- `npm run preview` - Preview production build

## License

This project is open source and available for learning and development purposes.

## Author

Created with ❤️ for travel enthusiasts
