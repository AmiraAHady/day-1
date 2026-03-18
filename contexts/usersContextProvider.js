import { createContext, useEffect, useReducer, useState } from "react";
import { userReducer } from "../reducers/userReducer";
import types from "../utils/types";

export const usersContext = createContext();
const UsersContextProvider = ({ children }) => {
  const [userList, dispatch] = useReducer(userReducer,[])
  




  useEffect(() => {
    fetch("https://dummyjson.com/users?limit=5")
      .then((res) => res.json())
      .then((data) => {
        // console.error(data.users)
        // setUserList(data.users);
        dispatch({type:types.getAllUsers,payload:data.users})
      });
  }, []);
  return (
    <usersContext.Provider value={{ userList, dispatch }}>
      {children}
    </usersContext.Provider>
  );
};

export default UsersContextProvider;
