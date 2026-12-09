
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

import {
  registerUser,
  loginUser,
  getMyProfile,
} from "../Services/authService";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const saveAuth = (result) => {
    const data = result.data;
    const token = data?.token;
    const userData = data?.user;

    if (!token || !userData) {
      throw new Error("Server থেকে সঠিক Login Data পাওয়া যায়নি।");
    }

    localStorage.setItem("habit-tracker-token", token);
    setUser(userData);

    return userData;
  };

  const register = async (userData) => {
    const result = await registerUser(userData);
    return saveAuth(result);
  };

  const login = async (userData) => {
    const result = await loginUser(userData);
    return saveAuth(result);
  };

  const logout = () => {
    localStorage.removeItem("habit-tracker-token");
    setUser(null);
  };

  const refreshProfile = useCallback(async () => {
    const token = localStorage.getItem("habit-tracker-token");

    if (!token) {
      setUser(null);
      return;
    }

    const result = await getMyProfile();
    setUser(result.data);
  }, []);

  useEffect(() => {
    const initializeAuth = async () => {
      try {
        await refreshProfile();
      } catch {
        localStorage.removeItem("habit-tracker-token");
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    initializeAuth();
  }, [refreshProfile]);

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        isAuthenticated: Boolean(user),
        register,
        login,
        logout,
        refreshProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
};
