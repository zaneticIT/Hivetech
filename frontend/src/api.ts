import axios from "axios";
import { Task } from "./types";

const apiClient = axios.create({
  baseURL: "http://localhost:8080",
  headers: {
    "Content-Type": "application/json",
  },
});

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const message =
      error.response?.data?.message ||
      error.message ||
      "An unexpected API error occurred.";
    console.error("API Error:", message);
    return Promise.reject(error);
  }
);

export const getTodos = async (limit: number) => {
  try {
    const response = await apiClient.get("/todos?_limit=" + limit);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const createTodo = async (body: Task) => {
  try {
    const response = await apiClient.post("/todos", body);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const updateTodo = async (id: number, body: any) => {
  try {
    const response = await apiClient.put("/todos/" + id, body);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const removeTodo = async (id: number) => {
  try {
    const response = await apiClient.delete("/todos/" + id);
    return response.data;
  } catch (error) {
    throw error;
  }
};