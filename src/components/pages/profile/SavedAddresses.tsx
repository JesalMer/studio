import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Plus } from "lucide-react";

const addresses = [
    { id: 1, type: "Home", address: "123 Tech Lane, Silicon Valley, CA 94043", isDefault: true },
    { id: 2, type: "Work", address: "456 Style Ave, Fashion City, NY 10001", isDefault: false },
];

export function SavedAddresses() {
  return (
    <Card>
      <CardHeader>
        <div className="flex justify-between items-center">
            <CardTitle>Saved Addresses</CardTitle>
            <Button variant="outline"><Plus className="mr-2 h-4 w-4" /> Add New</Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {addresses.map(addr => (
            <Card key={addr.id}>
                <CardHeader>
                    <div className="flex justify-between items-start">
                        <div>
                            <CardTitle className="text-lg flex items-center">
                                {addr.type}
                                {addr.isDefault && <span className="ml-2 text-xs font-normal text-white bg-primary px-2 py-0.5 rounded-full">Default</span>}
                            </CardTitle>
                            <CardDescription className="pt-1">{addr.address}</CardDescription>
                        </div>
                        <div className="flex gap-2">
                            <Button variant="ghost" size="sm">Edit</Button>
                            <Button variant="ghost" size="sm" className="text-destructive hover:text-destructive">Remove</Button>
                        </div>
                    </div>
                </CardHeader>
            </Card>
        ))}
      </CardContent>
    </Card>
  );
}
