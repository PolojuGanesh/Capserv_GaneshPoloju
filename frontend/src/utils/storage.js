import { usersData } from "../data/users";

export const initUsers = () => {
  if (!localStorage.getItem("users")) {
    localStorage.setItem("users", JSON.stringify(usersData));
  }
};

export const getUsers = () => JSON.parse(localStorage.getItem("users")) || [];
