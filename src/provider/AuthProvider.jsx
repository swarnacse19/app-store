import { createUserWithEmailAndPassword, getAuth, onAuthStateChanged } from 'firebase/auth';
import React, { createContext, useEffect, useState } from 'react';
import app from '../firebase/firebase.config';

export const AuthContext = createContext();
const auth = getAuth(app);
function AuthProvider({children}) {
    const [user, setUser] = useState(null);
    console.log(user);
    const createUser = (email, password) => {
        return createUserWithEmailAndPassword(auth, email, password);
    }
    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
          setUser(currentUser);
          //setLoading(false);
        });
        return () => {
          unsubscribe();
        };
      }, []);
    const authData = {
        user,
        setUser,
        createUser,
    };
  return <AuthContext value={authData}>
    {children}
  </AuthContext>
}

export default AuthProvider;