import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Upload } from "lucide-react";

export function ProfileForm() {
  return (
    <Card>
      <CardHeader className="items-center">
        <div className="relative">
          <Avatar className="h-24 w-24">
            <AvatarImage src="https://picsum.photos/seed/user_avatar/200/200" alt="User avatar" data-ai-hint="woman portrait" />
            <AvatarFallback>JD</AvatarFallback>
          </Avatar>
          <Button size="icon" variant="outline" className="absolute bottom-0 right-0 rounded-full h-8 w-8 bg-background">
            <Upload className="h-4 w-4" />
            <span className="sr-only">Upload avatar</span>
          </Button>
        </div>
        <CardTitle className="mt-4">Jane Doe</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <Label htmlFor="name">Name</Label>
          <Input id="name" defaultValue="Jane Doe" />
        </div>
        <div>
          <Label htmlFor="email">Email</Label>
          <Input id="email" type="email" defaultValue="jane.doe@example.com" />
        </div>
        <div>
          <Label htmlFor="phone">Phone</Label>
          <Input id="phone" type="tel" defaultValue="+1 234 567 890" />
        </div>
        <div>
          <Label htmlFor="address">Address</Label>
          <Input id="address" defaultValue="123 Dream Street, Imagination City" />
        </div>
        <Button className="w-full">Save Changes</Button>
      </CardContent>
    </Card>
  );
}
