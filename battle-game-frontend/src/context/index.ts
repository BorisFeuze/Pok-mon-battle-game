import { createContext, use } from "react";
import AuthProvider from "./AuthProvider";

const AuthorizContext = createContext<AuthorizContextType | undefined>(
  undefined
);

const useAuthor = () => {
  const context = use(AuthorizContext);
  if (!context)
    throw new Error("useAuth must be used within an AuthContextProvider");
  return context;
};

export { useAuthor, AuthProvider, AuthorizContext };
