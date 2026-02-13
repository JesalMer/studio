import { ShieldCheck, Truck } from "lucide-react";
import type { Product } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Rating } from "@/components/Rating";
import { QuantityStepper } from "@/components/QuantityStepper";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";

interface ProductInfoProps {
  product: Product;
}

export function ProductInfo({ product }: ProductInfoProps) {
  return (
    <div>
      <h1 className="text-3xl font-bold tracking-tight lg:text-4xl">
        {product.name}
      </h1>
      <div className="mt-3 flex items-center gap-4">
        <p className="text-3xl font-bold text-primary">${product.price.toFixed(2)}</p>
        <div className="flex items-center">
          <Rating value={product.rating} />
          <span className="ml-2 text-sm text-muted-foreground">
            {product.reviewCount} reviews
          </span>
        </div>
      </div>
      <p className="mt-6 text-base text-muted-foreground">
        {product.description}
      </p>

      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
        {product.details?.sizes && (
          <div>
            <label className="text-sm font-medium">Size</label>
            <Select>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Select a size" />
              </SelectTrigger>
              <SelectContent>
                {product.details.sizes.map((size) => (
                  <SelectItem key={size} value={size}>
                    {size}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        )}
        {product.details?.colors && (
          <div>
            <label className="text-sm font-medium">Color</label>
            <Select>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Select a color" />
              </SelectTrigger>
              <SelectContent>
                {product.details.colors.map((color) => (
                  <SelectItem key={color} value={color}>
                    {color}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        )}
      </div>

      <div className="mt-8">
        <label className="text-sm font-medium">Quantity</label>
        <QuantityStepper className="mt-2" />
      </div>

      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Button size="lg">Add to Cart</Button>
        <Button size="lg" variant="outline" className="border-accent text-accent hover:bg-accent hover:text-accent-foreground">
          Buy Now
        </Button>
      </div>

      <Separator className="my-8" />

      <div className="space-y-4 text-sm text-muted-foreground">
        <div className="flex items-center gap-3">
          <Truck className="h-6 w-6 text-primary" />
          <div>
            <h4 className="font-semibold text-foreground">Free Shipping</h4>
            <p>On all orders over $50.</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <ShieldCheck className="h-6 w-6 text-primary" />
          <div>
            <h4 className="font-semibold text-foreground">30-Day Return Policy</h4>
            <p>Not satisfied? Return it for a full refund.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
