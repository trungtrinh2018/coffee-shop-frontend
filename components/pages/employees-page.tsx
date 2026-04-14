"use client";

import React from "react";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface Employee {
  id: string;
  username: string;
  fullName: string;
  phone: string;
  position: string;
  startDate: string;
  status: "active" | "inactive";
}

const INITIAL_EMPLOYEES: Employee[] = [
  {
    id: "1",
    username: "admin",
    fullName: "Nguyễn Văn A",
    phone: "0901234567",
    position: "Quản lý",
    startDate: "2023-01-15",
    status: "active",
  },
];

export function EmployeesPage() {
  const [employees, setEmployees] = useState<Employee[]>(INITIAL_EMPLOYEES);
  const [searchTerm, setSearchTerm] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState<Employee | null>(null);

  const [formData, setFormData] = useState({
    username: "",
    fullName: "",
    phone: "",
    position: "",
    startDate: "",
  });

  const filteredEmployees = employees.filter(
    (emp) =>
      emp.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      emp.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
      emp.position.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (editingEmployee) {
      setEmployees((prev) =>
        prev.map((emp) =>
          emp.id === editingEmployee.id ? { ...emp, ...formData } : emp,
        ),
      );
    } else {
      const newEmployee: Employee = {
        id: Date.now().toString(),
        ...formData,
        status: "active",
      };
      setEmployees((prev) => [...prev, newEmployee]);
    }

    resetForm();
  };

  const resetForm = () => {
    setFormData({
      username: "",
      fullName: "",
      phone: "",
      position: "",
      startDate: "",
    });
    setShowForm(false);
    setEditingEmployee(null);
  };

  const handleEdit = (employee: Employee) => {
    setEditingEmployee(employee);
    setFormData({
      username: employee.username,
      fullName: employee.fullName,
      phone: employee.phone,
      position: employee.position,
      startDate: employee.startDate,
    });
    setShowForm(true);
  };

  const toggleStatus = (id: string) => {
    setEmployees((prev) =>
      prev.map((emp) =>
        emp.id === id
          ? {
              ...emp,
              status: emp.status === "active" ? "inactive" : "active",
            }
          : emp,
      ),
    );
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row gap-4 justify-between">
        <Input
          placeholder="Tìm kiếm nhân viên..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="max-w-sm"
        />
        <Button onClick={() => setShowForm(true)}>Thêm nhân viên</Button>
      </div>

      {showForm && (
        <Card>
          <CardHeader>
            <CardTitle>
              {editingEmployee
                ? "Sửa thông tin nhân viên"
                : "Thêm nhân viên mới"}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form
              onSubmit={handleSubmit}
              className="grid grid-cols-1 md:grid-cols-2 gap-4"
            >
              <div className="space-y-2">
                <Label htmlFor="username">Tên đăng nhập</Label>
                <Input
                  id="username"
                  value={formData.username}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      username: e.target.value,
                    }))
                  }
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="fullName">Họ và tên</Label>
                <Input
                  id="fullName"
                  value={formData.fullName}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      fullName: e.target.value,
                    }))
                  }
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Số điện thoại</Label>
                <Input
                  id="phone"
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, phone: e.target.value }))
                  }
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="position">Chức vụ</Label>
                <Input
                  id="position"
                  value={formData.position}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      position: e.target.value,
                    }))
                  }
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="startDate">Ngày vào làm</Label>
                <Input
                  id="startDate"
                  type="date"
                  value={formData.startDate}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      startDate: e.target.value,
                    }))
                  }
                  required
                />
              </div>
              <div className="flex items-end gap-2">
                <Button type="submit">
                  {editingEmployee ? "Cập nhật" : "Thêm"}
                </Button>
                <Button type="button" variant="outline" onClick={resetForm}>
                  Hủy
                </Button>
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
                  <th className="px-4 py-3 text-left text-sm font-medium">
                    Mã NV
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-medium">
                    Tên đăng nhập
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-medium">
                    Họ và tên
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-medium">
                    SĐT
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-medium">
                    Chức vụ
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-medium">
                    Ngày vào làm
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-medium">
                    Trạng thái
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-medium">
                    Thao tác
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {filteredEmployees.map((emp) => (
                  <tr key={emp.id} className="hover:bg-muted/50">
                    <td className="px-4 py-3 text-sm">{emp.id}</td>
                    <td className="px-4 py-3 text-sm">{emp.username}</td>
                    <td className="px-4 py-3 text-sm font-medium">
                      {emp.fullName}
                    </td>
                    <td className="px-4 py-3 text-sm">{emp.phone}</td>
                    <td className="px-4 py-3 text-sm">{emp.position}</td>
                    <td className="px-4 py-3 text-sm">{emp.startDate}</td>
                    <td className="px-4 py-3 text-sm">
                      <span
                        className={`px-2 py-1 rounded text-xs font-medium ${
                          emp.status === "active"
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-700"
                        }`}
                      >
                        {emp.status === "active" ? "Đang làm" : "Nghỉ việc"}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-sm">
                      <div className="flex gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleEdit(emp)}
                        >
                          Sửa
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => toggleStatus(emp.id)}
                        >
                          {emp.status === "active" ? "Nghỉ" : "Kích hoạt"}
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
  );
}
