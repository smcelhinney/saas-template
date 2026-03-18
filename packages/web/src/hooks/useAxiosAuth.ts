import { useAuth0 } from "@auth0/auth0-react";
import { useEffect, useState } from "react";
import { api, axiosInstance } from "@/lib/apiClient";

export const useAxiosAuth = () => {
  const { logout, getAccessTokenSilently } = useAuth0();
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const updateAxiosAuth = async () => {
      try {
        const accessToken = await getAccessTokenSilently();
        if (accessToken) {
          axiosInstance.defaults.headers.common["Authorization"] =
            `Bearer ${accessToken}`;
        } else {
          delete axiosInstance.defaults.headers.common["Authorization"];
        }
      } catch (error) {
        // Handle token retrieval errors gracefully (e.g., after logout)
        delete axiosInstance.defaults.headers.common["Authorization"];
      }
      setIsReady(true);
    };

    // Add response interceptor
    const interceptor = axiosInstance.interceptors.response.use(
      (response) => response,
      (error) => {
        if (
          error.response?.status === 401 &&
          error.response?.data?.message === "Token expired"
        ) {
          logout({ logoutParams: { returnTo: window.location.origin } });
        }
        return Promise.reject(error);
      }
    );

    updateAxiosAuth();

    // Cleanup interceptor on unmount
    return () => {
      axiosInstance.interceptors.response.eject(interceptor);
    };
  }, [getAccessTokenSilently, logout]);

  return { api, isReady };
};
