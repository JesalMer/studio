import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export function Newsletter() {
  return (
    <section className="bg-primary text-primary-foreground py-16 md:py-24">
      <div className="container flex flex-col items-center text-center">
        <h2 className="text-3xl font-bold tracking-tight">
          Stay Ahead of the Curve
        </h2>
        <p className="mt-2 max-w-2xl text-primary-foreground/80">
          Subscribe to our newsletter for the latest products, exclusive deals, and more.
        </p>
        <form className="mt-6 flex w-full max-w-md gap-2">
          <Input
            type="email"
            placeholder="Enter your email"
            className="flex-1 text-foreground"
            aria-label="Email for newsletter"
          />
          <Button type="submit" variant="secondary" className="bg-accent text-accent-foreground hover:bg-accent/90">
            Subscribe
          </Button>
        </form>
      </div>
    </section>
  )
}
