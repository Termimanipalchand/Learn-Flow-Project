# Smart Tourism Recommendation System

A modern web application for discovering tourist places, hotels, and restaurants with location-based search and recommendations.

## Features

- **Location-Based Search**: Search for tourist destinations and get nearby attractions
- **Tourist Places Display**: View detailed information about famous places with images, ratings, and descriptions
- **Nearby Hotels & Resorts**: Find accommodation options near tourist spots
- **Nearby Restaurants**: Discover dining options with cuisine types and ratings
- **Interactive Map**: View locations on an integrated map (requires Google Maps API key)
- **Recommendation Engine**: Get personalized suggestions based on ratings and distance
- **Modern UI**: Clean, responsive design with dark mode support
- **Favorites**: Save your favorite places for later

## Tech Stack

- **Frontend**: Next.js 16, React 19, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes (for future expansion)
- **Database**: Mock data (can be replaced with MongoDB)
- **Maps**: Google Maps API (optional, requires API key)
- **Icons**: React Icons
- **Styling**: Tailwind CSS with dark mode

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd smart-tourism-system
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

### Build for Production

```bash
npm run build
```

### Deploy to GitHub Pages

This project is configured for automatic deployment to GitHub Pages using GitHub Actions:

1. Push your code to a GitHub repository
2. Go to repository Settings > Pages
3. Set Source to "GitHub Actions"
4. The workflow will automatically build and deploy on every push to main branch

Alternatively, for manual deployment:
1. Build the project: `npm run build`
2. The static files will be in the `out` directory
3. Enable GitHub Pages and select the `out` folder as source

## Project Structure

```
├── app/                    # Next.js app directory
│   ├── details/[id]/      # Dynamic place details page
│   ├── map/               # Map view page
│   ├── results/           # Search results page
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── components/            # Reusable React components
│   ├── Header.tsx         # Navigation header
│   ├── PlaceCard.tsx      # Place display card
│   ├── HotelCard.tsx      # Hotel display card
│   └── RestaurantCard.tsx # Restaurant display card
├── data/                  # Mock data
│   └── mockData.ts        # Sample places, hotels, restaurants
├── public/                # Static assets
└── styles/                # Global styles
```

## API Integration

### Google Maps API

To enable map functionality:

1. Get a Google Maps API key from [Google Cloud Console](https://console.cloud.google.com/)
2. Enable the following APIs:
   - Maps JavaScript API
   - Places API
3. Add your API key to environment variables (for client-side use)

### Google Places API

For real place data, integrate Google Places API in the API routes.

## Customization

- **Data**: Replace mock data in `data/mockData.ts` with real API calls
- **Styling**: Modify Tailwind classes in components
- **Features**: Add new features in the respective components and pages

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source and available under the [MIT License](LICENSE).
