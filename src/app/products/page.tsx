"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { products as allProducts } from "@/lib/data";
import { FilterPanel } from "@/components/pages/products/FilterPanel";
import { ProductGrid } from "@/components/pages/products/ProductGrid";
import type { Product } from "@/lib/types";

export default function ProductsPage() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category");

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategories, setSelectedCategories] = useState<string[]>(
    initialCategory ? [initialCategory] : []
  );
  const [priceRange, setPriceRange] = useState<[number]>([500]);
  const [rating, setRating] = useState<number>(0);
  const [sortBy, setSortBy] = useState("popular");

  const filteredProducts = allProducts
    .filter((product) =>
      product.name.toLowerCase().includes(searchQuery.toLowerCase())
    )
    .filter(
      (product) =>
        selectedCategories.length === 0 ||
        selectedCategories.includes(product.category)
    )
    .filter((product) => product.price <= priceRange[0])
    .filter((product) => product.rating >= rating)
    .sort((a, b) => {
      switch (sortBy) {
        case "price-asc":
          return a.price - b.price;
        case "price-desc":
          return b.price - a.price;
        case "newest":
          return parseInt(b.id) - parseInt(a.id);
        case "popular":
        default:
          return b.reviewCount - a.reviewCount;
      }
    });

  return (
    <div className="container py-8">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-4">
        <aside className="lg:col-span-1">
          <FilterPanel
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            selectedCategories={selectedCategories}
            setSelectedCategories={setSelectedCategories}
            priceRange={priceRange}
            setPriceRange={setPriceRange}
            rating={rating}
            setRating={setRating}
            sortBy={sortBy}
            setSortBy={setSortBy}
          />
        </aside>
        <main className="lg:col-span-3">
          <ProductGrid products={filteredProducts} />
        </main>
      </div>
    </div>
  );
}
