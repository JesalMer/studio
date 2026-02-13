import Image from "next/image"
import Link from "next/link"

import { Button } from "@/components/ui/button"

export function Hero() {
  return (
    <section className="relative h-[60vh] min-h-[400px] md:h-[80vh]">
      <Image
        src="https://picsum.photos/seed/hero/1800/1200"
        alt="A vibrant display of various products"
        fill
        className="object-cover"
        priority
        data-ai-hint="shopping retail"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-black/20" />
      <div className="container relative flex h-full flex-col items-start justify-end pb-16 text-white md:pb-24">
        <h1 className="text-4xl font-extrabold tracking-tight md:text-5xl lg:text-6xl">
          Discover Your Next Favorite Thing
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-white/90 md:text-xl">
          Explore a world of endless possibilities. Quality products, unbeatable prices, and a seamless shopping experience await.
        </p>
        <Button asChild size="lg" className="mt-8 bg-accent hover:bg-accent/90 text-accent-foreground">
          <Link href="/products">Shop Now</Link>
        </Button>
      </div>
    </section>
  )
}
