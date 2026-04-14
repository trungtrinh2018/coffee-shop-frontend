"use client"

import React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface InventoryItem {
  id: string
  name: string
  unit: string
  quantity: number
  minQuantity: number
  price: number
  supplier: string
}

const INITIAL_INVENTORY: InventoryItem[] = [
  { id: "1", name: "Cà phê hạt Arabica", unit: "kg", quantity: 50, minQuantity: 10, price: 350000, supplier: "ABC Coffee" },
  { id: "2", name: "Cà phê hạt Robusta", unit: "kg", quantity: 40, minQuantity: 10, price: 280000, supplier: "ABC Coffee" },
  { id: "3", name: "Sữa tươi", unit: "lít", quantity: 30, minQuantity: 20, price: 35000, supplier: "Vinamilk" },
  { id: "4", name: "Sữa đặc", unit: "hộp", quantity: 100, minQuantity: 30, price: 25000, supplier: "Vinamilk" },
  { id: "5", name: "Đường", unit: "kg", quantity: 25, minQuantity: 10, price: 20000, supplier: "Đường Biên Hòa" },
  { id: "6", name: "Trà Oolong", unit: "kg", quantity: 5, minQuantity: 5, price: 450000, supplier: "Trà Thái Nguyên" },
  { id: "7", name: "Đào miếng", unit: "hộp", quantity: 20, minQuantity: 10, price: 85000, supplier: "Del Monte" },
  { id: "8", name: "Vải đóng hộp", unit: "hộp", quantity: 15, minQuantity: 10, price: 75000, supplier: "Del Monte" },
]

export function InventoryPage() {
  const [inventory, setInventory] = useState<InventoryItem[]>(INITIAL_INVENTORY)
  const [searchTerm, setSearchTerm] = useState("")
  const [showForm, setShowForm] = useState(false)
  const [editingItem, setEditingItem] = useState<InventoryItem | null>(null)

  const [formData, setFormData] = useState({
    name: "",
    unit: "",
    quantity: "",
    minQuantity: "",
    price: "",
    supplier: "",
  })

  const filteredInventory = inventory.filter(
    (item) =>
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.supplier.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const itemData = {
      name: formData.name,
      unit: formData.unit,
      quantity: Number(formData.quantity),
      minQuantity: Number(formData.minQuantity),
      price: Number(formData.price),
      supplier: formData.supplier,
    }

    if (editingItem) {
      setInventory((prev) =>
        prev.map((item) =>
          item.id === editingItem.id ? { ...item, ...itemData } : item
        )
      )
    } else {
      const newItem: InventoryItem = {
        id: Date.now().toString(),
        ...itemData,
      }
      setInventory((prev) => [...prev, newItem])
    }

    resetForm()
  }

  const resetForm = () => {
    setFormData({
      name: "",
      unit: "",
      quantity: "",
      minQuantity: "",
      price: "",
      supplier: "",
    })
    setShowForm(false)
    setEditingItem(null)
  }

  const handleEdit = (item: InventoryItem) => {
    setEditingItem(item)
    setFormData({
      name: item.name,
      unit: item.unit,
      quantity: item.quantity.toString(),
      minQuantity: item.minQuantity.toString(),
      price: item.price.toString(),
      supplier: item.supplier,
    })
    setShowForm(true)
  }

  const handleDelete = (id: string) => {
    if (confirm("Bạn có chắc muốn xóa nguyên liệu này?")) {
      setInventory((prev) => prev.filter((item) => item.id !== id))
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row gap-4 justify-between">
        <Input
          placeholder="Tìm kiếm nguyên liệu..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="max-w-sm"
        />
        <Button onClick={() => setShowForm(true)}>Thêm nguyên liệu</Button>
      </div>

      {showForm && (
        <Card>
          <CardHeader>
            <CardTitle>
              {editingItem ? "Sửa nguyên liệu" : "Thêm nguyên liệu mới"}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Tên nguyên liệu</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="unit">Đơn vị</Label>
                <Input
                  id="unit"
                  value={formData.unit}
                  onChange={(e) => setFormData((prev) => ({ ...prev, unit: e.target.value }))}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="quantity">Số lượng</Label>
                <Input
                  id="quantity"
                  type="number"
                  value={formData.quantity}
                  onChange={(e) => setFormData((prev) => ({ ...prev, quantity: e.target.value }))}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="minQuantity">Số lượng tối thiểu</Label>
                <Input
                  id="minQuantity"
                  type="number"
                  value={formData.minQuantity}
                  onChange={(e) => setFormData((prev) => ({ ...prev, minQuantity: e.target.value }))}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="price">Đơn giá (VNĐ)</Label>
                <Input
                  id="price"
                  type="number"
                  value={formData.price}
                  onChange={(e) => setFormData((prev) => ({ ...prev, price: e.target.value }))}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="supplier">Nhà cung cấp</Label>
                <Input
                  id="supplier"
                  value={formData.supplier}
                  onChange={(e) => setFormData((prev) => ({ ...prev, supplier: e.target.value }))}
                  required
                />
              </div>
              <div className="flex items-end gap-2 md:col-span-3">
                <Button type="submit">{editingItem ? "Cập nhật" : "Thêm"}</Button>
                <Button type="button" variant="outline" onClick={resetForm}>Hủy</Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-muted">
                <tr>
                  <th className="px-4 py-3 text-left text-sm font-medium">Mã NL</th>
                  <th className="px-4 py-3 text-left text-sm font-medium">Tên nguyên liệu</th>
                  <th className="px-4 py-3 text-left text-sm font-medium">Đơn vị</th>
                  <th className="px-4 py-3 text-left text-sm font-medium">Số lượng</th>
                  <th className="px-4 py-3 text-left text-sm font-medium">Tối thiểu</th>
                  <th className="px-4 py-3 text-left text-sm font-medium">Đơn giá</th>
                  <th className="px-4 py-3 text-left text-sm font-medium">Nhà cung cấp</th>
                  <th className="px-4 py-3 text-left text-sm font-medium">Trạng thái</th>
                  <th className="px-4 py-3 text-left text-sm font-medium">Thao tác</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {filteredInventory.map((item) => (
                  <tr key={item.id} className="hover:bg-muted/50">
                    <td className="px-4 py-3 text-sm">{item.id}</td>
                    <td className="px-4 py-3 text-sm font-medium">{item.name}</td>
                    <td className="px-4 py-3 text-sm">{item.unit}</td>
                    <td className="px-4 py-3 text-sm">{item.quantity}</td>
                    <td className="px-4 py-3 text-sm">{item.minQuantity}</td>
                    <td className="px-4 py-3 text-sm">{item.price.toLocaleString("vi-VN")}đ</td>
                    <td className="px-4 py-3 text-sm">{item.supplier}</td>
                    <td className="px-4 py-3 text-sm">
                      <span
                        className={`px-2 py-1 rounded text-xs font-medium ${
                          item.quantity <= item.minQuantity
                            ? "bg-red-100 text-red-700"
                            : "bg-green-100 text-green-700"
                        }`}
                      >
                        {item.quantity <= item.minQuantity ? "Cần nhập" : "Đủ hàng"}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-sm">
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm" onClick={() => handleEdit(item)}>
                          Sửa
                        </Button>
                        <Button variant="outline" size="sm" onClick={() => handleDelete(item.id)}>
                          Xóa
                        </Button>
                      </div>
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
