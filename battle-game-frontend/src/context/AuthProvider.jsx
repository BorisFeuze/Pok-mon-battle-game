// import { useEffect, useState, ReactNode } from "react";
// import { AuthContext } from "../hooks/useAuth";

// const AuthProvider = ({ children }: { children: ReactNode }) => {
//   const [user, setUser] = (useState < string) | (null > null);
//   const [signedIn, setSignedIn] = useState(true);
//   const [checkSession, setCheckSession] = useState(true);

//   const handleSubmit = async ({ email, password }: LoginData) => {
//     await login({ email, password });
//     setSignedIn(true);
//     setCheckSession(true);
//   };

//   const handleSignOut = async () => {
//     await signOut();
//     setUser(null);
//     setSignedIn(false);
//   };
// };
// export default AuthProvider;
