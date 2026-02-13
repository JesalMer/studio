import { products } from "@/lib/data";
import { ImageGallery } from "@/components/pages/product-details/ImageGallery";
import { ProductInfo } from "@/components/pages/product-details/ProductInfo";
import { RelatedProducts } from "@/components/pages/product-details/RelatedProducts";

interface ProductDetailsPageProps {
  params: {
    id: string;
  };
}

export async function generateMetadata({ params }: ProductDetailsPageProps) {
  const product = products.find((p) => p.id === params.id);
  if (!product) {
    return { title: "Product Not Found" };
  }
  return {
    title: `${product.name} | Apex Commerce`,
    description: product.description,
  };
}

export default function ProductDetailsPage({ params }: ProductDetailsPageProps) {
  const product = products.find((p) => p.id === params.id);
  const relatedProducts = products.filter(
    (p) => p.category === product?.category && p.id !== product?.id
  );

  if (!product) {
    return (
      <div className="container py-16 text-center">
        <h1 className="text-3xl font-bold">Product Not Found</h1>
        <p className="text-muted-foreground mt-4">
          Sorry, we couldn't find the product you're looking for.
        </p>
      </div>
    );
  }

  return (
    <div className="py-8 md:py-12">
      <div className="container">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:gap-16">
          <ImageGallery images={product.images} mainImage={product.image} />
          <ProductInfo product={product} />
        </div>
      </div>
      <RelatedProducts products={relatedProducts} />
    </div>
  );
}

export async function generateStaticParams() {
  return products.map((product) => ({
    id: product.id,
  }));
}
