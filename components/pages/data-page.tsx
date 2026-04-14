"use client"

import { useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

type SubPage = "backup" | "restore"

interface DataPageProps {
  subPage: SubPage
  onSubPageChange: (subPage: SubPage) => void
}

export function DataPage({ subPage, onSubPageChange }: DataPageProps) {
  const [backupPath, setBackupPath] = useState("C:/luu caphe/")
  const [restorePath, setRestorePath] = useState("C:/luu caphe/phuchoi1.pcf")
  const [showBackupSuccess, setShowBackupSuccess] = useState(false)
  const [showRestoreSuccess, setShowRestoreSuccess] = useState(false)

  const backupInputRef = useRef<HTMLInputElement>(null)
  const restoreInputRef = useRef<HTMLInputElement>(null)

  const handleBackup = () => {
    if (!backupPath.trim()) {
      alert("Vui lòng chọn nơi lưu trữ file")
      return
    }
    // Simulate backup process
    setShowBackupSuccess(true)
    setTimeout(() => {
      setShowBackupSuccess(false)
    }, 3000)
  }

  const handleRestore = () => {
    if (!restorePath.trim()) {
      alert("Vui lòng chọn file phục hồi")
      return
    }
    // Simulate restore process
    setShowRestoreSuccess(true)
    setTimeout(() => {
      setShowRestoreSuccess(false)
    }, 3000)
  }

  const handleBrowseBackup = () => {
    // In a real app, this would open a file dialog
    // For demo, we'll just update the path
    const newPath = prompt("Nhập đường dẫn lưu trữ:", backupPath)
    if (newPath) {
      setBackupPath(newPath)
    }
  }

  const handleBrowseRestore = () => {
    // In a real app, this would open a file dialog
    // For demo, we'll just update the path
    const newPath = prompt("Nhập đường dẫn file phục hồi:", restorePath)
    if (newPath) {
      setRestorePath(newPath)
    }
  }

  const renderContent = () => {
    switch (subPage) {
      case "backup":
        return (
          <fieldset className="border border-border p-6 bg-secondary min-h-[300px]">
            <legend className="px-2 text-sm font-medium bg-background">Sao lưu dữ liệu</legend>

            <div className="flex flex-col items-center justify-center h-full space-y-8 py-8">
              <div className="flex items-center gap-4">
                <Label className="whitespace-nowrap">Chọn nơi lưu trữ file:</Label>
                <Input
                  value={backupPath}
                  onChange={(e) => setBackupPath(e.target.value)}
                  className="w-64 bg-background"
                />
                <Button variant="outline" onClick={handleBrowseBackup} className="bg-background">
                  Duyệt....
                </Button>
              </div>

              <div className="flex gap-4">
                <Button variant="outline" onClick={handleBackup} className="w-24 bg-background">
                  Sao lưu
                </Button>
                <Button
                  variant="outline"
                  onClick={() => setBackupPath("C:/luu caphe/")}
                  className="w-24 bg-background"
                >
                  Hủy
                </Button>
              </div>

              {showBackupSuccess && (
                <div className="p-4 border border-green-500 bg-green-50 text-green-700 rounded">
                  Sao lưu dữ liệu thành công! File đã được lưu tại: {backupPath}backup_{new Date().toISOString().split("T")[0]}.pcf
                </div>
              )}
            </div>
          </fieldset>
        )

      case "restore":
        return (
          <fieldset className="border border-border p-6 bg-secondary min-h-[300px]">
            <legend className="px-2 text-sm font-medium bg-background">Phục hồi dữ liệu</legend>

            <div className="flex flex-col items-center justify-center h-full space-y-8 py-8">
              <div className="flex items-center gap-4">
                <Label className="whitespace-nowrap">Chọn file phục hồi:</Label>
                <Input
                  value={restorePath}
                  onChange={(e) => setRestorePath(e.target.value)}
                  className="w-64 bg-background"
                />
                <Button variant="outline" onClick={handleBrowseRestore} className="bg-background">
                  Duyệt....
                </Button>
              </div>

              <div className="flex gap-4">
                <Button variant="outline" onClick={handleRestore} className="w-24 bg-background">
                  Phục hồi
                </Button>
                <Button
                  variant="outline"
                  onClick={() => setRestorePath("C:/luu caphe/phuchoi1.pcf")}
                  className="w-24 bg-background"
                >
                  Hủy
                </Button>
              </div>

              {showRestoreSuccess && (
                <div className="p-4 border border-green-500 bg-green-50 text-green-700 rounded">
                  Phục hồi dữ liệu thành công từ file: {restorePath}
                </div>
              )}
            </div>
          </fieldset>
        )

      default:
        return null
    }
  }

  return <div className="p-4">{renderContent()}</div>
}
