import { apiService } from "./service";

export const getAnalytics = async (clinicId: string, token: string) => {
  const response = await apiService.get(
    `/analytics/orders-frequency/${clinicId}`,
    token
  );
  return response.data;
};
