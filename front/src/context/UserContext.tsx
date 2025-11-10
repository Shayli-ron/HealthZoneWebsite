import { createContext, useState, useContext } from "react";
import type { ReactNode } from "react";
import type { User } from "../types/User";


//cresteContex - creating a new contex-object
// useContex - allow to accees the contex from inside a component

// eslint-disable-next-line react-refresh/only-export-components
export const UserContext = createContext<{
  user: User | null;//null if there is no user assign
  setUser: (user: User | null) => void;
}>({
  user: null,
  setUser: () => {},//function that will change the user, the defualt is an empty function
});



// useProvider - wrapping all application (or part from it) and provide the user
export function UserProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  return (
    <UserContext.Provider value={{ user, setUser }}>
      {/*  children - the components that is inside UserContext.Provider */}
      {/*  every child under userProvider can approach the current user through Contex*/}
      {children} 
    </UserContext.Provider>
  );
}



// Custom hook - make the access to user through contex much easy
// instead useContext(UserContext) --> const { user, setUser } = useUser();

// eslint-disable-next-line react-refresh/only-export-components
export function useUser() {
  return useContext(UserContext);
}
