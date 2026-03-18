import { useQuery } from "@tanstack/react-query";
import { useAxiosAuth } from "./useAxiosAuth";

export const useGetVersion = () => {
  const { isReady, api } = useAxiosAuth();

  return useQuery({
    queryKey: ["version"],
    queryFn: () => api.get("/version").then((r) => r.data),
    enabled: isReady,
  });
};
