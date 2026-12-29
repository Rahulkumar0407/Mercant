"use client";

import { useState } from "react";
import { LogOut } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useSession } from "@/lib/session";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";

export interface AccountMenuProps {
  email?: string | null;
  onSignOut?: () => void | Promise<void>;
  className?: string;
}

export function AccountMenu({ email, onSignOut, className }: AccountMenuProps) {
  const session = useSession();
  const router = useRouter();
  const [signingOut, setSigningOut] = useState(false);

  const displayEmail =
    email !== undefined
      ? email
      : session.status === "signed-in"
        ? session.email
        : null;

  const initials = displayEmail
    ? displayEmail
        .split("@")[0]
        .slice(0, 2)
        .toUpperCase()
    : "U";

  const handleSignOut = async () => {
    if (signingOut) return;
    setSigningOut(true);
    try {
      if (onSignOut) {
        await onSignOut();
        return;
      }
      const supabase = createClient();
      await supabase.auth.signOut();
      router.push("/");
    } finally {
      setSigningOut(false);
    }
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            variant="outline"
            size="icon"
            aria-label="Account menu"
            className={cn(
              "bg-bg-surface text-ink border-border-mercant hover:bg-bg-subtle",
              className,
            )}
            style={{
              backgroundColor: "var(--bg-surface, #ffffff)",
              color: "var(--ink, #15151D)",
              borderColor: "var(--border-mercant, rgba(21,21,29,0.12))",
            }}
          />
        }
      >
        <Avatar size="sm">
          <AvatarFallback className="bg-bg-subtle text-ink text-xs">
            {initials}
          </AvatarFallback>
        </Avatar>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56">
        <DropdownMenuLabel className="font-normal">
          <div className="flex flex-col space-y-1">
            <p className="text-sm font-medium leading-none">Account</p>
            <p className="truncate text-xs leading-none text-muted-foreground">
              {displayEmail ?? "Not signed in"}
            </p>
          </div>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          onClick={handleSignOut}
          disabled={signingOut}
          className="text-destructive focus:text-destructive"
        >
          <LogOut className="size-4" />
          {signingOut ? "Signing out…" : "Sign out"}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export default AccountMenu;
