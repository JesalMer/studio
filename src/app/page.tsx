import { Hero } from "@/components/pages/landing/Hero";
import { Categories } from "@/components/pages/landing/Categories";
import { FeaturedProducts } from "@/components/pages/landing/FeaturedProducts";
import { WhyChooseUs } from "@/components/pages/landing/WhyChooseUs";
import { Testimonials } from "@/components/pages/landing/Testimonials";
import { Newsletter } from "@/components/pages/landing/Newsletter";

export default function Home() {
  return (
    <div className="flex flex-col gap-16 md:gap-24 lg:gap-32">
      <Hero />
      <Categories />
      <FeaturedProducts />
      <WhyChooseUs />
      <Testimonials />
      <Newsletter />
    </div>
  );
}
