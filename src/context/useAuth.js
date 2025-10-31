import { useContext } from 'react';
import { AuthContext } from './AuthContextInternal';

// small wrapper hook to access AuthContext
export const useAuth = () => useContext(AuthContext);

export default useAuth;
