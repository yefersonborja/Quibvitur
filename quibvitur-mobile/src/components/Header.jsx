import { useNavigate } from 'react-router-dom';
import { ChevronLeft } from 'lucide-react';
import PropTypes from 'prop-types';

const Header = ({ title, onBack, actions }) => {
  const navigate = useNavigate();

  const handleBack = () => {
    if (onBack) {
      onBack();
    } else {
      navigate(-1);
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 h-16 bg-white shadow-md flex items-center justify-between px-4 z-40">
      <div className="w-1/4">
        {onBack !== null && (
          <button onClick={handleBack} className="p-2 text-gray-600 hover:text-blue-500">
            <ChevronLeft size={28} />
          </button>
        )}
      </div>
      <h1 className="w-1/2 text-lg font-bold text-center text-gray-800 truncate">
        {title}
      </h1>
      <div className="w-1/4 flex justify-end items-center">
        {actions}
      </div>
    </header>
  );
};

Header.propTypes = {
  title: PropTypes.string.isRequired,
  onBack: PropTypes.oneOfType([PropTypes.func, PropTypes.object]), // Can be null to hide
  actions: PropTypes.node,
};

Header.defaultProps = {
  onBack: undefined,
  actions: null,
};

export default Header;
