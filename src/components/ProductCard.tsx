import Image from "next/image"
import Link from "next/link"
import { ShoppingCart } from "lucide-react"

import type { Product } from "@/lib/types"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Rating } from "@/components/Rating"

interface ProductCardProps {
  product: Product
  className?: string
}

export function ProductCard({ product, className }: ProductCardProps) {
  return (
    <Card className={cn("overflow-hidden transition-all hover:shadow-lg", className)}>
      <CardContent className="p-0">
        <Link href={`/products/${product.id}`} className="group block">
          <div className="aspect-square overflow-hidden">
            <Image
              src={product.image.src}
              alt={product.image.alt}
              width={600}
              height={600}
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              data-ai-hint={product.image.hint}
            />
          </div>
        </Link>
        <div className="p-4">
          <Link href={`/products/${product.id}`}>
            <h3 className="text-lg font-semibold leading-tight truncate">{product.name}</h3>
          </Link>
          <div className="mt-2 flex items-center gap-2">
            <Rating value={product.rating} />
            <span className="text-sm text-muted-foreground">({product.reviewCount})</span>
          </div>
          <div className="mt-4 flex items-center justify-between">
            <p className="text-xl font-bold text-primary">${product.price.toFixed(2)}</p>
            <Button size="icon" variant="outline">
              <ShoppingCart className="h-5 w-5" />
              <span className="sr-only">Add to cart</span>
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
