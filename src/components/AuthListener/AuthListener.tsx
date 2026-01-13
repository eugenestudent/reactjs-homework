import { useEffect, ReactNode } from 'react';
import { useDispatch } from 'react-redux';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '../../config/firebase';
import { setUser } from '../../store/authSlice';

interface AuthListenerProps {
  children: ReactNode;
}

function AuthListener({ children }: AuthListenerProps) {
  const dispatch = useDispatch();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        dispatch(setUser({
          uid: user.uid,
          email: user.email,
        }));
      } else {
        dispatch(setUser(null));
      }
    });

    return unsubscribe;
  }, [dispatch]);

  return <>{children}</>;
}

export default AuthListener;

