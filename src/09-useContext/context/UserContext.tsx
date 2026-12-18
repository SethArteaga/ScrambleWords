import { useState, type PropsWithChildren } from "react"
import { users, type User } from "../data/user-mock.data";
import { UserContext } from "./user-context";

type AuthStatus = "authenticated" | "not-authenticated";

interface AuthState {
  authStatus: AuthStatus;
  user: User | null;
}

 const UserContextProvider = ({children}: PropsWithChildren) => {
  const [auth, setAuth] = useState<AuthState>(() => {
    const userId = localStorage.getItem("userId");
    const user = userId ? users.find((candidate) => candidate.id === +userId) ?? null : null;

    return {
      authStatus: user ? "authenticated" : "not-authenticated",
      user,
    };
  });

  const handleLogin = (userId: number) => {
    const user = users.find(user => user.id === userId)
    if(!user ){
      console.log(`User not found ${userId}`);
      setAuth({ user: null, authStatus: "not-authenticated" });
      return false;
    }

    setAuth({ user, authStatus: "authenticated" });
    localStorage.setItem('userId', userId.toString())

    return true;
  }

  const handleLogout = () => {
    console.log('logout');
    setAuth({ user: null, authStatus: "not-authenticated" });
    localStorage.removeItem('userId');
  }

  return <UserContext value={{
    authStatus: auth.authStatus,
    isAuthenticated: auth.authStatus === 'authenticated',
    user: auth.user,
    login: handleLogin,
    logout: handleLogout
    
  }}>{children}</UserContext>
  
}

export default UserContextProvider