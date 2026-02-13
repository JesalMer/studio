import Image from "next/image"
import Link from "next/link"

import { categories } from "@/lib/data"
import { Card } from "@/components/ui/card"

export function Categories() {
  return (
    <section className="container">
      <h2 className="mb-8 text-center text-3xl font-bold tracking-tight">
        Shop by Category
      </h2>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
        {categories.map((category) => (
          <Link href={`/products?category=${category.id}`} key={category.id} className="group">
            <Card className="overflow-hidden transition-all hover:shadow-xl hover:-translate-y-1">
              <div className="aspect-square overflow-hidden">
                <Image
                  src={category.image.src}
                  alt={category.image.alt}
                  width={400}
                  height={400}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  data-ai-hint={category.image.hint}
                />
              </div>
              <div className="p-4">
                <h3 className="text-center font-semibold">{category.name}</h3>
              </div>
            </Card>
          </Link>
        ))}
      </div>
    </section>
  )
}
