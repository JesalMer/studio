"use client";

import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { v4 as uuidv4 } from 'uuid';
import Image from 'next/image';

import { cartItems } from '@/lib/data';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Separator } from "@/components/ui/separator";

const formSchema = z.object({
  name: z.string().min(2, "Name is too short"),
  phone: z.string().min(10, "Invalid phone number"),
  address: z.string().min(5, "Address is too short"),
  city: z.string().min(2, "City is too short"),
  pin: z.string().min(6, "Invalid PIN code").max(6, "Invalid PIN code"),
  deliveryMethod: z.enum(["standard", "express"]),
  paymentMethod: z.enum(["cod", "upi", "card"]),
});

export default function CheckoutPage() {
  const router = useRouter();
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      phone: "",
      address: "",
      city: "",
      pin: "",
      deliveryMethod: "standard",
      paymentMethod: "cod",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values);
    const orderId = uuidv4().split('-')[0];
    router.push(`/order/${orderId}`);
  }

  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const deliveryFee = form.watch("deliveryMethod") === "express" ? 15 : 10;
  const total = subtotal + deliveryFee;

  return (
    <div className="container py-8 md:py-12">
      <h1 className="text-3xl font-bold tracking-tight mb-8">Checkout</h1>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-8">
            <Card>
              <CardHeader><CardTitle>1. Shipping Details</CardTitle></CardHeader>
              <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField control={form.control} name="name" render={({ field }) => (
                  <FormItem><FormLabel>Full Name</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                )} />
                <FormField control={form.control} name="phone" render={({ field }) => (
                  <FormItem><FormLabel>Phone Number</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                )} />
                <FormField control={form.control} name="address" render={({ field }) => (
                  <FormItem className="md:col-span-2"><FormLabel>Address</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                )} />
                <FormField control={form.control} name="city" render={({ field }) => (
                  <FormItem><FormLabel>City</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                )} />
                <FormField control={form.control} name="pin" render={({ field }) => (
                  <FormItem><FormLabel>PIN Code</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                )} />
              </CardContent>
            </Card>

            <Card>
              <CardHeader><CardTitle>2. Delivery Method</CardTitle></CardHeader>
              <CardContent>
                <FormField control={form.control} name="deliveryMethod" render={({ field }) => (
                  <FormItem>
                    <RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="space-y-4">
                      <FormItem className="flex items-center space-x-3 p-4 border rounded-md"><FormControl><RadioGroupItem value="standard" /></FormControl><FormLabel className="font-normal flex-1">Standard Delivery ($10.00)<span className="block text-sm text-muted-foreground">5-7 business days</span></FormLabel></FormItem>
                      <FormItem className="flex items-center space-x-3 p-4 border rounded-md"><FormControl><RadioGroupItem value="express" /></FormControl><FormLabel className="font-normal flex-1">Express Delivery ($15.00)<span className="block text-sm text-muted-foreground">2-3 business days</span></FormLabel></FormItem>
                    </RadioGroup>
                  </FormItem>
                )} />
              </CardContent>
            </Card>

            <Card>
              <CardHeader><CardTitle>3. Payment Method</CardTitle></CardHeader>
              <CardContent>
                <FormField control={form.control} name="paymentMethod" render={({ field }) => (
                  <FormItem>
                    <RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="space-y-2">
                      <FormItem className="flex items-center space-x-3"><FormControl><RadioGroupItem value="cod" /></FormControl><FormLabel className="font-normal">Cash on Delivery</FormLabel></FormItem>
                      <FormItem className="flex items-center space-x-3"><FormControl><RadioGroupItem value="upi" /></FormControl><FormLabel className="font-normal">UPI</FormLabel></FormItem>
                      <FormItem className="flex items-center space-x-3"><FormControl><RadioGroupItem value="card" /></FormControl><FormLabel className="font-normal">Credit/Debit Card</FormLabel></FormItem>
                    </RadioGroup>
                  </FormItem>
                )} />
              </CardContent>
            </Card>
          </div>
          
          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <CardHeader><CardTitle>Order Summary</CardTitle></CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {cartItems.map(item => (
                    <div key={item.id} className="flex items-center gap-4">
                      <div className="relative h-16 w-16 flex-shrink-0 overflow-hidden rounded-md border">
                        <Image src={item.image.src} alt={item.image.alt} fill className="object-cover" data-ai-hint={item.image.hint} />
                      </div>
                      <div className="flex-1">
                        <p className="font-semibold truncate">{item.name}</p>
                        <p className="text-sm text-muted-foreground">Qty: {item.quantity}</p>
                      </div>
                      <p className="font-medium">${(item.price * item.quantity).toFixed(2)}</p>
                    </div>
                  ))}
                  <Separator />
                  <div className="flex justify-between"><span>Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
                  <div className="flex justify-between"><span>Delivery</span><span>${deliveryFee.toFixed(2)}</span></div>
                  <Separator />
                  <div className="flex justify-between font-bold text-lg"><span>Total</span><span>${total.toFixed(2)}</span></div>
                </div>
                <Button type="submit" size="lg" className="w-full mt-6 bg-accent hover:bg-accent/90 text-accent-foreground">Place Order</Button>
              </CardContent>
            </Card>
          </div>
        </form>
      </Form>
    </div>
  );
}
