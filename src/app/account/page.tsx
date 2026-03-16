import { mockUser, mockOrders } from "@/lib/mock-data";
import { AccountProfile } from "@/components/account/AccountProfile";
import { AccountOrders } from "@/components/account/AccountOrders";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export default function AccountPage() {
  const initials = mockUser.name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8 flex items-center gap-4">
        <Avatar className="h-16 w-16">
          <AvatarImage src={mockUser.avatarUrl} alt={mockUser.name} />
          <AvatarFallback className="text-lg">{initials}</AvatarFallback>
        </Avatar>
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            {mockUser.name}
          </h1>
          <p className="text-muted-foreground">{mockUser.email}</p>
        </div>
      </div>
      <Tabs defaultValue="profile" className="w-full">
        <TabsList className="mb-6">
          <TabsTrigger value="profile">Profile</TabsTrigger>
          <TabsTrigger value="orders">Orders</TabsTrigger>
          <TabsTrigger value="addresses">Addresses</TabsTrigger>
        </TabsList>
        <TabsContent value="profile">
          <AccountProfile user={mockUser} />
        </TabsContent>
        <TabsContent value="orders">
          <AccountOrders orders={mockOrders} />
        </TabsContent>
        <TabsContent value="addresses">
          <div className="rounded-lg border border-border bg-card p-6">
            <h2 className="text-lg font-semibold text-foreground">Saved addresses</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              No saved addresses yet.
            </p>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
