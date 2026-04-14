"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { ChevronUp, ChevronDown, Calendar } from "lucide-react"

interface Promotion {
  id: number
  name: string
  startDate: string
  endDate: string
  discount: number
}

const INITIAL_PROMOTIONS: Promotion[] = [
  {
    id: 1,
    name: "Khai trương quán",
    startDate: "21/1/2015",
    endDate: "21/1/2015",
    discount: 50,
  },
  {
    id: 2,
    name: "Chào năm mới",
    startDate: "30/12/2014",
    endDate: "2/1/2015",
    discount: 25,
  },
]

type SubPage = "list" | "add" | "edit" | "delete"
type SortField = "name" | "startDate" | "endDate" | "discount"
type SortDirection = "asc" | "desc"

interface MarketingPageProps {
  subPage: SubPage
  onSubPageChange: (subPage: SubPage) => void
}

export function MarketingPage({ subPage, onSubPageChange }: MarketingPageProps) {
  const [promotions, setPromotions] = useState<Promotion[]>(INITIAL_PROMOTIONS)
  const [sortField, setSortField] = useState<SortField>("name")
  const [sortDirection, setSortDirection] = useState<SortDirection>("asc")

  // Form states
  const [formData, setFormData] = useState({
    name: "",
    startDate: "",
    endDate: "",
    discount: "",
  })
  const [selectedPromotion, setSelectedPromotion] = useState<Promotion | null>(null)
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)
  const [promotionToDelete, setPromotionToDelete] = useState<Promotion | null>(null)

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc")
    } else {
      setSortField(field)
      setSortDirection("asc")
    }
  }

  const sortedPromotions = [...promotions].sort((a, b) => {
    let comparison = 0
    if (sortField === "name") {
      comparison = a.name.localeCompare(b.name)
    } else if (sortField === "discount") {
      comparison = a.discount - b.discount
    } else if (sortField === "startDate" || sortField === "endDate") {
      const dateA = a[sortField].split("/").reverse().join("")
      const dateB = b[sortField].split("/").reverse().join("")
      comparison = dateA.localeCompare(dateB)
    }
    return sortDirection === "asc" ? comparison : -comparison
  })

  const SortIcon = ({ field }: { field: SortField }) => (
    <span className="inline-flex flex-col ml-1">
      <ChevronUp
        className={`h-3 w-3 ${sortField === field && sortDirection === "asc" ? "text-foreground" : "text-muted-foreground"}`}
      />
      <ChevronDown
        className={`h-3 w-3 -mt-1 ${sortField === field && sortDirection === "desc" ? "text-foreground" : "text-muted-foreground"}`}
      />
    </span>
  )

  const formatDateForInput = (dateStr: string) => {
    if (!dateStr) return ""
    const parts = dateStr.split("/")
    if (parts.length === 3) {
      const [day, month, year] = parts
      return `${year}-${month.padStart(2, "0")}-${day.padStart(2, "0")}`
    }
    return dateStr
  }

  const formatDateForDisplay = (dateStr: string) => {
    if (!dateStr) return ""
    const date = new Date(dateStr)
    if (isNaN(date.getTime())) return dateStr
    return `${date.getDate()}/${date.getMonth() + 1}/${date.getFullYear()}`
  }

  const handleAddPromotion = () => {
    if (!formData.name || !formData.startDate || !formData.endDate || !formData.discount) {
      alert("Vui lòng điền đầy đủ thông tin")
      return
    }
    const newPromotion: Promotion = {
      id: Math.max(...promotions.map((p) => p.id), 0) + 1,
      name: formData.name,
      startDate: formatDateForDisplay(formData.startDate),
      endDate: formatDateForDisplay(formData.endDate),
      discount: Number.parseInt(formData.discount),
    }
    setPromotions([...promotions, newPromotion])
    setFormData({ name: "", startDate: "", endDate: "", discount: "" })
    onSubPageChange("list")
  }

  const handleEditPromotion = () => {
    if (!selectedPromotion) return
    if (!formData.name || !formData.startDate || !formData.endDate || !formData.discount) {
      alert("Vui lòng điền đầy đủ thông tin")
      return
    }
    setPromotions(
      promotions.map((p) =>
        p.id === selectedPromotion.id
          ? {
              ...p,
              name: formData.name,
              startDate: formatDateForDisplay(formData.startDate),
              endDate: formatDateForDisplay(formData.endDate),
              discount: Number.parseInt(formData.discount),
            }
          : p
      )
    )
    setSelectedPromotion(null)
    setFormData({ name: "", startDate: "", endDate: "", discount: "" })
    onSubPageChange("list")
  }

  const handleDeletePromotion = () => {
    if (promotionToDelete) {
      setPromotions(promotions.filter((p) => p.id !== promotionToDelete.id))
      setPromotionToDelete(null)
      setShowDeleteConfirm(false)
    }
  }

  const handleSelectForEdit = (promotion: Promotion) => {
    setSelectedPromotion(promotion)
    setFormData({
      name: promotion.name,
      startDate: formatDateForInput(promotion.startDate),
      endDate: formatDateForInput(promotion.endDate),
      discount: promotion.discount.toString(),
    })
  }

  const setTodayDate = (field: "startDate" | "endDate") => {
    const today = new Date()
    const formatted = today.toISOString().split("T")[0]
    setFormData({ ...formData, [field]: formatted })
  }

  const renderPromotionTable = (showDeleteButton = false) => (
    <table className="w-full border-collapse border border-border">
      <thead>
        <tr className="bg-muted">
          <th
            className="border border-border px-4 py-2 text-left cursor-pointer hover:bg-muted/80"
            onClick={() => handleSort("name")}
          >
            <span className="flex items-center">
              Tên khuyến mãi
              <SortIcon field="name" />
            </span>
          </th>
          <th
            className="border border-border px-4 py-2 text-left cursor-pointer hover:bg-muted/80"
            onClick={() => handleSort("startDate")}
          >
            <span className="flex items-center">
              Ngày bắt đầu
              <SortIcon field="startDate" />
            </span>
          </th>
          <th
            className="border border-border px-4 py-2 text-left cursor-pointer hover:bg-muted/80"
            onClick={() => handleSort("endDate")}
          >
            <span className="flex items-center">
              Ngày kết thúc
              <SortIcon field="endDate" />
            </span>
          </th>
          <th
            className="border border-border px-4 py-2 text-left cursor-pointer hover:bg-muted/80"
            onClick={() => handleSort("discount")}
          >
            <span className="flex items-center">
              % giảm giá
              <SortIcon field="discount" />
            </span>
          </th>
          {showDeleteButton && <th className="border border-border px-4 py-2 text-center">Thao tác</th>}
        </tr>
      </thead>
      <tbody>
        {sortedPromotions.map((promotion) => (
          <tr key={promotion.id} className="hover:bg-muted/50">
            <td className="border border-border px-4 py-2">{promotion.name}</td>
            <td className="border border-border px-4 py-2">{promotion.startDate}</td>
            <td className="border border-border px-4 py-2">{promotion.endDate}</td>
            <td className="border border-border px-4 py-2">{promotion.discount}</td>
            {showDeleteButton && (
              <td className="border border-border px-4 py-2 text-center">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setPromotionToDelete(promotion)
                    setShowDeleteConfirm(true)
                  }}
                  className="text-destructive hover:text-destructive"
                >
                  Xóa
                </Button>
              </td>
            )}
          </tr>
        ))}
      </tbody>
    </table>
  )

  const renderForm = (isEdit = false) => (
    <div className="space-y-6 max-w-md mx-auto">
      <div className="flex items-center gap-4">
        <Label className="w-32 text-right">Tên khuyến mãi:</Label>
        <Input
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          className="flex-1"
        />
      </div>

      <div className="flex items-center gap-4">
        <Label className="w-32 text-right">Ngày bắt đầu:</Label>
        <div className="flex-1 flex gap-2">
          <Input
            type="date"
            value={formData.startDate}
            onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
            className="flex-1"
          />
          <Button variant="outline" size="icon" onClick={() => setTodayDate("startDate")}>
            <Calendar className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <Label className="w-32 text-right">Ngày kết thúc:</Label>
        <div className="flex-1 flex gap-2">
          <Input
            type="date"
            value={formData.endDate}
            onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
            className="flex-1"
          />
          <Button variant="outline" size="icon" onClick={() => setTodayDate("endDate")}>
            <Calendar className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <Label className="w-32 text-right">% giảm giá:</Label>
        <Input
          type="number"
          min="0"
          max="100"
          value={formData.discount}
          onChange={(e) => setFormData({ ...formData, discount: e.target.value })}
          className="flex-1"
        />
      </div>

      <div className="flex justify-center gap-4 pt-4">
        <Button variant="outline" onClick={isEdit ? handleEditPromotion : handleAddPromotion}>
          {isEdit ? "Lưu" : "Thêm"}
        </Button>
        <Button
          variant="outline"
          onClick={() => {
            setFormData({ name: "", startDate: "", endDate: "", discount: "" })
            setSelectedPromotion(null)
            onSubPageChange("list")
          }}
        >
          Hủy
        </Button>
      </div>
    </div>
  )

  const renderContent = () => {
    switch (subPage) {
      case "list":
        return (
          <fieldset className="border border-border p-4">
            <legend className="px-2 text-sm font-medium">Quản lý marketing</legend>
            {renderPromotionTable()}
          </fieldset>
        )

      case "add":
        return (
          <fieldset className="border border-border p-6">
            <legend className="px-2 text-sm font-medium">Thêm khuyến mãi</legend>
            {renderForm(false)}
          </fieldset>
        )

      case "edit":
        return (
          <fieldset className="border border-border p-4">
            <legend className="px-2 text-sm font-medium">Sửa khuyến mãi</legend>
            {!selectedPromotion ? (
              <div className="space-y-4">
                <p className="text-sm text-muted-foreground">Chọn khuyến mãi cần sửa:</p>
                <table className="w-full border-collapse border border-border">
                  <thead>
                    <tr className="bg-muted">
                      <th className="border border-border px-4 py-2 text-left">Tên khuyến mãi</th>
                      <th className="border border-border px-4 py-2 text-left">Ngày bắt đầu</th>
                      <th className="border border-border px-4 py-2 text-left">Ngày kết thúc</th>
                      <th className="border border-border px-4 py-2 text-left">% giảm giá</th>
                      <th className="border border-border px-4 py-2 text-center">Thao tác</th>
                    </tr>
                  </thead>
                  <tbody>
                    {promotions.map((promotion) => (
                      <tr key={promotion.id} className="hover:bg-muted/50">
                        <td className="border border-border px-4 py-2">{promotion.name}</td>
                        <td className="border border-border px-4 py-2">{promotion.startDate}</td>
                        <td className="border border-border px-4 py-2">{promotion.endDate}</td>
                        <td className="border border-border px-4 py-2">{promotion.discount}</td>
                        <td className="border border-border px-4 py-2 text-center">
                          <Button variant="outline" size="sm" onClick={() => handleSelectForEdit(promotion)}>
                            Sửa
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              renderForm(true)
            )}
          </fieldset>
        )

      case "delete":
        return (
          <fieldset className="border border-border p-4">
            <legend className="px-2 text-sm font-medium">Danh sách khuyến mãi</legend>
            {renderPromotionTable(true)}

            {showDeleteConfirm && promotionToDelete && (
              <div className="mt-4 p-4 border border-border bg-background">
                <p className="text-center mb-4">Bạn có muốn xóa bản ghi này hay không?</p>
                <div className="flex justify-center gap-4">
                  <Button variant="outline" onClick={handleDeletePromotion}>
                    Có
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => {
                      setShowDeleteConfirm(false)
                      setPromotionToDelete(null)
                    }}
                  >
                    Không
                  </Button>
                </div>
              </div>
            )}
          </fieldset>
        )

      default:
        return null
    }
  }

  return <div className="p-4">{renderContent()}</div>
}
