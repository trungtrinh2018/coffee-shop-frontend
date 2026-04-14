"use client"

import { cn } from "@/lib/utils"
import { useAuth, UserRole } from "@/lib/auth-context"

interface SubMenuItem {
  id: string
  label: string
}

interface MenuItem {
  id: string
  label: string
  roles: UserRole[]
  subItems?: SubMenuItem[]
}

const MENU_ITEMS: MenuItem[] = [
  { id: "home", label: "Trang chủ", roles: ["admin", "employee"] },
  { id: "profile", label: "Trang cá nhân", roles: ["admin", "employee"] },
  { id: "employees", label: "Quản lý nhân viên", roles: ["admin"] },
  { id: "sales", label: "Quản lý bán hàng", roles: ["admin", "employee"] },
  {
    id: "equipment",
    label: "Quản lý trang thiết bị",
    roles: ["admin"],
    subItems: [
      { id: "equipment-list", label: "Xem danh sách thiết bị" },
      { id: "equipment-add", label: "Thêm thiết bị" },
      { id: "equipment-edit", label: "Chỉnh sửa thiết bị" },
      { id: "equipment-delete", label: "Xóa thiết bị" },
    ],
  },
  {
    id: "inventory",
    label: "Quản lý kho hàng",
    roles: ["admin"],
    subItems: [
      { id: "inventory-list", label: "Xem danh sách hàng" },
      { id: "inventory-import", label: "Nhập hàng hóa" },
      { id: "inventory-export", label: "Xuất hàng hóa" },
      { id: "inventory-edit", label: "Chỉnh sửa hàng hóa" },
      { id: "inventory-delete", label: "Xóa hàng hóa" },
      { id: "inventory-search", label: "Tìm kiếm hàng hóa" },
    ],
  },
  { id: "menu", label: "Quản lý thực đơn", roles: ["admin"] },
  {
    id: "marketing",
    label: "Quản lý Marketing",
    roles: ["admin"],
    subItems: [
      { id: "marketing-list", label: "Xem các khuyến mãi" },
      { id: "marketing-add", label: "Thêm khuyến mãi" },
      { id: "marketing-edit", label: "Sửa khuyến mãi" },
      { id: "marketing-delete", label: "Xóa khuyến mãi" },
    ],
  },
  {
    id: "budget",
    label: "Quản lý ngân sách",
    roles: ["admin"],
    subItems: [
      { id: "budget-view", label: "Xem thu chi" },
      { id: "budget-add", label: "Thêm chi tiêu" },
    ],
  },
  {
    id: "data",
    label: "Quản lý dữ liệu",
    roles: ["admin"],
    subItems: [
      { id: "data-backup", label: "Sao lưu dữ liệu" },
      { id: "data-restore", label: "Phục hồi dữ liệu" },
    ],
  },
  { id: "reports", label: "Thống kê, báo cáo", roles: ["admin"] },
]

interface SidebarProps {
  activeItem: string
  onItemClick: (id: string) => void
}

export function Sidebar({ activeItem, onItemClick }: SidebarProps) {
  const { user } = useAuth()

  const visibleItems = MENU_ITEMS.filter(
    (item) => user && item.roles.includes(user.role)
  )

  const isEquipmentActive = activeItem.startsWith("equipment")
  const isInventoryActive = activeItem.startsWith("inventory")
  const isMarketingActive = activeItem.startsWith("marketing")
  const isBudgetActive = activeItem.startsWith("budget")
  const isDataActive = activeItem.startsWith("data")

  return (
    <aside className="w-52 bg-background border-r flex flex-col h-full">
      <nav className="flex-1 overflow-y-auto">
        <ul className="divide-y divide-border">
          {visibleItems.map((item) => (
            <li key={item.id}>
              <button
                onClick={() => onItemClick(item.id)}
                className={cn(
                  "w-full text-left px-4 py-2 text-sm transition-colors",
                  (activeItem === item.id || 
                    (item.id === "equipment" && isEquipmentActive) || 
                    (item.id === "inventory" && isInventoryActive) ||
                    (item.id === "marketing" && isMarketingActive) ||
                    (item.id === "budget" && isBudgetActive) ||
                    (item.id === "data" && isDataActive))
                    ? "bg-secondary text-foreground font-medium bg-muted"
                    : "text-foreground hover:bg-muted"
                )}
              >
                {item.label}
              </button>
              {item.subItems && (
                (item.id === "equipment" && isEquipmentActive) || 
                (item.id === "inventory" && isInventoryActive) ||
                (item.id === "marketing" && isMarketingActive) ||
                (item.id === "budget" && isBudgetActive) ||
                (item.id === "data" && isDataActive)
              ) && (
                <ul className="border-t">
                  {item.subItems.map((subItem) => (
                    <li key={subItem.id}>
                      <button
                        onClick={() => onItemClick(subItem.id)}
                        className={cn(
                          "w-full text-left pl-6 pr-4 py-2 text-sm transition-colors",
                          activeItem === subItem.id
                            ? "bg-muted text-foreground font-medium bg-muted"
                            : "text-foreground hover:bg-muted"
                        )}
                      >
                        {subItem.label}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      </nav>

      <div className="border-t p-2">
        <button className="w-full bg-muted hover:bg-muted/80 text-foreground py-2 px-4 text-sm rounded transition-colors">
          Giới thiệu
        </button>
      </div>
    </aside>
  )
}
