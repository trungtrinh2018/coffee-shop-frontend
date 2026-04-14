"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { ChevronUp, ChevronDown, Calendar } from "lucide-react"

interface Transaction {
  id: number
  date: string
  income: number
  expense: number
}

interface Expense {
  id: number
  date: string
  description: string
  amount: number
}

const INITIAL_TRANSACTIONS: Transaction[] = [
  { id: 1, date: "23/12/2014", income: 500000, expense: 1000000 },
  { id: 2, date: "24/12/2014", income: 1000000, expense: 200000 },
  { id: 3, date: "25/12/2014", income: 1500000, expense: 400000 },
]

const INITIAL_EXPENSES: Expense[] = [
  { id: 1, date: "23/12/2014", description: "Nộp thuế", amount: 1000000 },
  { id: 2, date: "24/12/2014", description: "Wifi", amount: 200000 },
  { id: 3, date: "30/12/2014", description: "Sửa đèn", amount: 20000 },
]

type SubPage = "view" | "add"
type SortField = "date" | "income" | "expense"
type SortDirection = "asc" | "desc"

interface BudgetPageProps {
  subPage: SubPage
  onSubPageChange: (subPage: SubPage) => void
}

export function BudgetPage({ subPage, onSubPageChange }: BudgetPageProps) {
  const [transactions] = useState<Transaction[]>(INITIAL_TRANSACTIONS)
  const [expenses, setExpenses] = useState<Expense[]>(INITIAL_EXPENSES)
  const [sortField, setSortField] = useState<SortField>("date")
  const [sortDirection, setSortDirection] = useState<SortDirection>("asc")

  // Date filter states
  const [fromDate, setFromDate] = useState("2014-12-23")
  const [toDate, setToDate] = useState("2014-12-25")
  const [filteredTransactions, setFilteredTransactions] = useState<Transaction[]>(transactions)

  // New expense form states
  const [newExpenses, setNewExpenses] = useState<Array<{ date: string; description: string; amount: string }>>([
    { date: "", description: "", amount: "" },
  ])

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc")
    } else {
      setSortField(field)
      setSortDirection("asc")
    }
  }

  const sortedTransactions = [...filteredTransactions].sort((a, b) => {
    let comparison = 0
    if (sortField === "date") {
      const dateA = a.date.split("/").reverse().join("")
      const dateB = b.date.split("/").reverse().join("")
      comparison = dateA.localeCompare(dateB)
    } else if (sortField === "income") {
      comparison = a.income - b.income
    } else if (sortField === "expense") {
      comparison = a.expense - b.expense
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

  const formatNumber = (num: number) => {
    return num.toLocaleString("vi-VN")
  }

  const formatDateForDisplay = (dateStr: string) => {
    if (!dateStr) return ""
    const date = new Date(dateStr)
    if (isNaN(date.getTime())) return dateStr
    return `${date.getDate()}/${date.getMonth() + 1}/${date.getFullYear()}`
  }

  const handleViewTransactions = () => {
    const from = new Date(fromDate)
    const to = new Date(toDate)

    const filtered = transactions.filter((t) => {
      const parts = t.date.split("/")
      const transDate = new Date(`${parts[2]}-${parts[1]}-${parts[0]}`)
      return transDate >= from && transDate <= to
    })

    setFilteredTransactions(filtered)
  }

  const totalIncome = sortedTransactions.reduce((sum, t) => sum + t.income, 0)
  const totalExpense = sortedTransactions.reduce((sum, t) => sum + t.expense, 0)

  const handleAddExpenseRow = () => {
    setNewExpenses([...newExpenses, { date: "", description: "", amount: "" }])
  }

  const handleExpenseChange = (index: number, field: string, value: string) => {
    const updated = [...newExpenses]
    updated[index] = { ...updated[index], [field]: value }
    setNewExpenses(updated)
  }

  const handleSaveExpenses = () => {
    const validExpenses = newExpenses.filter((e) => e.date && e.description && e.amount)
    if (validExpenses.length === 0) {
      alert("Vui lòng nhập ít nhất một chi tiêu hợp lệ")
      return
    }

    const newItems: Expense[] = validExpenses.map((e, index) => ({
      id: Math.max(...expenses.map((exp) => exp.id), 0) + index + 1,
      date: formatDateForDisplay(e.date),
      description: e.description,
      amount: Number.parseInt(e.amount.replace(/\./g, "")) || 0,
    }))

    setExpenses([...expenses, ...newItems])
    setNewExpenses([{ date: "", description: "", amount: "" }])
    onSubPageChange("view")
  }

  const setTodayDate = (field: "fromDate" | "toDate") => {
    const today = new Date().toISOString().split("T")[0]
    if (field === "fromDate") {
      setFromDate(today)
    } else {
      setToDate(today)
    }
  }

  const renderContent = () => {
    switch (subPage) {
      case "view":
        return (
          <fieldset className="border border-border p-4">
            <legend className="px-2 text-sm font-medium">Xem thu chi</legend>

            <div className="flex items-center gap-4 mb-6">
              <Label>Từ ngày</Label>
              <div className="flex gap-1">
                <Input
                  type="date"
                  value={fromDate}
                  onChange={(e) => setFromDate(e.target.value)}
                  className="w-36"
                />
                <Button variant="outline" size="icon" onClick={() => setTodayDate("fromDate")}>
                  <Calendar className="h-4 w-4" />
                </Button>
              </div>
              <Label>đến ngày</Label>
              <div className="flex gap-1">
                <Input type="date" value={toDate} onChange={(e) => setToDate(e.target.value)} className="w-36" />
                <Button variant="outline" size="icon" onClick={() => setTodayDate("toDate")}>
                  <Calendar className="h-4 w-4" />
                </Button>
              </div>
              <Button variant="outline" onClick={handleViewTransactions}>
                Xem
              </Button>
            </div>

            <table className="w-full border-collapse border border-border">
              <thead>
                <tr className="bg-muted">
                  <th
                    className="border border-border px-4 py-2 text-left cursor-pointer hover:bg-muted/80"
                    onClick={() => handleSort("date")}
                  >
                    <span className="flex items-center">
                      Ngày
                      <SortIcon field="date" />
                    </span>
                  </th>
                  <th
                    className="border border-border px-4 py-2 text-left cursor-pointer hover:bg-muted/80"
                    onClick={() => handleSort("income")}
                  >
                    <span className="flex items-center">
                      Thu
                      <SortIcon field="income" />
                    </span>
                  </th>
                  <th
                    className="border border-border px-4 py-2 text-left cursor-pointer hover:bg-muted/80"
                    onClick={() => handleSort("expense")}
                  >
                    <span className="flex items-center">
                      Chi
                      <SortIcon field="expense" />
                    </span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {sortedTransactions.map((transaction) => (
                  <tr key={transaction.id} className="hover:bg-muted/50">
                    <td className="border border-border px-4 py-2">{transaction.date}</td>
                    <td className="border border-border px-4 py-2">{formatNumber(transaction.income)}</td>
                    <td className="border border-border px-4 py-2">{formatNumber(transaction.expense)}</td>
                  </tr>
                ))}
                <tr className="font-bold bg-muted/30">
                  <td className="border border-border px-4 py-2">Tổng</td>
                  <td className="border border-border px-4 py-2">{formatNumber(totalIncome)}</td>
                  <td className="border border-border px-4 py-2">{formatNumber(totalExpense)}</td>
                </tr>
              </tbody>
            </table>
          </fieldset>
        )

      case "add":
        return (
          <fieldset className="border border-border p-4">
            <legend className="px-2 text-sm font-medium">Thêm chi tiêu</legend>

            <table className="w-full border-collapse border border-border mb-4">
              <thead>
                <tr className="bg-muted">
                  <th className="border border-border px-4 py-2 text-left">Ngày</th>
                  <th className="border border-border px-4 py-2 text-left">Khoản chi</th>
                  <th className="border border-border px-4 py-2 text-left">Số tiền</th>
                </tr>
              </thead>
              <tbody>
                {expenses.map((expense) => (
                  <tr key={expense.id} className="hover:bg-muted/50">
                    <td className="border border-border px-4 py-2">{expense.date}</td>
                    <td className="border border-border px-4 py-2">{expense.description}</td>
                    <td className="border border-border px-4 py-2">{formatNumber(expense.amount)}</td>
                  </tr>
                ))}
                {newExpenses.map((expense, index) => (
                  <tr key={`new-${index}`}>
                    <td className="border border-border px-2 py-1">
                      <Input
                        type="date"
                        value={expense.date}
                        onChange={(e) => handleExpenseChange(index, "date", e.target.value)}
                        placeholder="<thêm>"
                        className="h-8"
                      />
                    </td>
                    <td className="border border-border px-2 py-1">
                      <Input
                        value={expense.description}
                        onChange={(e) => handleExpenseChange(index, "description", e.target.value)}
                        placeholder="<thêm>"
                        className="h-8"
                      />
                    </td>
                    <td className="border border-border px-2 py-1">
                      <Input
                        value={expense.amount}
                        onChange={(e) => handleExpenseChange(index, "amount", e.target.value)}
                        placeholder="<thêm>"
                        className="h-8"
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="flex justify-center gap-2 mb-4">
              <Button variant="outline" size="sm" onClick={handleAddExpenseRow}>
                Thêm dòng mới
              </Button>
            </div>

            <div className="flex justify-center gap-4">
              <Button variant="outline" onClick={handleSaveExpenses}>
                Lưu
              </Button>
              <Button
                variant="outline"
                onClick={() => {
                  setNewExpenses([{ date: "", description: "", amount: "" }])
                  onSubPageChange("view")
                }}
              >
                Hủy
              </Button>
            </div>
          </fieldset>
        )

      default:
        return null
    }
  }

  return <div className="p-4">{renderContent()}</div>
}
