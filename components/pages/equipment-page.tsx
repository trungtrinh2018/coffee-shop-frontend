"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { ChevronUp, ChevronDown, Calendar } from "lucide-react";

interface Equipment {
  id: number;
  name: string;
  purchaseDate: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
}

const INITIAL_EQUIPMENT: Equipment[] = [
  {
    id: 1,
    name: "Bộ bàn ghế",
    purchaseDate: "23/12/2014",
    quantity: 20,
    unitPrice: 500000,
    totalPrice: 10000000,
  },
  {
    id: 2,
    name: "Máy pha cà phê",
    purchaseDate: "12/8/2014",
    quantity: 4,
    unitPrice: 4000000,
    totalPrice: 16000000,
  },
  {
    id: 3,
    name: "Ly thủy tinh",
    purchaseDate: "13/8/2014",
    quantity: 50,
    unitPrice: 20000,
    totalPrice: 1000000,
  },
];

type SubPage = "list" | "add" | "edit" | "delete";
type SortField =
  | "name"
  | "purchaseDate"
  | "quantity"
  | "unitPrice"
  | "totalPrice";
type SortOrder = "asc" | "desc";

function formatNumber(num: number): string {
  return num.toLocaleString("vi-VN");
}

function parseFormattedNumber(str: string): number {
  return parseInt(str.replace(/\./g, "").replace(/,/g, ""), 10) || 0;
}

interface EquipmentPageProps {
  subPage: SubPage;
  onSubPageChange: (subPage: SubPage) => void;
}

export function EquipmentPage({
  subPage,
  onSubPageChange,
}: EquipmentPageProps) {
  const [equipment, setEquipment] = useState<Equipment[]>(INITIAL_EQUIPMENT);
  const [selectedEquipment, setSelectedEquipment] = useState<Equipment | null>(
    null,
  );
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [sortField, setSortField] = useState<SortField>("name");
  const [sortOrder, setSortOrder] = useState<SortOrder>("asc");

  // Form states
  const [formName, setFormName] = useState("");
  const [formQuantity, setFormQuantity] = useState(1);
  const [formPurchaseDate, setFormPurchaseDate] = useState("");
  const [formUnitPrice, setFormUnitPrice] = useState("");

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortOrder("asc");
    }
  };

  const sortedEquipment = [...equipment].sort((a, b) => {
    let comparison = 0;
    switch (sortField) {
      case "name":
        comparison = a.name.localeCompare(b.name);
        break;
      case "purchaseDate":
        comparison = a.purchaseDate.localeCompare(b.purchaseDate);
        break;
      case "quantity":
        comparison = a.quantity - b.quantity;
        break;
      case "unitPrice":
        comparison = a.unitPrice - b.unitPrice;
        break;
      case "totalPrice":
        comparison = a.totalPrice - b.totalPrice;
        break;
    }
    return sortOrder === "asc" ? comparison : -comparison;
  });

  const resetForm = () => {
    setFormName("");
    setFormQuantity(1);
    setFormPurchaseDate("");
    setFormUnitPrice("");
  };

  const handleAdd = () => {
    if (!formName || !formPurchaseDate || !formUnitPrice) return;

    const unitPrice = parseFormattedNumber(formUnitPrice);
    const newEquipment: Equipment = {
      id: Math.max(...equipment.map((e) => e.id), 0) + 1,
      name: formName,
      purchaseDate: formPurchaseDate,
      quantity: formQuantity,
      unitPrice: unitPrice,
      totalPrice: unitPrice * formQuantity,
    };

    setEquipment([...equipment, newEquipment]);
    resetForm();
    onSubPageChange("list");
  };

  const handleSelectForEdit = (eq: Equipment) => {
    setSelectedEquipment(eq);
    setFormName(eq.name);
    setFormQuantity(eq.quantity);
    setFormPurchaseDate(eq.purchaseDate);
    setFormUnitPrice(formatNumber(eq.unitPrice));
  };

  const handleUpdate = () => {
    if (!selectedEquipment || !formName || !formPurchaseDate || !formUnitPrice)
      return;

    const unitPrice = parseFormattedNumber(formUnitPrice);
    setEquipment(
      equipment.map((eq) =>
        eq.id === selectedEquipment.id
          ? {
              ...eq,
              name: formName,
              purchaseDate: formPurchaseDate,
              quantity: formQuantity,
              unitPrice: unitPrice,
              totalPrice: unitPrice * formQuantity,
            }
          : eq,
      ),
    );
    setSelectedEquipment(null);
    resetForm();
    onSubPageChange("list");
  };

  const handleSelectForDelete = (eq: Equipment) => {
    setSelectedEquipment(eq);
    setShowDeleteConfirm(true);
  };

  const handleConfirmDelete = () => {
    if (selectedEquipment) {
      setEquipment(equipment.filter((eq) => eq.id !== selectedEquipment.id));
    }
    setShowDeleteConfirm(false);
    setSelectedEquipment(null);
  };

  const handleCancelDelete = () => {
    setShowDeleteConfirm(false);
    setSelectedEquipment(null);
  };

  const SortIcon = ({ field }: { field: SortField }) => (
    <span className="inline-flex flex-col ml-1">
      <ChevronUp
        className={cn(
          "h-3 w-3 -mb-1",
          sortField === field && sortOrder === "asc"
            ? "text-foreground"
            : "text-muted-foreground",
        )}
      />
      <ChevronDown
        className={cn(
          "h-3 w-3",
          sortField === field && sortOrder === "desc"
            ? "text-foreground"
            : "text-muted-foreground",
        )}
      />
    </span>
  );

  const renderTable = (showDeleteAction = false) => (
    <fieldset className="border border-border p-4">
      <legend className="px-2 text-sm">Danh sách thiết bị</legend>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="bg-secondary">
              <th
                className="border border-border px-3 py-2 text-left cursor-pointer hover:bg-muted"
                onClick={() => handleSort("name")}
              >
                <span className="flex items-center">
                  Tên <SortIcon field="name" />
                </span>
              </th>
              <th
                className="border border-border px-3 py-2 text-left cursor-pointer hover:bg-muted"
                onClick={() => handleSort("purchaseDate")}
              >
                <span className="flex items-center">
                  Ngày mua <SortIcon field="purchaseDate" />
                </span>
              </th>
              <th
                className="border border-border px-3 py-2 text-left cursor-pointer hover:bg-muted"
                onClick={() => handleSort("quantity")}
              >
                <span className="flex items-center">
                  Số lượng <SortIcon field="quantity" />
                </span>
              </th>
              <th
                className="border border-border px-3 py-2 text-left cursor-pointer hover:bg-muted"
                onClick={() => handleSort("unitPrice")}
              >
                <span className="flex items-center">
                  Đơn giá <SortIcon field="unitPrice" />
                </span>
              </th>
              <th
                className="border border-border px-3 py-2 text-left cursor-pointer hover:bg-muted"
                onClick={() => handleSort("totalPrice")}
              >
                <span className="flex items-center">
                  Giá <SortIcon field="totalPrice" />
                </span>
              </th>
              {(showDeleteAction || subPage === "edit") && (
                <th className="border border-border px-3 py-2 text-center">
                  Thao tác
                </th>
              )}
            </tr>
          </thead>
          <tbody>
            {sortedEquipment.map((eq, index) => (
              <tr
                key={eq.id}
                className={cn(
                  index % 2 === 0 ? "bg-background" : "bg-muted/30",
                  selectedEquipment?.id === eq.id && "bg-secondary",
                )}
              >
                <td className="border border-border px-3 py-2">{eq.name}</td>
                <td className="border border-border px-3 py-2">
                  {eq.purchaseDate}
                </td>
                <td className="border border-border px-3 py-2">
                  {eq.quantity}
                </td>
                <td className="border border-border px-3 py-2">
                  {formatNumber(eq.unitPrice)}
                </td>
                <td className="border border-border px-3 py-2">
                  {formatNumber(eq.totalPrice)}
                </td>
                {showDeleteAction && (
                  <td className="border border-border px-3 py-2 text-center">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleSelectForDelete(eq)}
                      className="text-red-600 hover:text-red-700 hover:bg-red-50"
                    >
                      Xóa
                    </Button>
                  </td>
                )}
                {subPage === "edit" && (
                  <td className="border border-border px-3 py-2 text-center">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleSelectForEdit(eq)}
                    >
                      Sửa
                    </Button>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </fieldset>
  );

  const renderForm = (isEdit = false) => (
    <fieldset className="border border-border p-6">
      <legend className="px-2 text-sm">
        {isEdit ? "Chỉnh sửa thiết bị" : "Thêm thiết bị"}
      </legend>

      <div className="grid grid-cols-2 gap-6 max-w-2xl">
        <div className="space-y-2">
          <Label htmlFor="name">
            <span className="text-red-500">*</span> Tên thiết bị:
          </Label>
          <Input
            id="name"
            value={formName}
            onChange={(e) => setFormName(e.target.value)}
            placeholder=""
            className="bg-background"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="quantity">
            <span className="text-red-500">*</span> Số lượng:
          </Label>
          <div className="flex items-center">
            <Input
              id="quantity"
              type="number"
              min={1}
              value={formQuantity}
              onChange={(e) => setFormQuantity(parseInt(e.target.value) || 1)}
              className="bg-background w-20"
            />
            <div className="flex flex-col ml-1">
              <button
                type="button"
                onClick={() => setFormQuantity((q) => q + 1)}
                className="border border-border px-1 py-0 text-xs hover:bg-muted"
              >
                <ChevronUp className="h-3 w-3" />
              </button>
              <button
                type="button"
                onClick={() => setFormQuantity((q) => Math.max(1, q - 1))}
                className="border border-border border-t-0 px-1 py-0 text-xs hover:bg-muted"
              >
                <ChevronDown className="h-3 w-3" />
              </button>
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="purchaseDate">
            <span className="text-red-500">*</span> Ngày mua:
          </Label>
          <div className="flex items-center">
            <Input
              id="purchaseDate"
              value={formPurchaseDate}
              onChange={(e) => setFormPurchaseDate(e.target.value)}
              placeholder="dd/mm/yyyy"
              className="bg-background"
            />
            <button
              type="button"
              className="ml-2 p-2 border border-border hover:bg-muted"
              onClick={() => {
                const today = new Date();
                const formatted = `${today.getDate()}/${today.getMonth() + 1}/${today.getFullYear()}`;
                setFormPurchaseDate(formatted);
              }}
            >
              <Calendar className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="unitPrice">
            <span className="text-red-500">*</span> Đơn giá:
          </Label>
          <Input
            id="unitPrice"
            value={formUnitPrice}
            onChange={(e) => {
              const value = e.target.value.replace(/\D/g, "");
              setFormUnitPrice(value ? formatNumber(parseInt(value)) : "");
            }}
            placeholder=""
            className="bg-background"
          />
        </div>
      </div>

      <div className="flex gap-4 mt-6 justify-center">
        <Button
          variant="outline"
          onClick={isEdit ? handleUpdate : handleAdd}
          className="min-w-24 bg-background"
        >
          {isEdit ? "Lưu" : "Thêm"}
        </Button>
        <Button
          variant="outline"
          onClick={() => {
            resetForm();
            setSelectedEquipment(null);
            onSubPageChange("list");
          }}
          className="min-w-24 bg-background"
        >
          Hủy
        </Button>
      </div>
    </fieldset>
  );

  const renderDeleteConfirmDialog = () => (
    <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50">
      <div className="bg-background border border-border p-6 shadow-lg min-w-80">
        <p className="text-center mb-6">
          Bạn có muốn xóa bản ghi này hay không ?
        </p>
        <div className="flex justify-center gap-4">
          <Button
            variant="outline"
            onClick={handleConfirmDelete}
            className="min-w-20 bg-background"
          >
            Có
          </Button>
          <Button
            variant="outline"
            onClick={handleCancelDelete}
            className="min-w-20 bg-background"
          >
            Không
          </Button>
        </div>
      </div>
    </div>
  );

  const renderContent = () => {
    switch (subPage) {
      case "list":
        return renderTable(false);
      case "add":
        return renderForm(false);
      case "edit":
        return (
          <div className="space-y-4">
            {selectedEquipment ? renderForm(true) : renderTable(false)}
          </div>
        );
      case "delete":
        return (
          <>
            {renderTable(true)}
            {showDeleteConfirm && renderDeleteConfirmDialog()}
          </>
        );
      default:
        return renderTable(false);
    }
  };

  return (
    <div className="flex h-full">
      <div className="flex-1 p-4">{renderContent()}</div>
    </div>
  );
}
