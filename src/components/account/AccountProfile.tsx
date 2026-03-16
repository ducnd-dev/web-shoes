import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { User } from "@/types/user";

type Props = { user: User };

export function AccountProfile({ user }: Props) {
  return (
    <div className="space-y-6 rounded-lg border border-border bg-card p-6">
      <h2 className="text-lg font-semibold text-foreground">Profile</h2>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="name">Name</Label>
          <Input id="name" defaultValue={user.name} disabled />
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input id="email" type="email" defaultValue={user.email} disabled />
        </div>
      </div>
    </div>
  );
}
