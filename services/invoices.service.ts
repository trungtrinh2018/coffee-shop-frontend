import { apiClient } from "@/lib/axios";
import { ApiResponse } from "@/types/api";
import { CreateInvoicePayload, CreatedInvoiceData } from "@/types/invoice";

export const InvoicesService = {
  create: async (payload: CreateInvoicePayload) => {
    const response = await apiClient.post<ApiResponse<CreatedInvoiceData>>(
      "/invoices",
      payload,
    );
    return response.data;
  },

  findAll: async (params?: Record<string, string | number>) => {
    const response = await apiClient.get<ApiResponse<any>>("/invoices", {
      params,
    });
    return response.data;
  },

  findOne: async (invoiceId: string) => {
    const response = await apiClient.get<ApiResponse<any>>(
      `/invoices/${invoiceId}`,
    );
    return response.data;
  },

  updateStatus: async (
    invoiceId: string,
    status: "Pending" | "Paid" | "Cancelled",
  ) => {
    const response = await apiClient.patch<ApiResponse<any>>(
      `/invoices/${invoiceId}/status`,
      { status },
    );
    return response.data;
  },
};
