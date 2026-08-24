"use client";

import { useEffect, useState, useTransition } from "react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { FormError } from "@/components/shared/form-message";
import { activateUser, deactivateUser, assignRoles } from "@/app/(dashboard)/users/actions";
import type { User, Role } from "@/lib/types";

export function UserDetailClient({ user }: { user: User }) {
  const [allRoles, setAllRoles] = useState<Role[]>([]);
  const [selected, setSelected] = useState<number[]>((user.roles ?? []).map((r) => r.id));
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/lookups/roles").then((r) => r.json()).then(setAllRoles);
  }, []);

  function toggleRole(id: number) {
    setSelected((prev) => (prev.includes(id) ? prev.filter((r) => r !== id) : [...prev, id]));
  }

  function save() {
    setError(null);
    startTransition(async () => {
      const result = await assignRoles(user.id, selected);
      if (result?.error) setError(result.error);
    });
  }

  function toggleStatus() {
    startTransition(async () => {
      await (user.status === "active" ? deactivateUser(user.id) : activateUser(user.id));
    });
  }

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      <div className="rounded-lg border p-5">
        <p className="mb-2 text-sm font-medium">Account status</p>
        <p className="mb-4 text-sm text-muted-foreground">Current status: <span className="font-medium capitalize">{user.status}</span></p>
        <Button variant={user.status === "active" ? "destructive" : "default"} disabled={isPending} onClick={toggleStatus}>
          {user.status === "active" ? "Deactivate user" : "Activate user"}
        </Button>
      </div>

      <div className="rounded-lg border p-5">
        <p className="mb-3 text-sm font-medium">Roles</p>
        <FormError message={error} />
        <div className="mb-4 space-y-2">
          {allRoles.map((role) => (
            <div key={role.id} className="flex items-center gap-2">
              <Checkbox id={`role-${role.id}`} checked={selected.includes(role.id)} onCheckedChange={() => toggleRole(role.id)} />
              <Label htmlFor={`role-${role.id}`}>{role.name}</Label>
            </div>
          ))}
        </div>
        <Button disabled={isPending} onClick={save}>{isPending ? "Saving…" : "Save roles"}</Button>
      </div>
    </div>
  );
}
