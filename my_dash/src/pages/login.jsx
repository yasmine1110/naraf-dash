import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext"; // ✅ import correct
import { LogIn, Eye, EyeOff, Building, Shield, UserCheck, Home } from "lucide-react";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const result = await login(email, password);
      if (result.success) {
        navigate(`/${result.user.role}/dashboard`);
      } else {
        setError(result.message || "Échec de la connexion");
      }
    } catch {
      setError("Une erreur est survenue lors de la connexion");
    } finally {
      setLoading(false);
    }
  };

  const handleQuickLogin = (role) => {
    const credentials = {
      admin: { email: "admin@example.com", password: "password123" },
      manager: { email: "manager@example.com", password: "password123" },
      agent: { email: "agent@example.com", password: "password123" },
      owner: { email: "owner@example.com", password: "password123" },
      visitor: { email: "visitor@example.com", password: "password123" },
      investor: { email: "investor@example.com", password: "password123" },
      partner: { email: "partner@example.com", password: "password123" },
    };
    if (credentials[role]) {
      setEmail(credentials[role].email);
      setPassword(credentials[role].password);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-slate-50 dark:bg-slate-900">
      <div className="max-w-md w-full bg-white dark:bg-slate-800 p-8 rounded-xl shadow-lg">
        <h2 className="text-2xl font-bold mb-6 text-center text-slate-900 dark:text-white">
          Connexion
        </h2>
        {error && <p className="text-red-600 mb-4">{error}</p>}
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full px-4 py-2 rounded border dark:bg-slate-700 dark:border-slate-600"
          />
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Mot de passe"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full px-4 py-2 rounded border dark:bg-slate-700 dark:border-slate-600"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500"
            >
              {showPassword ? <EyeOff /> : <Eye />}
            </button>
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full py-2 bg-primary text-white rounded disabled:opacity-50"
          >
            {loading ? "Connexion..." : "Se connecter"}
          </button>
        </form>

        <div className="mt-4 grid grid-cols-2 gap-2">
          {["admin", "manager", "agent", "owner", "visitor", "investor", "partner"].map((role) => (
            <button
              key={role}
              onClick={() => handleQuickLogin(role)}
              className="px-2 py-1 bg-slate-200 dark:bg-slate-700 rounded"
            >
              {role}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Login;
