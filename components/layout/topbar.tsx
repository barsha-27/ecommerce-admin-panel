import { LogOut, User as UserIcon } from "lucide-react";
import { getCurrentUser } from "@/lib/session";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import type { User } from "@/lib/types";

export async function Topbar() {
  const user = await getCurrentUser<User>();

  return (
    <header className="flex h-14 items-center justify-between border-b bg-card px-6">
      <div className="text-sm text-muted-foreground">Single-Business E-Commerce</div>

      <DropdownMenu>
        <DropdownMenuTrigger className="flex items-center gap-2 rounded-md px-2 py-1.5 text-sm hover:bg-secondary">
          <div className="flex h-7 w-7 items-center justify-center rounded-full bg-secondary">
            <UserIcon className="h-4 w-4" />
          </div>
          <span className="font-medium">{user?.name ?? "Account"}</span>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <div className="px-2 py-1.5 text-xs text-muted-foreground">{user?.email}</div>
          <DropdownMenuSeparator />
          <form action="/logout" method="POST">
            <DropdownMenuItem asChild>
              <button type="submit" className="flex w-full items-center gap-2">
                <LogOut className="h-4 w-4" /> Log out
              </button>
            </DropdownMenuItem>
          </form>
        </DropdownMenuContent>
      </DropdownMenu>
    </header>
  );
}
