import React, { createContext, useState } from 'react';

export const AuthContext = createContext();

function AuthProvider({children}) {
    const [user, setUser] = useState({
        name: "sharna",
        email: "sharna@gmail.com",
    });
    const authData = {
        user,
        setUser,
    };
  return <AuthContext value={authData}>
    {children}
  </AuthContext>
}

export default AuthProvider;