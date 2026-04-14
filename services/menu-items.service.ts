import { apiClient } from "@/lib/axios";
import { ApiResponse } from "@/types/api";

export interface MenuItemEntity {
  MenuItemID: string;
  ItemName: string;
  CurrentPrice: number | null;
  Category: string | null;
}

export const MenuItemsService = {
  getAll: async (category?: string) => {
    const response = await apiClient.get<ApiResponse<MenuItemEntity[]>>(
      "/menu-items",
      {
        params: category ? { category } : undefined,
      },
    );
    return response.data;
  },
};
