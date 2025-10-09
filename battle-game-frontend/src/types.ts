declare global {
  type User = {
    _id: string;
    createdAt: string;
    __v: string;
    email: string;
    role: string[];
  };
  type AuthContexType = {
    signedIn: boolean;
    user: User | null;
    handleSignIn: () => void;
    handleSignOut: () => void;
  };
}
