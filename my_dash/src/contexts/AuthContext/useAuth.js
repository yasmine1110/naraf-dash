import { useContext } from "react";
import AuthContext from "./AuthContext";

// Hook personnalisé pour utiliser le contexte
export const useAuth = () => useContext(AuthContext);
