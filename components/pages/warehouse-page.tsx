"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  ChevronUp,
  ChevronDown,
  Search,
  ArrowRight,
  Calendar,
} from "lucide-react";

interface GoodsItem {
  id: number;
  name: string;
  importDate: string;
  exportDate: string;
  quantity: number;
  unit: string;
  unitPrice: number;
  totalPrice: number;
}

const INITIAL_GOODS: GoodsItem[] = [
  {
    id: 1,
    name: "Cà phê",
    importDate: "23/12/2014",
    exportDate: "",
    quantity: 20,
    unit: "kg",
    unitPrice: 50000,
    totalPrice: 1000000,
  },
  {
    id: 2,
    name: "Pepsi",
    importDate: "27/12/2014",
    exportDate: "27/12/2014",
    quantity: 5,
    unit: "thùng",
    unitPrice: 100000,
    totalPrice: 500000,
  },
  {
    id: 3,
    name: "Sting dâu",
    importDate: "05/07/2014",
    exportDate: "",
    quantity: 12,
    unit: "thùng",
    unitPrice: 55000,
    totalPrice: 660000,
  },
];

const UNITS = ["kg", "thùng", "hộp", "chai", "gói", "lon"];

type SubPage = "list" | "import" | "export" | "edit" | "delete" | "search";
type SortField =
  | "name"
  | "importDate"
  | "exportDate"
  | "quantity"
  | "unit"
  | "unitPrice"
  | "totalPrice";
type SortDirection = "asc" | "desc";

interface WarehousePageProps {
  subPage: SubPage;
  onSubPageChange: (subPage: SubPage) => void;
}

export function WarehousePage({
  subPage,
  onSubPageChange,
}: WarehousePageProps) {
  const [goods, setGoods] = useState<GoodsItem[]>(INITIAL_GOODS);
  const [sortField, setSortField] = useState<SortField>("name");
  const [sortDirection, setSortDirection] = useState<SortDirection>("asc");

  // Form states
  const [formName, setFormName] = useState("");
  const [formQuantity, setFormQuantity] = useState(1);
  const [formUnitPrice, setFormUnitPrice] = useState("");
  const [formUnit, setFormUnit] = useState("thùng");
  const [formDate, setFormDate] = useState("");

  // Export form states
  const [exportItem, setExportItem] = useState("");
  const [exportQuantity, setExportQuantity] = useState(1);
  const [exportDate, setExportDate] = useState("");

  // Edit states
  const [editingId, setEditingId] = useState<number | null>(null);

  // Delete states
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [deletingId, setDeletingId] = useState<number | null>(null);

  // Search states
  const [searchTerm, setSearchTerm] = useState("");
  const [searchResults, setSearchResults] = useState<GoodsItem[]>([]);
  const [hasSearched, setHasSearched] = useState(false);

  const formatNumber = (num: number) => {
    return num.toLocaleString("vi-VN");
  };

  const parseNumber = (str: string) => {
    return parseInt(str.replace(/\./g, "")) || 0;
  };

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortDirection("asc");
    }
  };

  const sortedGoods = [...goods].sort((a, b) => {
    let aVal = a[sortField];
    let bVal = b[sortField];

    if (typeof aVal === "string" && typeof bVal === "string") {
      return sortDirection === "asc"
        ? aVal.localeCompare(bVal)
        : bVal.localeCompare(aVal);
    }

    if (typeof aVal === "number" && typeof bVal === "number") {
      return sortDirection === "asc" ? aVal - bVal : bVal - aVal;
    }

    return 0;
  });

  const SortIcon = ({ field }: { field: SortField }) => (
    <span className="inline-flex flex-col ml-1">
      <ChevronUp
        className={`h-3 w-3 -mb-1 ${sortField === field && sortDirection === "asc" ? "text-foreground" : "text-muted-foreground"}`}
      />
      <ChevronDown
        className={`h-3 w-3 ${sortField === field && sortDirection === "desc" ? "text-foreground" : "text-muted-foreground"}`}
      />
    </span>
  );

  const getTodayDate = () => {
    const today = new Date();
    return `${today.getDate()}/${today.getMonth() + 1}/${today.getFullYear()}`;
  };

  const resetForm = () => {
    setFormName("");
    setFormQuantity(1);
    setFormUnitPrice("");
    setFormUnit("thùng");
    setFormDate("");
    setEditingId(null);
  };

  const resetExportForm = () => {
    setExportItem("");
    setExportQuantity(1);
    setExportDate("");
  };

  // Import goods handler
  const handleImport = () => {
    if (!formName || !formUnitPrice || !formDate) return;

    const newItem: GoodsItem = {
      id: Math.max(...goods.map((g) => g.id), 0) + 1,
      name: formName,
      importDate: formDate,
      exportDate: "",
      quantity: formQuantity,
      unit: formUnit,
      unitPrice: parseNumber(formUnitPrice),
      totalPrice: formQuantity * parseNumber(formUnitPrice),
    };

    setGoods([...goods, newItem]);
    resetForm();
    onSubPageChange("list");
  };

  // Export goods handler
  const handleExport = () => {
    if (!exportItem || !exportDate) return;

    setGoods(
      goods.map((item) => {
        if (item.name === exportItem) {
          const newQuantity = Math.max(0, item.quantity - exportQuantity);
          return {
            ...item,
            quantity: newQuantity,
            exportDate: exportDate,
            totalPrice: newQuantity * item.unitPrice,
          };
        }
        return item;
      }),
    );

    resetExportForm();
    onSubPageChange("list");
  };

  // Edit handlers
  const handleSelectForEdit = (item: GoodsItem) => {
    setEditingId(item.id);
    setFormName(item.name);
    setFormQuantity(item.quantity);
    setFormUnitPrice(formatNumber(item.unitPrice));
    setFormUnit(item.unit);
    setFormDate(item.importDate);
  };

  const handleSaveEdit = () => {
    if (!editingId || !formName || !formUnitPrice || !formDate) return;

    setGoods(
      goods.map((item) => {
        if (item.id === editingId) {
          const newUnitPrice = parseNumber(formUnitPrice);
          return {
            ...item,
            name: formName,
            quantity: formQuantity,
            unitPrice: newUnitPrice,
            unit: formUnit,
            importDate: formDate,
            totalPrice: formQuantity * newUnitPrice,
          };
        }
        return item;
      }),
    );

    resetForm();
    onSubPageChange("list");
  };

  // Delete handlers
  const handleDeleteClick = (id: number) => {
    setDeletingId(id);
    setDeleteDialogOpen(true);
  };

  const handleConfirmDelete = () => {
    if (deletingId) {
      setGoods(goods.filter((item) => item.id !== deletingId));
    }
    setDeleteDialogOpen(false);
    setDeletingId(null);
  };

  // Search handler
  const handleSearch = () => {
    const results = goods.filter((item) =>
      item.name.toLowerCase().includes(searchTerm.toLowerCase()),
    );
    setSearchResults(results);
    setHasSearched(true);
  };

  const renderGoodsTable = (data: GoodsItem[], showDeleteButton = false) => (
    <Table className="border">
      <TableHeader>
        <TableRow className="bg-secondary">
          <TableHead
            className="cursor-pointer border text-foreground font-medium bg-muted"
            onClick={() => handleSort("name")}
          >
            Tên <SortIcon field="name" />
          </TableHead>
          <TableHead
            className="cursor-pointer border text-foreground font-medium bg-muted"
            onClick={() => handleSort("importDate")}
          >
            Ngày Nhập <SortIcon field="importDate" />
          </TableHead>
          <TableHead
            className="cursor-pointer border text-foreground font-medium bg-muted"
            onClick={() => handleSort("exportDate")}
          >
            Ngày Xuất <SortIcon field="exportDate" />
          </TableHead>
          <TableHead
            className="cursor-pointer border text-foreground font-medium bg-muted"
            onClick={() => handleSort("quantity")}
          >
            Số lượng <SortIcon field="quantity" />
          </TableHead>
          <TableHead
            className="cursor-pointer border text-foreground font-medium bg-muted"
            onClick={() => handleSort("unit")}
          >
            Đơn vị <SortIcon field="unit" />
          </TableHead>
          <TableHead
            className="cursor-pointer border text-foreground font-medium bg-muted"
            onClick={() => handleSort("unitPrice")}
          >
            Đơn giá <SortIcon field="unitPrice" />
          </TableHead>
          <TableHead
            className="cursor-pointer border text-foreground font-medium bg-muted"
            onClick={() => handleSort("totalPrice")}
          >
            Tổng tiền <SortIcon field="totalPrice" />
          </TableHead>
          {showDeleteButton && (
            <TableHead className="border text-foreground font-medium bg-muted">
              Thao tác
            </TableHead>
          )}
        </TableRow>
      </TableHeader>
      <TableBody>
        {data.map((item) => (
          <TableRow key={item.id} className="hover:bg-muted/50">
            <TableCell className="border">{item.name}</TableCell>
            <TableCell className="border">{item.importDate}</TableCell>
            <TableCell className="border">{item.exportDate}</TableCell>
            <TableCell className="border">{item.quantity}</TableCell>
            <TableCell className="border">{item.unit}</TableCell>
            <TableCell className="border">
              {formatNumber(item.unitPrice)}
            </TableCell>
            <TableCell className="border">
              {formatNumber(item.totalPrice)}
            </TableCell>
            {showDeleteButton && (
              <TableCell className="border">
                <Button
                  variant="destructive"
                  size="sm"
                  onClick={() => handleDeleteClick(item.id)}
                >
                  Xóa
                </Button>
              </TableCell>
            )}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );

  const renderContent = () => {
    switch (subPage) {
      case "list":
        return (
          <fieldset className="border border-border p-4">
            <legend className="px-2 text-sm text-foreground">
              Danh sách hàng hóa
            </legend>
            {renderGoodsTable(sortedGoods)}
          </fieldset>
        );

      case "import":
        return (
          <fieldset className="border border-border p-6">
            <legend className="px-2 text-sm text-foreground">
              Nhập hàng hóa
            </legend>
            <div className="space-y-4">
              <div className="flex items-center gap-8">
                <div className="flex items-center gap-2">
                  <Label className="w-20 text-right">* Tên hàng:</Label>
                  <Input
                    value={formName}
                    onChange={(e) => setFormName(e.target.value)}
                    className="w-48"
                    placeholder="Nhập tên hàng"
                  />
                </div>
                <div className="flex items-center gap-2">
                  <Label className="w-20 text-right">* Số lượng:</Label>
                  <div className="flex items-center">
                    <Input
                      type="number"
                      value={formQuantity}
                      onChange={(e) =>
                        setFormQuantity(parseInt(e.target.value) || 1)
                      }
                      className="w-16 text-center"
                      min={1}
                    />
                    <div className="flex flex-col ml-1">
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-4 w-6 rounded-none bg-transparent"
                        onClick={() => setFormQuantity((q) => q + 1)}
                      >
                        <ChevronUp className="h-3 w-3" />
                      </Button>
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-4 w-6 rounded-none bg-transparent"
                        onClick={() =>
                          setFormQuantity((q) => Math.max(1, q - 1))
                        }
                      >
                        <ChevronDown className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-8">
                <div className="flex items-center gap-2">
                  <Label className="w-20 text-right">* Đơn giá:</Label>
                  <Input
                    value={formUnitPrice}
                    onChange={(e) => {
                      const val = e.target.value.replace(/\D/g, "");
                      setFormUnitPrice(val ? formatNumber(parseInt(val)) : "");
                    }}
                    className="w-48"
                    placeholder="0"
                  />
                </div>
                <div className="flex items-center gap-2">
                  <Label className="w-20 text-right">* Đơn vị:</Label>
                  <Select value={formUnit} onValueChange={setFormUnit}>
                    <SelectTrigger className="w-24">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {UNITS.map((unit) => (
                        <SelectItem key={unit} value={unit}>
                          {unit}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Label className="w-20 text-right">* Ngày nhập:</Label>
                <Input
                  value={formDate}
                  onChange={(e) => setFormDate(e.target.value)}
                  className="w-36"
                  placeholder="DD/MM/YYYY"
                />
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setFormDate(getTodayDate())}
                  title="Chọn ngày hôm nay"
                >
                  <Calendar className="h-4 w-4" />
                </Button>
              </div>

              <div className="flex justify-center gap-4 pt-4">
                <Button onClick={handleImport} className="w-28">
                  Đồng ý
                </Button>
                <Button
                  variant="outline"
                  onClick={() => {
                    resetForm();
                    onSubPageChange("list");
                  }}
                  className="w-28"
                >
                  Hủy
                </Button>
              </div>
            </div>
          </fieldset>
        );

      case "export":
        return (
          <fieldset className="border border-border p-6">
            <legend className="px-2 text-sm text-foreground">
              Xuất hàng hóa
            </legend>
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <Label className="w-20 text-right">Tên hàng:</Label>
                <Select value={exportItem} onValueChange={setExportItem}>
                  <SelectTrigger className="w-48">
                    <SelectValue placeholder="Chọn hàng" />
                  </SelectTrigger>
                  <SelectContent>
                    {goods
                      .filter((g) => g.quantity > 0)
                      .map((item) => (
                        <SelectItem key={item.id} value={item.name}>
                          {item.name}
                        </SelectItem>
                      ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-center gap-2">
                <Label className="w-20 text-right">Số lượng:</Label>
                <div className="flex items-center">
                  <Input
                    type="number"
                    value={exportQuantity}
                    onChange={(e) =>
                      setExportQuantity(parseInt(e.target.value) || 1)
                    }
                    className="w-16 text-center"
                    min={1}
                  />
                  <div className="flex flex-col ml-1">
                    <Button
                      variant="outline"
                      size="icon"
                      className="h-4 w-6 rounded-none bg-transparent"
                      onClick={() => setExportQuantity((q) => q + 1)}
                    >
                      <ChevronUp className="h-3 w-3" />
                    </Button>
                    <Button
                      variant="outline"
                      size="icon"
                      className="h-4 w-6 rounded-none bg-transparent"
                      onClick={() =>
                        setExportQuantity((q) => Math.max(1, q - 1))
                      }
                    >
                      <ChevronDown className="h-3 w-3" />
                    </Button>
                  </div>
                </div>
                <span className="text-sm text-muted-foreground">
                  ({goods.find((g) => g.name === exportItem)?.unit || "thùng"})
                </span>
              </div>

              <div className="flex items-center gap-2">
                <Label className="w-20 text-right">Ngày xuất:</Label>
                <Input
                  value={exportDate}
                  onChange={(e) => setExportDate(e.target.value)}
                  className="w-36"
                  placeholder="DD/MM/YYYY"
                />
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setExportDate(getTodayDate())}
                  title="Chọn ngày hôm nay"
                >
                  <Calendar className="h-4 w-4" />
                </Button>
              </div>

              <div className="flex justify-center gap-4 pt-4">
                <Button onClick={handleExport} className="w-28">
                  Đồng ý
                </Button>
                <Button
                  variant="outline"
                  onClick={() => {
                    resetExportForm();
                    onSubPageChange("list");
                  }}
                  className="w-28"
                >
                  Hủy
                </Button>
              </div>
            </div>
          </fieldset>
        );

      case "edit":
        if (!editingId) {
          return (
            <fieldset className="border border-border p-4">
              <legend className="px-2 text-sm text-foreground">
                Chỉnh sửa hàng hóa
              </legend>
              <p className="mb-4 text-sm text-muted-foreground">
                Chọn hàng hóa cần chỉnh sửa:
              </p>
              <Table className="border">
                <TableHeader>
                  <TableRow className="bg-secondary">
                    <TableHead className="border text-foreground font-medium bg-muted">
                      Tên
                    </TableHead>
                    <TableHead className="border text-foreground font-medium bg-muted">
                      Số lượng
                    </TableHead>
                    <TableHead className="border text-foreground font-medium bg-muted">
                      Đơn vị
                    </TableHead>
                    <TableHead className="border text-foreground font-medium bg-muted">
                      Đơn giá
                    </TableHead>
                    <TableHead className="border text-foreground font-medium bg-muted">
                      Thao tác
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {goods.map((item) => (
                    <TableRow key={item.id} className="hover:bg-muted/50">
                      <TableCell className="border">{item.name}</TableCell>
                      <TableCell className="border">{item.quantity}</TableCell>
                      <TableCell className="border">{item.unit}</TableCell>
                      <TableCell className="border">
                        {formatNumber(item.unitPrice)}
                      </TableCell>
                      <TableCell className="border">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleSelectForEdit(item)}
                        >
                          Sửa
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </fieldset>
          );
        }

        return (
          <fieldset className="border border-border p-6">
            <legend className="px-2 text-sm text-foreground">
              Chỉnh sửa hàng hóa
            </legend>
            <div className="space-y-4">
              <div className="flex items-center gap-8">
                <div className="flex items-center gap-2">
                  <Label className="w-20 text-right">Tên hàng:</Label>
                  <Input
                    value={formName}
                    onChange={(e) => setFormName(e.target.value)}
                    className="w-48"
                  />
                </div>
                <div className="flex items-center gap-2">
                  <Label className="w-20 text-right">Số lượng:</Label>
                  <div className="flex items-center">
                    <Input
                      type="number"
                      value={formQuantity}
                      onChange={(e) =>
                        setFormQuantity(parseInt(e.target.value) || 1)
                      }
                      className="w-16 text-center"
                      min={1}
                    />
                    <div className="flex flex-col ml-1">
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-4 w-6 rounded-none bg-transparent"
                        onClick={() => setFormQuantity((q) => q + 1)}
                      >
                        <ChevronUp className="h-3 w-3" />
                      </Button>
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-4 w-6 rounded-none bg-transparent"
                        onClick={() =>
                          setFormQuantity((q) => Math.max(1, q - 1))
                        }
                      >
                        <ChevronDown className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-8">
                <div className="flex items-center gap-2">
                  <Label className="w-20 text-right">Đơn giá:</Label>
                  <Input
                    value={formUnitPrice}
                    onChange={(e) => {
                      const val = e.target.value.replace(/\D/g, "");
                      setFormUnitPrice(val ? formatNumber(parseInt(val)) : "");
                    }}
                    className="w-48"
                  />
                </div>
                <div className="flex items-center gap-2">
                  <Label className="w-20 text-right">Đơn vị:</Label>
                  <Select value={formUnit} onValueChange={setFormUnit}>
                    <SelectTrigger className="w-24">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {UNITS.map((unit) => (
                        <SelectItem key={unit} value={unit}>
                          {unit}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Label className="w-20 text-right">Ngày nhập:</Label>
                <Input
                  value={formDate}
                  onChange={(e) => setFormDate(e.target.value)}
                  className="w-36"
                />
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setFormDate(getTodayDate())}
                  title="Chọn ngày hôm nay"
                >
                  <Calendar className="h-4 w-4" />
                </Button>
              </div>

              <div className="flex justify-center gap-4 pt-4">
                <Button onClick={handleSaveEdit} className="w-28">
                  Lưu
                </Button>
                <Button
                  variant="outline"
                  onClick={() => {
                    resetForm();
                    onSubPageChange("list");
                  }}
                  className="w-28"
                >
                  Hủy
                </Button>
              </div>
            </div>
          </fieldset>
        );

      case "delete":
        return (
          <>
            <fieldset className="border border-border p-4">
              <legend className="px-2 text-sm text-foreground">
                Xóa hàng hóa
              </legend>
              {renderGoodsTable(sortedGoods, true)}
            </fieldset>

            <Dialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
              <DialogContent className="sm:max-w-md">
                <DialogHeader>
                  <DialogTitle className="text-center">
                    Xác nhận xóa
                  </DialogTitle>
                  <DialogDescription className="text-center pt-4 text-base">
                    Bạn có muốn xóa bản ghi này hay không?
                  </DialogDescription>
                </DialogHeader>
                <DialogFooter className="sm:justify-center gap-4 pt-4">
                  <Button onClick={handleConfirmDelete} className="w-24">
                    Có
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => setDeleteDialogOpen(false)}
                    className="w-24"
                  >
                    Không
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </>
        );

      case "search":
        return (
          <fieldset className="border border-border p-4">
            <legend className="px-2 text-sm text-foreground">
              Tìm kiếm hàng hóa
            </legend>
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                    placeholder="Nhập tên hàng cần tìm..."
                    onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                  />
                </div>
                <Button onClick={handleSearch} className="gap-2">
                  <ArrowRight className="h-4 w-4" />
                  Tìm kiếm
                </Button>
              </div>

              {hasSearched && (
                <div>
                  <p className="text-sm font-medium mb-2">Kết quả:</p>
                  {searchResults.length > 0 ? (
                    renderGoodsTable(searchResults)
                  ) : (
                    <p className="text-sm text-muted-foreground">
                      Không tìm thấy kết quả phù hợp.
                    </p>
                  )}
                </div>
              )}
            </div>
          </fieldset>
        );

      default:
        return null;
    }
  };

  return <div className="h-full p-4">{renderContent()}</div>;
}
