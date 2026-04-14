"use client"

import React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface MenuItemType {
  id: string
  name: string
  category: string
  price: number
  description: string
  status: "available" | "unavailable"
}

const CATEGORIES = ["Cà phê", "Trà", "Sinh tố", "Nước ép", "Đồ ăn", "Khác"]

const INITIAL_MENU: MenuItemType[] = [
  { id: "1", name: "Cà phê đen", category: "Cà phê", price: 20000, description: "Cà phê đen đậm đà", status: "available" },
  { id: "2", name: "Cà phê sữa", category: "Cà phê", price: 25000, description: "Cà phê với sữa đặc", status: "available" },
  { id: "3", name: "Bạc xỉu", category: "Cà phê", price: 28000, description: "Cà phê nhẹ nhiều sữa", status: "available" },
  { id: "4", name: "Cappuccino", category: "Cà phê", price: 35000, description: "Espresso với bọt sữa", status: "available" },
  { id: "5", name: "Latte", category: "Cà phê", price: 38000, description: "Espresso với sữa nóng", status: "available" },
  { id: "6", name: "Trà đào", category: "Trà", price: 30000, description: "Trà ướp hương đào", status: "available" },
  { id: "7", name: "Trà vải", category: "Trà", price: 30000, description: "Trà ướp hương vải", status: "available" },
  { id: "8", name: "Trà sữa", category: "Trà", price: 32000, description: "Trà với sữa tươi", status: "unavailable" },
]

export function MenuPage() {
  const [menu, setMenu] = useState<MenuItemType[]>(INITIAL_MENU)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState<string>("all")
  const [showForm, setShowForm] = useState(false)
  const [editingItem, setEditingItem] = useState<MenuItemType | null>(null)

  const [formData, setFormData] = useState({
    name: "",
    category: CATEGORIES[0],
    price: "",
    description: "",
  })

  const filteredMenu = menu.filter((item) => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === "all" || item.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const itemData = {
      name: formData.name,
      category: formData.category,
      price: Number(formData.price),
      description: formData.description,
    }

    if (editingItem) {
      setMenu((prev) =>
        prev.map((item) =>
          item.id === editingItem.id ? { ...item, ...itemData } : item
        )
      )
    } else {
      const newItem: MenuItemType = {
        id: Date.now().toString(),
        ...itemData,
        status: "available",
      }
      setMenu((prev) => [...prev, newItem])
    }

    resetForm()
  }

  const resetForm = () => {
    setFormData({
      name: "",
      category: CATEGORIES[0],
      price: "",
      description: "",
    })
    setShowForm(false)
    setEditingItem(null)
  }

  const handleEdit = (item: MenuItemType) => {
    setEditingItem(item)
    setFormData({
      name: item.name,
      category: item.category,
      price: item.price.toString(),
      description: item.description,
    })
    setShowForm(true)
  }

  const toggleStatus = (id: string) => {
    setMenu((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, status: item.status === "available" ? "unavailable" : "available" }
          : item
      )
    )
  }

  const handleDelete = (id: string) => {
    if (confirm("Bạn có chắc muốn xóa món này?")) {
      setMenu((prev) => prev.filter((item) => item.id !== id))
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row gap-4 justify-between">
        <div className="flex gap-2 flex-wrap">
          <Input
            placeholder="Tìm kiếm món..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="max-w-[200px]"
          />
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="px-3 py-2 border rounded-md text-sm"
          >
            <option value="all">Tất cả danh mục</option>
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>
        <Button onClick={() => setShowForm(true)}>Thêm món mới</Button>
      </div>

      {showForm && (
        <Card>
          <CardHeader>
            <CardTitle>{editingItem ? "Sửa món" : "Thêm món mới"}</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Tên món</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="category">Danh mục</Label>
                <select
                  id="category"
                  value={formData.category}
                  onChange={(e) => setFormData((prev) => ({ ...prev, category: e.target.value }))}
                  className="w-full px-3 py-2 border rounded-md text-sm"
                  required
                >
                  {CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="price">Giá (VNĐ)</Label>
                <Input
                  id="price"
                  type="number"
                  value={formData.price}
                  onChange={(e) => setFormData((prev) => ({ ...prev, price: e.target.value }))}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">Mô tả</Label>
                <Input
                  id="description"
                  value={formData.description}
                  onChange={(e) => setFormData((prev) => ({ ...prev, description: e.target.value }))}
                />
              </div>
              <div className="flex items-end gap-2 md:col-span-2">
                <Button type="submit">{editingItem ? "Cập nhật" : "Thêm"}</Button>
                <Button type="button" variant="outline" onClick={resetForm}>Hủy</Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredMenu.map((item) => (
          <Card key={item.id} className={item.status === "unavailable" ? "opacity-60" : ""}>
            <CardContent className="p-4">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h3 className="font-medium">{item.name}</h3>
                  <p className="text-sm text-muted-foreground">{item.category}</p>
                </div>
                <span
                  className={`px-2 py-1 rounded text-xs font-medium ${
                    item.status === "available"
                      ? "bg-green-100 text-green-700"
                      : "bg-red-100 text-red-700"
                  }`}
                >
                  {item.status === "available" ? "Còn" : "Hết"}
                </span>
              </div>
              <p className="text-sm text-muted-foreground mb-2">{item.description}</p>
              <p className="text-lg font-bold text-blue-600 mb-3">
                {item.price.toLocaleString("vi-VN")}đ
              </p>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" onClick={() => handleEdit(item)}>
                  Sửa
                </Button>
                <Button variant="outline" size="sm" onClick={() => toggleStatus(item.id)}>
                  {item.status === "available" ? "Ẩn" : "Hiện"}
                </Button>
                <Button variant="outline" size="sm" onClick={() => handleDelete(item.id)}>
                  Xóa
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
