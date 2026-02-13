import { Shield, Truck, Undo2 } from "lucide-react"
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"

const features = [
  {
    icon: <Truck className="h-10 w-10 text-primary" />,
    title: "Fast Delivery",
    description: "Get your orders delivered to your doorstep in record time.",
  },
  {
    icon: <Undo2 className="h-10 w-10 text-primary" />,
    title: "Easy Returns",
    description: "Hassle-free returns on all products within 30 days.",
  },
  {
    icon: <Shield className="h-10 w-10 text-primary" />,
    title: "Secure Payments",
    description: "Your payments are processed securely with end-to-end encryption.",
  },
]

export function WhyChooseUs() {
  return (
    <section className="bg-secondary py-16 md:py-24">
      <div className="container">
        <h2 className="mb-8 text-center text-3xl font-bold tracking-tight">
          Why Choose Apex Commerce?
        </h2>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {features.map((feature, index) => (
            <Card key={index} className="text-center">
              <CardHeader>
                <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-primary/10">
                  {feature.icon}
                </div>
                <CardTitle>{feature.title}</CardTitle>
                <CardDescription className="pt-2">{feature.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
