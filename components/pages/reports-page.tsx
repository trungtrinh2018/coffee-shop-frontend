"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

const SALES_DATA = [
  { date: "2024-01-15", revenue: 2500000, orders: 85 },
  { date: "2024-01-16", revenue: 3200000, orders: 102 },
  { date: "2024-01-17", revenue: 2800000, orders: 90 },
  { date: "2024-01-18", revenue: 4100000, orders: 135 },
  { date: "2024-01-19", revenue: 4500000, orders: 148 },
  { date: "2024-01-20", revenue: 5200000, orders: 165 },
  { date: "2024-01-21", revenue: 4800000, orders: 155 },
]

const TOP_PRODUCTS = [
  { name: "Cà phê sữa", quantity: 245, revenue: 6125000 },
  { name: "Bạc xỉu", quantity: 198, revenue: 5544000 },
  { name: "Trà đào", quantity: 156, revenue: 4680000 },
  { name: "Cappuccino", quantity: 132, revenue: 4620000 },
  { name: "Latte", quantity: 98, revenue: 3724000 },
]

export function ReportsPage() {
  const [reportType, setReportType] = useState<"daily" | "weekly" | "monthly">("daily")

  const totalRevenue = SALES_DATA.reduce((sum, day) => sum + day.revenue, 0)
  const totalOrders = SALES_DATA.reduce((sum, day) => sum + day.orders, 0)
  const avgOrderValue = totalRevenue / totalOrders

  return (
    <div className="space-y-6">
      {/* Report Type Selection */}
      <div className="flex gap-2">
        <Button
          variant={reportType === "daily" ? "default" : "outline"}
          onClick={() => setReportType("daily")}
        >
          Theo ngày
        </Button>
        <Button
          variant={reportType === "weekly" ? "default" : "outline"}
          onClick={() => setReportType("weekly")}
        >
          Theo tuần
        </Button>
        <Button
          variant={reportType === "monthly" ? "default" : "outline"}
          onClick={() => setReportType("monthly")}
        >
          Theo tháng
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Tổng doanh thu
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-green-600">
              {totalRevenue.toLocaleString("vi-VN")}đ
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Tổng đơn hàng
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-blue-600">{totalOrders}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Giá trị TB/đơn
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-purple-600">
              {Math.round(avgOrderValue).toLocaleString("vi-VN")}đ
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              TB đơn/ngày
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-orange-600">
              {Math.round(totalOrders / SALES_DATA.length)}
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Sales Chart Placeholder */}
        <Card>
          <CardHeader>
            <CardTitle>Biểu đồ doanh thu</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {SALES_DATA.map((day) => (
                <div key={day.date} className="flex items-center gap-4">
                  <span className="text-sm w-24">{day.date.slice(5)}</span>
                  <div className="flex-1 bg-muted rounded-full h-6 overflow-hidden">
                    <div
                      className="h-full bg-secondary0 rounded-full flex items-center justify-end pr-2"
                      style={{
                        width: `${(day.revenue / 5500000) * 100}%`,
                      }}
                    >
                      <span className="text-xs text-white font-medium">
                        {(day.revenue / 1000000).toFixed(1)}M
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Top Products */}
        <Card>
          <CardHeader>
            <CardTitle>Sản phẩm bán chạy</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {TOP_PRODUCTS.map((product, index) => (
                <div key={product.name} className="flex items-center gap-4">
                  <span
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold text-white ${
                      index === 0
                        ? "bg-yellow-500"
                        : index === 1
                          ? "bg-gray-400"
                          : index === 2
                            ? "bg-amber-600"
                            : "bg-secondary0"
                    }`}
                  >
                    {index + 1}
                  </span>
                  <div className="flex-1">
                    <p className="font-medium">{product.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {product.quantity} ly - {product.revenue.toLocaleString("vi-VN")}đ
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Detailed Sales Table */}
      <Card>
        <CardHeader>
          <CardTitle>Chi tiết doanh thu theo ngày</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-muted">
                <tr>
                  <th className="px-4 py-3 text-left text-sm font-medium">Ngày</th>
                  <th className="px-4 py-3 text-left text-sm font-medium">Doanh thu</th>
                  <th className="px-4 py-3 text-left text-sm font-medium">Số đơn</th>
                  <th className="px-4 py-3 text-left text-sm font-medium">TB/đơn</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {SALES_DATA.map((day) => (
                  <tr key={day.date} className="hover:bg-muted/50">
                    <td className="px-4 py-3 text-sm">{day.date}</td>
                    <td className="px-4 py-3 text-sm font-medium text-green-600">
                      {day.revenue.toLocaleString("vi-VN")}đ
                    </td>
                    <td className="px-4 py-3 text-sm">{day.orders}</td>
                    <td className="px-4 py-3 text-sm">
                      {Math.round(day.revenue / day.orders).toLocaleString("vi-VN")}đ
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
