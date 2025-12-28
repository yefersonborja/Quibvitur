import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, Image as ImageIcon, Tag, Type, Send } from 'lucide-react';

// This would typically come from a global store (like Zustand)
// For now, we'll just add to a mock array and redirect.
import { initialPosts } from '../../data/posts';

const CapturePage = () => {
  const [location, setLocation] = useState('');
  const [caption, setCaption] = useState('');
  const [category, setCategory] = useState('paisaje');
  const [photos, setPhotos] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  const handleGetLocation = () => {
    // In a real app, you'd use navigator.geolocation
    setLocation('Ubicación Simulada, Chocó');
  };

  const handlePhotoUpload = (e) => {
    // This is a simulation. In a real app, you'd handle file objects.
    if (e.target.files.length > 0) {
        const newPhotos = Array.from(e.target.files).map(file => ({
            name: file.name,
            url: URL.createObjectURL(file) // Create a temporary URL to display the image
        }));
        setPhotos(prev => [...prev, ...newPhotos].slice(0, 5)); // Limit to 5 photos
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!location || !caption) {
      alert('Por favor, completa la ubicación y la descripción.');
      return;
    }
    setIsSubmitting(true);

    // Simulate API call and state update
    setTimeout(() => {
      const newPost = {
        id: `post${Date.now()}`,
        author: { id: 'user1', name: 'Usuario Actual', avatar: 'https://i.pravatar.cc/150?u=user1' },
        location,
        image: photos.length > 0 ? photos[0].url : 'https://via.placeholder.com/400x300.png?text=Sin+Imagen',
        caption,
        category,
        likes: 0,
        comments: [],
        createdAt: new Date().toISOString(),
      };

      // In a real app, you would dispatch an action to your global store
      initialPosts.unshift(newPost);

      setIsSubmitting(false);
      navigate('/home'); // Redirect to feed to see the new post
    }, 1000);
  };

  return (
    <div className="p-4 bg-white h-full">
      <form onSubmit={handleSubmit}>
        <h2 className="text-xl font-bold mb-6">Crear Nueva Publicación</h2>

        {/* Location */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">Ubicación</label>
          <div className="flex items-center">
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="Ej: Cascada La Gloria"
              className="flex-grow w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
              required
            />
            <button type="button" onClick={handleGetLocation} className="ml-2 p-2 bg-blue-100 text-blue-600 rounded-full hover:bg-blue-200">
              <MapPin size={20} />
            </button>
          </div>
        </div>

        {/* Caption */}
        <div className="mb-4">
          <label htmlFor="caption" className="block text-sm font-medium text-gray-700 mb-1">Descripción</label>
          <textarea
            id="caption"
            rows="4"
            value={caption}
            onChange={(e) => setCaption(e.target.value)}
            placeholder="Describe este lugar, comparte tus consejos..."
            className="w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
            required
          ></textarea>
        </div>

        {/* Category */}
        <div className="mb-6">
          <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-1">Categoría</label>
          <select
            id="category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="paisaje">Paisaje</option>
            <option value="gastronomía">Gastronomía</option>
            <option value="aventura">Aventura</option>
            <option value="cultura">Cultura</option>
          </select>
        </div>

        {/* Photo Upload */}
        <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">Fotos (hasta 5)</label>
            <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-md">
                <div className="space-y-1 text-center">
                    <ImageIcon className="mx-auto h-12 w-12 text-gray-400" />
                    <div className="flex text-sm text-gray-600">
                        <label htmlFor="file-upload" className="relative cursor-pointer bg-white rounded-md font-medium text-blue-600 hover:text-blue-500 focus-within:outline-none">
                            <span>Sube tus archivos</span>
                            <input id="file-upload" name="file-upload" type="file" className="sr-only" multiple accept="image/*" onChange={handlePhotoUpload} />
                        </label>
                        <p className="pl-1">o arrástralos aquí</p>
                    </div>
                    <p className="text-xs text-gray-500">PNG, JPG, GIF hasta 10MB</p>
                </div>
            </div>
             {photos.length > 0 && (
                <div className="mt-4 grid grid-cols-3 gap-2">
                    {photos.map((photo, index) => (
                        <div key={index} className="relative">
                            <img src={photo.url} alt={photo.name} className="w-full h-24 object-cover rounded-md" />
                        </div>
                    ))}
                </div>
            )}
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full flex items-center justify-center bg-blue-600 text-white font-bold py-3 px-4 rounded-lg shadow-lg hover:bg-blue-700 transition-colors disabled:bg-gray-400"
        >
          <Send size={20} className="mr-2" />
          {isSubmitting ? 'Publicando...' : 'Publicar'}
        </button>
      </form>
    </div>
  );
};

export default CapturePage;
