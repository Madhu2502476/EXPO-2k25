"use client"

import { useState } from "react"
import { ExpenseForm } from "@/components/expense-form"
import { ExpenseList } from "@/components/expense-list"
import { CategoryManager } from "@/components/category-manager"
import { ExpenseStats } from "@/components/expense-stats"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Wallet, TrendingUp, Plus, Settings } from "lucide-react"

export interface Category {
  id: string
  name: string
  color: string
  icon: string
}

export interface Expense {
  id: string
  amount: number
  description: string
  category: Category
  date: string
}

const defaultCategories: Category[] = [
  { id: "1", name: "Food & Dining", color: "bg-chart-1", icon: "🍽️" },
  { id: "2", name: "Transportation", color: "bg-chart-2", icon: "🚗" },
  { id: "3", name: "Shopping", color: "bg-chart-3", icon: "🛍️" },
  { id: "4", name: "Entertainment", color: "bg-chart-4", icon: "🎬" },
  { id: "5", name: "Bills & Utilities", color: "bg-chart-5", icon: "⚡" },
]

export default function ExpensesPage() {
  const [expenses, setExpenses] = useState<Expense[]>([])
  const [categories, setCategories] = useState<Category[]>(defaultCategories)

  const addExpense = (expense: Omit<Expense, "id">) => {
    const newExpense = {
      ...expense,
      id: Date.now().toString(),
    }
    setExpenses((prev) => [newExpense, ...prev])
  }

  const deleteExpense = (id: string) => {
    setExpenses((prev) => prev.filter((expense) => expense.id !== id))
  }

  const addCategory = (category: Omit<Category, "id">) => {
    const newCategory = {
      ...category,
      id: Date.now().toString(),
    }
    setCategories((prev) => [...prev, newCategory])
  }

  const deleteCategory = (id: string) => {
    setCategories((prev) => prev.filter((category) => category.id !== id))
    // Remove expenses with deleted category
    setExpenses((prev) => prev.filter((expense) => expense.category.id !== id))
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto p-6 max-w-7xl">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-primary/10 rounded-lg">
              <Wallet className="h-6 w-6 text-primary" />
            </div>
            <h1 className="text-3xl font-bold text-balance">Expense Manager</h1>
          </div>
          <p className="text-muted-foreground text-pretty">
            Track your expenses, manage categories, and gain insights into your spending habits.
          </p>
        </div>

        {/* Stats Overview */}
        <ExpenseStats expenses={expenses} />

        {/* Main Content */}
        <Tabs defaultValue="expenses" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3 lg:w-[400px]">
            <TabsTrigger value="expenses" className="flex items-center gap-2">
              <TrendingUp className="h-4 w-4" />
              Expenses
            </TabsTrigger>
            <TabsTrigger value="add" className="flex items-center gap-2">
              <Plus className="h-4 w-4" />
              Add Expense
            </TabsTrigger>
            <TabsTrigger value="categories" className="flex items-center gap-2">
              <Settings className="h-4 w-4" />
              Categories
            </TabsTrigger>
          </TabsList>

          <TabsContent value="expenses" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Recent Expenses</CardTitle>
                <CardDescription>View and manage your expense history</CardDescription>
              </CardHeader>
              <CardContent>
                <ExpenseList expenses={expenses} onDelete={deleteExpense} />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="add" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Add New Expense</CardTitle>
                <CardDescription>Record a new expense with category and description</CardDescription>
              </CardHeader>
              <CardContent>
                <ExpenseForm categories={categories} onSubmit={addExpense} />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="categories" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Manage Categories</CardTitle>
                <CardDescription>Create and organize your expense categories</CardDescription>
              </CardHeader>
              <CardContent>
                <CategoryManager categories={categories} onAdd={addCategory} onDelete={deleteCategory} />
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
