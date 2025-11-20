import React, { createContext, useContext, useEffect, useReducer } from "react";
import * as api from "../api/local";
import toast from "react-hot-toast";

const AuthContext = createContext();
const initial = api.getAppState();

function reducer(state, action) {
  let s;
  switch (action.type) {
    case "SYNC": return { ...state, ...api.getAppState() };
    case "SET_THEME":
      api.setTheme(action.payload);
      return { ...state, theme: action.payload };
    // keep other cases as before (LOGIN, LOGOUT, REGISTER, CRUD...) — assumed present
    default: return state;
  }
}

export function AuthProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initial);

  useEffect(() => {
    const onStorage = () => dispatch({ type: "SYNC" });
    window.addEventListener("storage", onStorage);
    // initialize theme
    const theme = api.getTheme();
    if (theme === "dark") document.documentElement.classList.add("dark");
    else document.documentElement.classList.remove("dark");
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const setTheme = (t) => {
    if (t === "dark") document.documentElement.classList.add("dark");
    else document.documentElement.classList.remove("dark");
    dispatch({ type: "SET_THEME", payload: t });
  };

  // other actions (login/logout/register/update/create etc.) assumed present in context
  return (
    <AuthContext.Provider value={{ ...state, setTheme }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
