"use client"

import { useState } from "react"
import { Minus, Plus } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"

interface QuantityStepperProps {
  initialValue?: number
  onValueChange?: (value: number) => void
  className?: string
}

export function QuantityStepper({
  initialValue = 1,
  onValueChange,
  className,
}: QuantityStepperProps) {
  const [quantity, setQuantity] = useState(initialValue)

  const handleIncrement = () => {
    const newQuantity = quantity + 1
    setQuantity(newQuantity)
    onValueChange?.(newQuantity)
  }

  const handleDecrement = () => {
    if (quantity > 1) {
      const newQuantity = quantity - 1
      setQuantity(newQuantity)
      onValueChange?.(newQuantity)
    }
  }

  return (
    <div className={cn("flex items-center", className)}>
      <Button variant="outline" size="icon" className="h-8 w-8" onClick={handleDecrement}>
        <Minus className="h-4 w-4" />
      </Button>
      <Input
        type="text"
        value={quantity}
        readOnly
        className="h-8 w-12 text-center border-x-0 rounded-none focus-visible:ring-0"
      />
      <Button variant="outline" size="icon" className="h-8 w-8" onClick={handleIncrement}>
        <Plus className="h-4 w-4" />
      </Button>
    </div>
  )
}
