import React, {createContext, useContext, useState} from "react";

const AuthContext = createContext(null);

export function AuthProvider({children}){
    const [token, setToken] = useState(
        () => localStorage.getItem("access_token")
    );

    const login = (accessToken) => {
         localStorage.setItem("access_token", accessToken);
         setToken(accessToken);
    };

    const logout = () => {
        localStorage.removeItem("access_token");
        setToken(false);
    };

    return (
        <AuthContext.Provider
        value={{
            token,
            isAuthenticated: Boolean(token),
            login,
            logout,
        }}
        >
        {children}
        </AuthContext.Provider>
    );
}

export function useAuth(){
    return useContext(AuthContext);
}