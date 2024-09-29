import { useNavigate } from 'react-router-dom';

const useBack = (cb) => {
  const navigate = useNavigate();

  function handleBack() {
    if (typeof cb === 'function') {
      cb();
    }
    navigate(-1);
  }

  return handleBack;
};

export default useBack;
