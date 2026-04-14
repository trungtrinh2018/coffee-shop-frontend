"use client";

import { useState } from "react";
import { AuthProvider, useAuth } from "@/lib/auth-context";
import { LoginForm } from "@/components/login-form";
import { DashboardLayout } from "@/components/dashboard-layout";
import { HomePage } from "@/components/pages/home-page";
import { ProfilePage } from "@/components/pages/profile-page";
import { SalesPage } from "@/components/pages/sales-page";
import { EmployeesPage } from "@/components/pages/employees-page";
import { WarehousePage } from "@/components/pages/warehouse-page";
import { MenuPage } from "@/components/pages/menu-page";
import { ReportsPage } from "@/components/pages/reports-page";
import { PlaceholderPage } from "@/components/pages/placeholder-page";
import { EquipmentPage } from "@/components/pages/equipment-page";
import { MarketingPage } from "@/components/pages/marketing-page";
import { BudgetPage } from "@/components/pages/budget-page";
import { DataPage } from "@/components/pages/data-page";

const PAGE_TITLES: Record<string, string> = {
  home: "Trang chủ",
  profile: "Trang cá nhân",
  employees: "Quản lý nhân viên",
  sales: "Quản lý bán hàng",
  equipment: "Quản lý trang thiết bị",
  "equipment-list": "Quản lý trang thiết bị",
  "equipment-add": "Quản lý trang thiết bị",
  "equipment-edit": "Quản lý trang thiết bị",
  "equipment-delete": "Quản lý trang thiết bị",
  inventory: "Quản lý kho hàng",
  "inventory-list": "Quản lý kho hàng",
  "inventory-import": "Quản lý kho hàng",
  "inventory-export": "Quản lý kho hàng",
  "inventory-edit": "Quản lý kho hàng",
  "inventory-delete": "Quản lý kho hàng",
  "inventory-search": "Quản lý kho hàng",
  menu: "Quản lý thực đơn",
  marketing: "Quản lý Marketing",
  "marketing-list": "Quản lý Marketing",
  "marketing-add": "Quản lý Marketing",
  "marketing-edit": "Quản lý Marketing",
  "marketing-delete": "Quản lý Marketing",
  budget: "Quản lý ngân sách",
  "budget-view": "Quản lý ngân sách",
  "budget-add": "Quản lý ngân sách",
  data: "Quản lý dữ liệu",
  "data-backup": "Quản lý dữ liệu",
  "data-restore": "Quản lý dữ liệu",
  reports: "Thống kê, báo cáo",
};

function AppContent() {
  const { isAuthenticated, isLoadingAuth, user } = useAuth();
  const [activePage, setActivePage] = useState("home");

  const handleLoginSuccess = () => {
    setActivePage("home");
  };

  if (isLoadingAuth) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background text-muted-foreground">
        Đang khởi tạo phiên đăng nhập...
      </div>
    );
  }

  if (!isAuthenticated) {
    return <LoginForm onLoginSuccess={handleLoginSuccess} />;
  }

  const renderPage = () => {
    switch (activePage) {
      case "home":
        return <HomePage />;
      case "profile":
        return <ProfilePage />;
      case "sales":
        return <SalesPage />;
      case "employees":
        return user?.role === "admin" ? (
          <EmployeesPage />
        ) : (
          <PlaceholderPage
            title="Không có quyền truy cập"
            description="Bạn không có quyền truy cập trang này"
          />
        );
      case "inventory":
      case "inventory-list":
      case "inventory-import":
      case "inventory-export":
      case "inventory-edit":
      case "inventory-delete":
      case "inventory-search": {
        const inventorySubPageMap: Record<
          string,
          "list" | "import" | "export" | "edit" | "delete" | "search"
        > = {
          inventory: "list",
          "inventory-list": "list",
          "inventory-import": "import",
          "inventory-export": "export",
          "inventory-edit": "edit",
          "inventory-delete": "delete",
          "inventory-search": "search",
        };
        return (
          <WarehousePage
            subPage={inventorySubPageMap[activePage]}
            onSubPageChange={(subPage) => {
              const pageMap: Record<string, string> = {
                list: "inventory-list",
                import: "inventory-import",
                export: "inventory-export",
                edit: "inventory-edit",
                delete: "inventory-delete",
                search: "inventory-search",
              };
              setActivePage(pageMap[subPage]);
            }}
          />
        );
      }
      case "menu":
        return <MenuPage />;
      case "reports":
        return <ReportsPage />;
      case "equipment":
      case "equipment-list":
      case "equipment-add":
      case "equipment-edit":
      case "equipment-delete": {
        const subPageMap: Record<string, "list" | "add" | "edit" | "delete"> = {
          equipment: "list",
          "equipment-list": "list",
          "equipment-add": "add",
          "equipment-edit": "edit",
          "equipment-delete": "delete",
        };
        return (
          <EquipmentPage
            subPage={subPageMap[activePage]}
            onSubPageChange={(subPage) => {
              const pageMap: Record<string, string> = {
                list: "equipment-list",
                add: "equipment-add",
                edit: "equipment-edit",
                delete: "equipment-delete",
              };
              setActivePage(pageMap[subPage]);
            }}
          />
        );
      }
      case "marketing":
      case "marketing-list":
      case "marketing-add":
      case "marketing-edit":
      case "marketing-delete": {
        const marketingSubPageMap: Record<
          string,
          "list" | "add" | "edit" | "delete"
        > = {
          marketing: "list",
          "marketing-list": "list",
          "marketing-add": "add",
          "marketing-edit": "edit",
          "marketing-delete": "delete",
        };
        return (
          <MarketingPage
            subPage={marketingSubPageMap[activePage]}
            onSubPageChange={(subPage) => {
              const pageMap: Record<string, string> = {
                list: "marketing-list",
                add: "marketing-add",
                edit: "marketing-edit",
                delete: "marketing-delete",
              };
              setActivePage(pageMap[subPage]);
            }}
          />
        );
      }
      case "budget":
      case "budget-view":
      case "budget-add": {
        const budgetSubPageMap: Record<string, "view" | "add"> = {
          budget: "view",
          "budget-view": "view",
          "budget-add": "add",
        };
        return (
          <BudgetPage
            subPage={budgetSubPageMap[activePage]}
            onSubPageChange={(subPage) => {
              const pageMap: Record<string, string> = {
                view: "budget-view",
                add: "budget-add",
              };
              setActivePage(pageMap[subPage]);
            }}
          />
        );
      }
      case "data":
      case "data-backup":
      case "data-restore": {
        const dataSubPageMap: Record<string, "backup" | "restore"> = {
          data: "backup",
          "data-backup": "backup",
          "data-restore": "restore",
        };
        return (
          <DataPage
            subPage={dataSubPageMap[activePage]}
            onSubPageChange={(subPage) => {
              const pageMap: Record<string, string> = {
                backup: "data-backup",
                restore: "data-restore",
              };
              setActivePage(pageMap[subPage]);
            }}
          />
        );
      }
      default:
        return <HomePage />;
    }
  };

  return (
    <DashboardLayout
      activeItem={activePage}
      onItemClick={setActivePage}
      pageTitle={PAGE_TITLES[activePage] || "Trang chủ"}
    >
      {renderPage()}
    </DashboardLayout>
  );
}

export default function CafeManagementApp() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
