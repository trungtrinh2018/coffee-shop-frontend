"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { InvoicesService } from "@/services/invoices.service";
import { MenuItemsService } from "@/services/menu-items.service";
import {
  PromotionEntity,
  PromotionsService,
} from "@/services/promotions.service";

interface MenuItem {
  id: string;
  name: string;
  price: number;
  category: string;
}

interface OrderItem extends MenuItem {
  quantity: number;
}

const TABLES = Array.from({ length: 12 }, (_, i) => ({
  id: `${i + 1}`,
  name: `Bàn ${i + 1}`,
  status: i < 3 ? "occupied" : "available",
}));

function formatCurrency(value: number) {
  return value.toLocaleString("vi-VN");
}

function parseApiError(error: unknown): string {
  if (typeof error === "object" && error !== null && "response" in error) {
    const response = (
      error as {
        response?: {
          data?: {
            message?: unknown;
            error?: unknown;
          };
        };
      }
    ).response;

    const message = response?.data?.message;
    if (Array.isArray(message)) {
      return message.join(", ");
    }
    if (typeof message === "string") {
      return message;
    }
    if (typeof response?.data?.error === "string") {
      return response.data.error;
    }
  }

  if (error instanceof Error) {
    return error.message;
  }

  return "Đã có lỗi xảy ra";
}

export function SalesPage() {
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [promotions, setPromotions] = useState<PromotionEntity[]>([]);
  const [selectedTable, setSelectedTable] = useState<string | null>(null);
  const [orderItems, setOrderItems] = useState<OrderItem[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [promotionId, setPromotionId] = useState("");
  const [isLoadingData, setIsLoadingData] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isCancelling, setIsCancelling] = useState(false);
  const [lastInvoiceId, setLastInvoiceId] = useState<string | null>(null);
  const [paymentMessage, setPaymentMessage] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    const loadSalesData = async () => {
      try {
        setIsLoadingData(true);

        const [menuResponse, promotionsResponse] = await Promise.all([
          MenuItemsService.getAll(),
          PromotionsService.getActive(),
        ]);

        if (!isMounted) {
          return;
        }

        const mappedMenu = (menuResponse.data || []).map((item) => ({
          id: item.MenuItemID,
          name: item.ItemName,
          price: Number(item.CurrentPrice || 0),
          category: item.Category || "Khác",
        }));

        setMenuItems(mappedMenu);
        setPromotions(promotionsResponse.data || []);
      } catch (error) {
        if (!isMounted) {
          return;
        }
        setPaymentMessage(
          `Không tải được dữ liệu bán hàng: ${parseApiError(error)}`,
        );
      } finally {
        if (isMounted) {
          setIsLoadingData(false);
        }
      }
    };

    loadSalesData();

    return () => {
      isMounted = false;
    };
  }, []);

  const filteredMenu = menuItems.filter(
    (item) =>
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.category.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  const addToOrder = (item: MenuItem) => {
    setOrderItems((prev) => {
      const existing = prev.find((i) => i.id === item.id);
      if (existing) {
        return prev.map((i) =>
          i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i,
        );
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  const removeFromOrder = (itemId: string) => {
    setOrderItems((prev) => {
      const existing = prev.find((i) => i.id === itemId);
      if (existing && existing.quantity > 1) {
        return prev.map((i) =>
          i.id === itemId ? { ...i, quantity: i.quantity - 1 } : i,
        );
      }
      return prev.filter((i) => i.id !== itemId);
    });
  };

  const totalAmount = orderItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  const handlePayment = async () => {
    if (orderItems.length === 0) {
      setPaymentMessage("Vui lòng chọn món trước khi thanh toán");
      return;
    }

    try {
      setIsSubmitting(true);
      setPaymentMessage(null);

      const payload = {
        items: orderItems.map((item) => ({
          menuItemId: item.id,
          quantity: item.quantity,
        })),
        promotionId: promotionId || undefined,
      };

      const response = await InvoicesService.create(payload);
      const createdInvoice = response.data;

      if (!createdInvoice) {
        setPaymentMessage("Không thể tạo hóa đơn, vui lòng thử lại");
        return;
      }

      setPaymentMessage(
        `Thanh toán thành công. Mã hóa đơn: ${createdInvoice.invoiceId}. Tổng tiền: ${formatCurrency(Number(createdInvoice.totalAmount))}đ`,
      );
      setLastInvoiceId(createdInvoice.invoiceId);
      setOrderItems([]);
      setSelectedTable(null);
      setPromotionId("");
    } catch (error) {
      setPaymentMessage(parseApiError(error));
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCancelLastInvoice = async () => {
    if (!lastInvoiceId) {
      return;
    }

    try {
      setIsCancelling(true);
      setPaymentMessage(null);

      await InvoicesService.updateStatus(lastInvoiceId, "Cancelled");
      setPaymentMessage(`Đã hủy hóa đơn ${lastInvoiceId} thành công`);
      setLastInvoiceId(null);
    } catch (error) {
      setPaymentMessage(parseApiError(error));
    } finally {
      setIsCancelling(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 h-full">
      <Card className="lg:col-span-1">
        <CardHeader className="pb-2">
          <CardTitle className="text-lg">Danh sách bàn</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-3 gap-2">
            {TABLES.map((table) => (
              <button
                key={table.id}
                onClick={() => setSelectedTable(table.id)}
                className={`p-3 rounded border text-sm font-medium transition-colors ${
                  selectedTable === table.id
                    ? "bg-primary text-primary-foreground border-primary"
                    : table.status === "occupied"
                      ? "bg-red-100 text-red-700 border-red-300"
                      : "bg-green-100 text-green-700 border-green-300 hover:bg-green-200"
                }`}
              >
                {table.name}
              </button>
            ))}
          </div>
          <div className="mt-4 flex gap-4 text-xs">
            <span className="flex items-center gap-1">
              <div className="w-3 h-3 bg-green-100 border border-green-300 rounded" />
              Trống
            </span>
            <span className="flex items-center gap-1">
              <div className="w-3 h-3 bg-red-100 border border-red-300 rounded" />
              Có khách
            </span>
          </div>
        </CardContent>
      </Card>

      <Card className="lg:col-span-1">
        <CardHeader className="pb-2">
          <CardTitle className="text-lg">Thực đơn</CardTitle>
          <Input
            placeholder="Tìm kiếm món..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="mt-2"
          />
        </CardHeader>
        <CardContent className="max-h-80 overflow-y-auto">
          {isLoadingData ? (
            <p className="text-sm text-muted-foreground py-4 text-center">
              Đang tải thực đơn...
            </p>
          ) : filteredMenu.length === 0 ? (
            <p className="text-sm text-muted-foreground py-4 text-center">
              Không có món phù hợp
            </p>
          ) : (
            <div className="space-y-2">
              {filteredMenu.map((item) => (
                <button
                  key={item.id}
                  onClick={() => addToOrder(item)}
                  className="w-full flex justify-between items-center p-2 rounded border hover:bg-muted transition-colors text-left"
                >
                  <div>
                    <p className="font-medium text-sm">{item.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {item.category}
                    </p>
                  </div>
                  <span className="text-sm font-medium text-primary">
                    {formatCurrency(item.price)}đ
                  </span>
                </button>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      <Card className="lg:col-span-1">
        <CardHeader className="pb-2">
          <CardTitle className="text-lg">
            Hóa đơn {selectedTable ? `- Bàn ${selectedTable}` : ""}
          </CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col h-full">
          <div className="flex-1 max-h-60 overflow-y-auto space-y-2">
            {orderItems.length === 0 ? (
              <p className="text-muted-foreground text-sm text-center py-4">
                Chưa có món nào được chọn
              </p>
            ) : (
              orderItems.map((item) => (
                <div
                  key={item.id}
                  className="flex justify-between items-center p-2 bg-muted rounded"
                >
                  <div className="flex-1">
                    <p className="font-medium text-sm">{item.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {formatCurrency(item.price)}đ x {item.quantity}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-sm">
                      {formatCurrency(item.price * item.quantity)}đ
                    </span>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => removeFromOrder(item.id)}
                      className="h-6 w-6 p-0 text-destructive"
                    >
                      -
                    </Button>
                  </div>
                </div>
              ))
            )}
          </div>

          <div className="border-t pt-4 mt-4 space-y-3">
            <div className="space-y-2">
              <select
                value={promotionId}
                onChange={(e) => setPromotionId(e.target.value)}
                className="w-full h-10 rounded-md border border-input bg-background px-3 text-sm"
                disabled={isSubmitting || isLoadingData}
              >
                <option value="">Không áp dụng khuyến mãi</option>
                {promotions.map((promotion) => {
                  const discountText =
                    (promotion.PromotionType || "").toLowerCase() ===
                    "percentage"
                      ? `${Number(promotion.DiscountValue || 0)}%`
                      : `${formatCurrency(Number(promotion.DiscountValue || 0))}đ`;

                  return (
                    <option
                      key={promotion.PromotionID}
                      value={promotion.PromotionID}
                    >
                      {(promotion.PromotionName || promotion.PromotionID) +
                        ` (${discountText})`}
                    </option>
                  );
                })}
              </select>
              {paymentMessage ? (
                <p className="text-xs text-muted-foreground">
                  {paymentMessage}
                </p>
              ) : null}
            </div>
            <div className="flex justify-between items-center text-lg font-bold">
              <span>Tổng cộng:</span>
              <span className="text-primary">
                {formatCurrency(totalAmount)}đ
              </span>
            </div>
            <div className="flex gap-2">
              <Button
                variant="outline"
                className="flex-1 bg-transparent"
                onClick={() => {
                  setOrderItems([]);
                  setPaymentMessage(null);
                }}
                disabled={isSubmitting || isCancelling}
              >
                Hủy
              </Button>
              <Button
                className="flex-1"
                onClick={handlePayment}
                disabled={isSubmitting || isCancelling || isLoadingData}
              >
                {isSubmitting ? "Đang xử lý..." : "Thanh toán"}
              </Button>
            </div>
            {lastInvoiceId ? (
              <Button
                variant="destructive"
                className="w-full"
                onClick={handleCancelLastInvoice}
                disabled={isSubmitting || isCancelling}
              >
                {isCancelling
                  ? "Đang hủy hóa đơn..."
                  : `Hủy hóa đơn ${lastInvoiceId}`}
              </Button>
            ) : null}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
