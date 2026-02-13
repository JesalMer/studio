import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ProfileForm } from "@/components/pages/profile/ProfileForm";
import { OrderHistory } from "@/components/pages/profile/OrderHistory";
import { SavedAddresses } from "@/components/pages/profile/SavedAddresses";

export default function ProfilePage() {
  return (
    <div className="container py-8 md:py-12">
      <h1 className="text-3xl font-bold tracking-tight mb-8">My Profile</h1>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="md:col-span-1">
          <ProfileForm />
        </div>
        <div className="md:col-span-3">
          <Tabs defaultValue="orders">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="orders">My Orders</TabsTrigger>
              <TabsTrigger value="addresses">Saved Addresses</TabsTrigger>
            </TabsList>
            <TabsContent value="orders">
              <OrderHistory />
            </TabsContent>
            <TabsContent value="addresses">
              <SavedAddresses />
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}
