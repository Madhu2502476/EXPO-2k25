"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Plus, Trash2, Tag } from "lucide-react"
import type { Category } from "@/app/page"

interface CategoryManagerProps {
  categories: Category[]
  onAdd: (category: Omit<Category, "id">) => void
  onDelete: (id: string) => void
}

const colorOptions = [
  "bg-chart-1",
  "bg-chart-2",
  "bg-chart-3",
  "bg-chart-4",
  "bg-chart-5",
  "bg-red-500",
  "bg-orange-500",
  "bg-yellow-500",
  "bg-green-500",
  "bg-blue-500",
  "bg-purple-500",
  "bg-pink-500",
]

const emojiOptions = ["🍽️", "🚗", "🛍️", "🎬", "⚡", "🏠", "💊", "📚", "🎯", "✈️", "🎵", "💰"]

export function CategoryManager({ categories, onAdd, onDelete }: CategoryManagerProps) {
  const [name, setName] = useState("")
  const [selectedColor, setSelectedColor] = useState(colorOptions[0])
  const [selectedIcon, setSelectedIcon] = useState(emojiOptions[0])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!name.trim()) return

    onAdd({
      name: name.trim(),
      color: selectedColor,
      icon: selectedIcon,
    })

    // Reset form
    setName("")
    setSelectedColor(colorOptions[0])
    setSelectedIcon(emojiOptions[0])
  }

  return (
    <div className="space-y-6">
      {/* Add Category Form */}
      <Card>
        <CardContent className="p-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="categoryName" className="text-sm font-medium">
                Category Name
              </Label>
              <Input
                id="categoryName"
                placeholder="Enter category name..."
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="text-sm font-medium">Color</Label>
                <div className="grid grid-cols-6 gap-2">
                  {colorOptions.map((color) => (
                    <button
                      key={color}
                      type="button"
                      className={`w-8 h-8 rounded-lg ${color} border-2 transition-all ${
                        selectedColor === color ? "border-primary scale-110" : "border-transparent"
                      }`}
                      onClick={() => setSelectedColor(color)}
                    />
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <Label className="text-sm font-medium">Icon</Label>
                <div className="grid grid-cols-6 gap-2">
                  {emojiOptions.map((emoji) => (
                    <button
                      key={emoji}
                      type="button"
                      className={`w-8 h-8 rounded-lg border-2 flex items-center justify-center text-lg transition-all ${
                        selectedIcon === emoji
                          ? "border-primary bg-primary/10 scale-110"
                          : "border-border hover:border-primary/50"
                      }`}
                      onClick={() => setSelectedIcon(emoji)}
                    >
                      {emoji}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <Button type="submit" className="w-full">
              <Plus className="h-4 w-4 mr-2" />
              Add Category
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* Categories List */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <Tag className="h-5 w-5 text-muted-foreground" />
          <h3 className="text-lg font-medium">Your Categories</h3>
          <Badge variant="secondary">{categories.length}</Badge>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {categories.map((category) => (
            <Card key={category.id} className="transition-all hover:shadow-md">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-10 h-10 rounded-lg ${category.color} flex items-center justify-center text-white font-medium`}
                    >
                      {category.icon}
                    </div>
                    <div>
                      <p className="font-medium text-balance">{category.name}</p>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onDelete(category.id)}
                    className="text-destructive hover:text-destructive hover:bg-destructive/10"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
