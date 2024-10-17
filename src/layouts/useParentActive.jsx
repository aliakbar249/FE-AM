import { useLocation } from 'react-router-dom';

const useParentActive = () => {
  const location = useLocation();

  function checkChildActivation(parentPath) {
    if (parentPath === '/') return false;
    return location.pathname.startsWith(parentPath);
  }
  return { checkChildActivation };
};

export default useParentActive;
