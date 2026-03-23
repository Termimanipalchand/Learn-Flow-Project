'use client';

import { useSearchParams } from 'next/navigation';
import { useMemo, useState, useTransition } from 'react';
import Header from '@/components/Header';
import { useRouter } from 'next/navigation';
import PlaceCard from '@/components/PlaceCard';
import SearchFiltersComponent from '@/components/SearchFilters';
import { places } from '@/data/mockData';
import { SearchFilters } from '@/data/mockData';
import { LoadingGrid } from '@/components/Loading';
import { FaSort } from 'react-icons/fa';

export default function ResultsContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const query = searchParams.get('q') || '';

  const [filters, setFilters] = useState<SearchFilters>({});
  const [isFiltersOpen, setIsFiltersOpen] = useState(false);
  const [sortBy, setSortBy] = useState<'rating' | 'distance' | 'name'>('rating');
  const [isPending, startTransition] = useTransition();

  const filteredAndSortedPlaces = useMemo(() => {
    const filtered = places.filter(place => {
      // Text search
      const matchesQuery = !query ||
        place.name.toLowerCase().includes(query.toLowerCase()) ||
        place.description.toLowerCase().includes(query.toLowerCase()) ||
        place.tags?.some(tag => tag.toLowerCase().includes(query.toLowerCase()));

      // Category filter
      const matchesCategory = !filters.category || place.category === filters.category;

      // Price range filter
      const matchesPrice = !filters.priceRange ||
        (filters.priceRange === 'Free' && place.priceRange === 'Free') ||
        (filters.priceRange !== 'Free' && place.priceRange !== 'Free');

      // Rating filter
      const matchesRating = !filters.rating || place.rating >= filters.rating;

      // Distance filter
      const matchesDistance = !filters.distance || place.distance <= filters.distance;

      return matchesQuery && matchesCategory && matchesPrice && matchesRating && matchesDistance;
    });

    // Sort results
    const sorted = [...filtered].sort((a, b) => {
      switch (sortBy) {
        case 'rating':
          return b.rating - a.rating;
        case 'distance':
          return a.distance - b.distance;
        case 'name':
          return a.name.localeCompare(b.name);
        default:
          return 0;
      }
    });

    return sorted;
  }, [query, filters, sortBy]);



  const handleSearch = (searchQuery: string) => {
    router.push(`/results?q=${encodeURIComponent(searchQuery)}`);
  };

  const handleFiltersChange = (newFilters: SearchFilters) => {
    startTransition(() => {
      setFilters(newFilters);
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Header onSearch={handleSearch} />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search Header */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                {query ? `Search Results for "${query}"` : 'All Destinations'}
              </h1>
              <p className="text-gray-600 dark:text-gray-300">
                Found {filteredAndSortedPlaces.length} places
              </p>
            </div>

            <div className="flex items-center space-x-4">
              {/* Sort Dropdown */}
              <div className="flex items-center space-x-2">
                <FaSort className="text-gray-500" />
                <select
                  value={sortBy}
                  onChange={(e) => {
                    startTransition(() => {
                      setSortBy(e.target.value as 'rating' | 'distance' | 'name');
                    });
                  }}
                  className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-800 dark:text-white"
                >
                  <option value="rating">Sort by Rating</option>
                  <option value="distance">Sort by Distance</option>
                  <option value="name">Sort by Name</option>
                </select>
              </div>

              {/* Filters Button */}
              <SearchFiltersComponent
                filters={filters}
                onFiltersChange={handleFiltersChange}
                isOpen={isFiltersOpen}
                onToggle={() => setIsFiltersOpen(!isFiltersOpen)}
              />
            </div>
          </div>

          {/* Active Filters Display */}
          {(filters.category || filters.priceRange || filters.rating || filters.distance) && (
            <div className="flex flex-wrap gap-2 mb-4">
              {filters.category && (
                <span className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 px-3 py-1 rounded-full text-sm">
                  Category: {filters.category}
                </span>
              )}
              {filters.priceRange && (
                <span className="bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 px-3 py-1 rounded-full text-sm">
                  Price: {filters.priceRange}
                </span>
              )}
              {filters.rating && (
                <span className="bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200 px-3 py-1 rounded-full text-sm">
                  Rating: {filters.rating}+ stars
                </span>
              )}
              {filters.distance && (
                <span className="bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200 px-3 py-1 rounded-full text-sm">
                  Distance: ≤{filters.distance}km
                </span>
              )}
              <button
                onClick={() => setFilters({})}
                className="text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 text-sm underline"
              >
                Clear all filters
              </button>
            </div>
          )}
        </div>

        {/* Results Grid */}
        {isPending ? (
          <LoadingGrid count={9} />
        ) : filteredAndSortedPlaces.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredAndSortedPlaces.map((place) => (
              <PlaceCard key={place.id} place={place} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              No places found
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-6 max-w-md mx-auto">
              {query
                ? `We couldn't find any places matching "${query}". Try adjusting your search or filters.`
                : 'No places match your current filters. Try adjusting them.'
              }
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => setFilters({})}
                className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
              >
                Clear Filters
              </button>
              <button
                onClick={() => router.push('/')}
                className="bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 px-6 py-3 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
              >
                Go Home
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}