import { useState } from 'react';
import { destinations } from '../../data/destinations';
import DestinationCard from './components/DestinationCard';
import { Search } from 'lucide-react';

const ExplorePage = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredDestinations = destinations.filter(destination =>
    destination.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-4">
      {/* Search Bar */}
      <div className="relative mb-6">
        <input
          type="text"
          placeholder="Busca un destino..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-10 pr-4 py-3 rounded-full bg-white shadow-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
      </div>

      {/* Filters button (placeholder for now) */}
      <div className="mb-4">
        <button className="w-full bg-white text-gray-700 font-semibold py-2 px-4 rounded-lg shadow hover:bg-gray-100 transition-colors duration-200">
          Filtros Avanzados (Próximamente)
        </button>
      </div>

      {/* Destinations Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {filteredDestinations.length > 0 ? (
          filteredDestinations.map(destination => (
            <DestinationCard key={destination.id} destination={destination} />
          ))
        ) : (
          <p className="text-center text-gray-500 col-span-full">No se encontraron destinos.</p>
        )}
      </div>
    </div>
  );
};

export default ExplorePage;
