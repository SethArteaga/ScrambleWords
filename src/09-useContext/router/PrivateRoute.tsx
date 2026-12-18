import { use } from "react";
import type { JSX } from "react/jsx-runtime";
import { UserContext } from "../context/user-context";
import { Navigate } from "react-router";

interface Props {
    element: JSX.Element,
}
export const PrivateRoute = ({element}: Props) => {
    const { authStatus } = use(UserContext);

    if(authStatus === 'authenticated'){
      return element;
    }
  return <Navigate to="/login" replace />;
}


