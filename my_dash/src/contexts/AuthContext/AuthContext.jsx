import React, { createContext, useState, useEffect } from "react";

// Création du contexte
const AuthContext = createContext();

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Récupération de l'utilisateur depuis le localStorage au chargement
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  // Fonction de connexion
  const login = async (email, password) => {
    // Exemple simplifié pour le dev
    const users = {
      admin: { email: "admin@example.com", role: "admin" },
      manager: { email: "manager@example.com", role: "manager" },
      agent: { email: "agent@example.com", role: "agent" },
      owner: { email: "owner@example.com", role: "owner" },
      visitor: { email: "visitor@example.com", role: "visitor" },
      investor: { email: "investor@example.com", role: "investor" },
      partner: { email: "partner@example.com", role: "partner" },
    };

    const userFound = Object.values(users).find(u => u.email === email);

    if (userFound && password === "password123") {
      setUser(userFound);
      localStorage.setItem("user", JSON.stringify(userFound));
      return { success: true, user: userFound };
    } else {
      return { success: false, message: "Email ou mot de passe incorrect" };
    }
  };

  // Fonction de déconnexion
  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;
export { AuthProvider };
