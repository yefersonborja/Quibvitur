import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import { MapPin } from 'lucide-react';

const DestinationCard = ({ destination }) => {
  return (
    <Link to={`/explore/${destination.id}`} className="block bg-white rounded-lg shadow-md overflow-hidden transform hover:-translate-y-1 transition-transform duration-200">
      <div className="relative">
        <img
          src={destination.image}
          alt={destination.name}
          className="w-full h-48 object-cover"
        />
        <div className="absolute top-2 left-2 bg-blue-500 text-white text-xs font-bold px-2 py-1 rounded-full capitalize">
          {destination.category}
        </div>
      </div>
      <div className="p-4">
        <h3 className="font-bold text-lg text-gray-800">{destination.name}</h3>
        <p className="text-sm text-gray-600 mt-1 truncate">{destination.description}</p>
        <div className="flex items-center text-gray-500 mt-2">
          <MapPin size={14} className="mr-1" />
          <span className="text-xs">{destination.risk === 'bajo' ? 'Bajo Riesgo' : 'Riesgo Moderado'}</span>
        </div>
      </div>
    </Link>
  );
};

DestinationCard.propTypes = {
  destination: PropTypes.shape({
    id: PropTypes.string.isRequired,
    image: PropTypes.string.isRequired,
    name: PropTypes.string.isRequired,
    category: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
    risk: PropTypes.string.isRequired,
  }).isRequired,
};

export default DestinationCard;
