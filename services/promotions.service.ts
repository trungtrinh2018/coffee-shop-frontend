import { apiClient } from "@/lib/axios";
import { ApiResponse } from "@/types/api";

export interface PromotionEntity {
  PromotionID: string;
  PromotionName: string | null;
  PromotionType: string | null;
  DiscountValue: number | null;
  StartDate: string | null;
  EndDate: string | null;
  Status: string | null;
}

export const PromotionsService = {
  getActive: async () => {
    const response =
      await apiClient.get<ApiResponse<PromotionEntity[]>>("/promotions/active");
    return response.data;
  },
};
