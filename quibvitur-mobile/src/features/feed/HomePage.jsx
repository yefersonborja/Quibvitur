import { initialPosts } from '../../data/posts';
import PostCard from './components/PostCard';
import { destinations } from '../../data/destinations';

const Stories = () => (
  <div className="mb-6">
    <h2 className="text-sm font-bold text-gray-500 px-4 mb-2">Destinos Destacados</h2>
    <div className="flex space-x-4 overflow-x-auto px-4 pb-2">
      {destinations.slice(0, 4).map(dest => (
        <div key={dest.id} className="flex-shrink-0 text-center">
          <div className="w-16 h-16 rounded-full p-0.5 border-2 border-pink-500">
            <img
              src={dest.image}
              alt={dest.name}
              className="w-full h-full rounded-full object-cover"
            />
          </div>
          <p className="text-xs mt-1 w-16 truncate">{dest.name}</p>
        </div>
      ))}
    </div>
  </div>
);

const HomePage = () => {
  return (
    <div className="bg-gray-50">
      <Stories />
      <div>
        {initialPosts.map(post => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
    </div>
  );
};

export default HomePage;
