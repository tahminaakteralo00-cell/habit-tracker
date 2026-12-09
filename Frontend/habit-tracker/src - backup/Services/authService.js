
import api from "./api";

export const registerUser = async (userData) => {
  return api("/users/register", {
    method: "POST",
    body: JSON.stringify(userData),
  });
};

export const loginUser = async (userData) => {
  return api("/users/login", {
    method: "POST",
    body: JSON.stringify(userData),
  });
};

export const getMyProfile = async () => {
  return api("/users/profile", {
    method: "GET",
  });
};
