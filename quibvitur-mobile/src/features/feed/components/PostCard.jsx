import PropTypes from 'prop-types';
import { Heart, MessageCircle, Send, Bookmark } from 'lucide-react';
import { useState } from 'react';

const PostCard = ({ post }) => {
  const [isLiked, setIsLiked] = useState(false);
  const [likes, setLikes] = useState(post.likes);

  const handleLike = () => {
    setIsLiked(!isLiked);
    setLikes(isLiked ? likes - 1 : likes + 1);
  };

  return (
    <div className="bg-white rounded-lg shadow-md mb-6">
      {/* Post Header */}
      <div className="flex items-center p-3">
        <img src={post.author.avatar} alt={post.author.name} className="w-9 h-9 rounded-full mr-3" />
        <div>
          <p className="font-bold text-sm text-gray-800">{post.author.name}</p>
          <p className="text-xs text-gray-500">{post.location}</p>
        </div>
      </div>

      {/* Post Image */}
      <img src={post.image} alt={post.caption} className="w-full h-auto object-cover" />

      {/* Post Actions */}
      <div className="flex justify-between items-center p-3">
        <div className="flex space-x-4">
          <button onClick={handleLike} className="transform transition-transform duration-200 hover:scale-110">
            <Heart size={26} className={isLiked ? 'text-red-500 fill-current' : 'text-gray-700'} />
          </button>
          <button className="transform transition-transform duration-200 hover:scale-110">
            <MessageCircle size={26} className="text-gray-700" />
          </button>
          <button className="transform transition-transform duration-200 hover:scale-110">
            <Send size={26} className="text-gray-700" />
          </button>
        </div>
        <button className="transform transition-transform duration-200 hover:scale-110">
          <Bookmark size={26} className="text-gray-700" />
        </button>
      </div>

      {/* Post Info */}
      <div className="px-4 pb-4">
        <p className="font-bold text-sm">{likes.toLocaleString()} Me gusta</p>
        <p className="text-sm mt-1">
          <span className="font-bold mr-1">{post.author.name}</span>
          {post.caption}
        </p>
        {post.comments.length > 0 && (
          <button className="text-sm text-gray-500 mt-2">
            Ver los {post.comments.length} comentarios
          </button>
        )}
         <p className="text-xs text-gray-400 mt-2 uppercase">
            {new Date(post.createdAt).toLocaleDateString('es-ES', { month: 'long', day: 'numeric' })}
        </p>
      </div>
    </div>
  );
};

PostCard.propTypes = {
  post: PropTypes.shape({
    id: PropTypes.string.isRequired,
    author: PropTypes.shape({
      name: PropTypes.string.isRequired,
      avatar: PropTypes.string.isRequired,
    }).isRequired,
    location: PropTypes.string.isRequired,
    image: PropTypes.string.isRequired,
    caption: PropTypes.string.isRequired,
    likes: PropTypes.number.isRequired,
    comments: PropTypes.array.isRequired,
    createdAt: PropTypes.string.isRequired,
  }).isRequired,
};

export default PostCard;
