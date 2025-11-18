import axiosConfig from "./axiosConfig";
const BASE_URL = "http://localhost:3000";

export const createDestination = async (reqBody) => {
  return await axiosConfig("post", `${BASE_URL}/destinations`, reqBody);
};

export const getDestinations = async () => {
  return await axiosConfig("get", `${BASE_URL}/destinations`, "");
};

export const deleteDestination = async (id) => {
  return await axiosConfig("delete", `${BASE_URL}/destinations/${id}`, {});
};

export const editDestination = async (id, reqBody) => {
  return await axiosConfig("put", `${BASE_URL}/destinations/${id}`, reqBody);
};