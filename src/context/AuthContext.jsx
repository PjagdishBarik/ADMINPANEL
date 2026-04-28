import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {

  const [user, setUser] = useState(null);

  // Load user from localStorage
  useEffect(() => {
    const storedUser = localStorage.getItem("adminUser");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  // Login
  const login = (email, password) => {
    const storedUser = JSON.parse(localStorage.getItem("registeredUser"));

    if (!storedUser) {
      alert("No user found. Please signup first.");
      return false;
    }

    if (storedUser.email === email && storedUser.password === password) {
      setUser(storedUser);
      localStorage.setItem("adminUser", JSON.stringify(storedUser));
      return true;
    } else {
      alert("Invalid credentials");
      return false;
    }
  };

  // Signup
  const signup = (email, password) => {
    const newUser = { email, password };

    localStorage.setItem("registeredUser", JSON.stringify(newUser));
    alert("Signup successful! Now login.");
  };

  // Logout
  const logout = () => {
    setUser(null);
    localStorage.removeItem("adminUser");
  };

  // ✅ REQUEST RESET
  const requestPasswordReset = (email) => {
    const storedUser = JSON.parse(localStorage.getItem("registeredUser"));

    if (!storedUser || storedUser.email !== email) {
      alert("User not found");
      return null;
    }

    const token = Math.random().toString(36).substring(2, 10);

    localStorage.setItem("resetToken", token);
    localStorage.setItem("resetEmail", email);

    return token;
  };

  // ✅ RESET PASSWORD
  const resetPassword = (token, newPassword) => {
    const savedToken = localStorage.getItem("resetToken");
    const email = localStorage.getItem("resetEmail");

    if (token !== savedToken) {
      alert("Invalid or expired token");
      return false;
    }

    const user = JSON.parse(localStorage.getItem("registeredUser"));

    if (user && user.email === email) {
      user.password = newPassword;
      localStorage.setItem("registeredUser", JSON.stringify(user));

      localStorage.removeItem("resetToken");
      localStorage.removeItem("resetEmail");

      alert("Password updated successfully");
      return true;
    }

    return false;
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        signup,
        logout,
        requestPasswordReset,
        resetPassword
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);