import axios from "axios";
import { createContext, useState } from "react";

const AuthContext = createContext();

const AuthContextProvider = ({ children }) => {
  const user = {
    name: "jhon deo",
    email: "jhon@gmail.com",
    role: "user",
  };

  const [currentUser, setCurrentUser] = useState(
    JSON.parse(localStorage.getItem("loginUser")) || null,
  );

  const login = async (value) => {
    try {
      const res = await axios.post(
        "https://fakestoreapi.com/auth/login",
        value,
      );
      const token = res.data.token;
      localStorage.setItem("token", token);

      setCurrentUser(user); //res.data.user

      localStorage.setItem("loginUser", JSON.stringify(user));

      return res;
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <AuthContext.Provider value={{ login, currentUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export { AuthContext, AuthContextProvider };
