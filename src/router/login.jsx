import Login from '../pages/login';
import { login as loginPathObj } from 'layouts/navigation';

export const login = {
  path: loginPathObj.path,
  element: <Login />,
};
