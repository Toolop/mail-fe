import axios from "axios";
import { ecertificateUrl, endpoint, orderERPUrl } from "../constant";
import { ErrorHandlingUtils } from "../../data/utils/error_handling_utils";
// import { ErrorHandlingUtils } from "../../data/utils/error_handling_utils";

export const ApiService = axios.create({
  baseURL: endpoint,
  headers: {
    "Content-Type": "application/json",
    Authorization: `Bearer ${localStorage.getItem("token")}`,
  },
});

export const ApiOrderERPService = axios.create({
  baseURL: orderERPUrl,
  headers: {
    "Content-Type": "application/json",
  },
});

export const ApiEcertificateService = axios.create({
  baseURL: ecertificateUrl,
  // baseURL: "/sci",
  headers: {
    "Content-Type": "application/json",
  },
});

ApiEcertificateService.defaults.timeout = 50000;
ApiService.defaults.timeout = 50000;
ApiOrderERPService.defaults.timeout = 50000;

ApiService.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        const response = await axios.post(
          `${endpoint}/refresh`,
          {},
          { withCredentials: true }
        );

        const { accessToken } = response.data;
        localStorage.setItem("token", accessToken); // Optional, see notes above

        originalRequest.headers.Authorization = `Bearer ${accessToken}`;
        return axios(originalRequest);
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
      } catch (err: any) {
        console.error("Failed to refresh token:", err);

        if (err?.response?.data) {
          if (err.code === "ECONNABORTED") {
            ErrorHandlingUtils({
              status: "Pengmabilan gagal",
              message: "Request timed out. Please try again later.",
            });
          } else {
            ErrorHandlingUtils(err.response.data);
          }
        }

        localStorage.removeItem("token");
        window.location.href = "/login"; // Consider decoupling this
      }
    }

    return Promise.reject(error);
  }
);
