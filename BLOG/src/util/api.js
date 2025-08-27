import axios from "axios";
import { requestConfig } from "../../app.config";

export const api = axios.create({
  //baseURL: "http://localhost:8001/api/post",
  baseURL: requestConfig.baseUrl + "/api/post",
  timeout: 8000,
  headers: { "Content-Type": "application/json" },
});
