export interface CreateInvoiceItemPayload {
  menuItemId: string;
  quantity: number;
}

export interface CreateInvoicePayload {
  items: CreateInvoiceItemPayload[];
  promotionId?: string;
}

export interface CreatedInvoiceData {
  invoiceId: string;
  grossTotal: number;
  discount: number;
  totalAmount: number;
  status: "Pending" | "Paid" | "Cancelled";
  items: Array<{
    MenuItemID: string;
    Quantity: number;
    PresentPrice: number;
    SubTotal: number;
  }>;
  promotion: {
    promotionId: string;
    promotionName: string | null;
  } | null;
}
