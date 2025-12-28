import { useParams, Navigate } from 'react-router-dom';
import { destinations } from '../../data/destinations';
import { Bookmark, Camera, ArrowRight, Share2, Star } from 'lucide-react';

const DestinationDetailPage = () => {
  const { id } = useParams();
  const destination = destinations.find(d => d.id === id);

  if (!destination) {
    return <Navigate to="/explore" replace />;
  }

  return (
    <div className="bg-gray-50">
      {/* Image Header */}
      <div className="relative">
        <img src={destination.image} alt={destination.name} className="w-full h-64 object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
        <h1 className="absolute bottom-4 left-4 text-3xl font-bold text-white">
          {destination.name}
        </h1>
        <div className="absolute top-4 right-4 flex space-x-2">
          <button className="p-2 bg-white/20 text-white rounded-full backdrop-blur-sm hover:bg-white/40">
            <Bookmark size={20} />
          </button>
          <button className="p-2 bg-white/20 text-white rounded-full backdrop-blur-sm hover:bg-white/40">
            <Share2 size={20} />
          </button>
        </div>
      </div>

      <div className="p-4">
        {/* Quick Info Bar */}
        <div className="grid grid-cols-3 gap-4 text-center mb-6 bg-white p-3 rounded-lg shadow-sm">
          <div>
            <p className="text-sm text-gray-500">Duración</p>
            <p className="font-bold">{destination.duration.min}-{destination.duration.max} días</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Costo Aprox.</p>
            <p className="font-bold">${(destination.costs.min / 1000)}k</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Familia</p>
            <p className="font-bold">{destination.familyFriendly ? 'Sí' : 'No'}</p>
          </div>
        </div>

        {/* Description */}
        <div className="mb-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-2">Descripción</h2>
          <p className="text-gray-600 leading-relaxed">{destination.description}</p>
        </div>

        {/* Recommendations */}
        <div className="mb-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-2">Recomendaciones</h2>
          <p className="text-gray-600">{destination.recommendations}</p>
        </div>

        {/* How to get there */}
        <div className="mb-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-2">Cómo Llegar</h2>
          <p className="text-gray-600">{destination.howToGet}</p>
          <a
            href={`https://www.google.com/maps/search/?api=1&query=${destination.name}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center mt-2 text-blue-500 font-semibold hover:underline"
          >
            Abrir en Google Maps <ArrowRight size={16} className="ml-1" />
          </a>
        </div>

        {/* Action Buttons */}
        <div className="flex space-x-4 mb-6">
           <button className="flex-1 flex items-center justify-center bg-blue-500 text-white font-bold py-3 px-4 rounded-lg shadow hover:bg-blue-600 transition-colors">
            <Camera size={20} className="mr-2" />
            Vista 360 (Demo)
          </button>
        </div>

        {/* Reviews (Placeholder) */}
        <div>
          <h2 className="text-xl font-semibold text-gray-800 mb-2">Reseñas</h2>
          <div className="bg-white p-4 rounded-lg shadow-sm">
            <div className="flex items-center mb-2">
              {[...Array(5)].map((_, i) => <Star key={i} size={18} className="text-yellow-400" fill="currentColor" />)}
            </div>
            <p className="text-gray-600">"Una experiencia inolvidable. ¡Totalmente recomendado!"</p>
            <p className="text-sm text-gray-500 mt-2">- Viajero Anónimo</p>
            <button className="mt-4 w-full text-blue-500 font-semibold">Ver todas las reseñas</button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default DestinationDetailPage;
