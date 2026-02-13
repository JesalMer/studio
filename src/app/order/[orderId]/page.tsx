import Link from "next/link";
import { orders } from "@/lib/data";
import { OrderDetails } from "@/components/pages/order-status/OrderDetails";
import { TrackingTimeline } from "@/components/pages/order-status/TrackingTimeline";
import { Button } from "@/components/ui/button";

interface OrderStatusPageProps {
  params: {
    orderId: string;
  };
}

export default function OrderStatusPage({ params }: OrderStatusPageProps) {
  // In a real app, you'd fetch the order by ID. We'll use the first mock order.
  const order = orders[0];
  if (!order) {
    // A simple fallback for when the demo ID doesn't match
    return <div>Order not found</div>;
  }
  
  return (
    <div className="container py-8 md:py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">Order Status</h1>
        <p className="text-muted-foreground">Order ID: #{params.orderId.toUpperCase()}</p>
      </div>

      <TrackingTimeline status={order.status} />

      <div className="mt-12">
        <OrderDetails order={order} />
      </div>

      <div className="mt-12 flex justify-center gap-4">
        <Button asChild>
          <Link href="/products">Continue Shopping</Link>
        </Button>
        {order.status === 'Delivered' && (
          <Button variant="outline">Download Invoice</Button>
        )}
      </div>
    </div>
  );
}
