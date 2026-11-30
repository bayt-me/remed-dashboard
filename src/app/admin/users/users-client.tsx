"use client";

import { useState, useTransition } from "react";
import { toast } from "sonner";
import { Check, Copy, Loader2, UserPlus } from "lucide-react";
import type { UsersInvitesData } from "@/lib/data/schemas";
import {
  createInviteAction,
  setUserActiveAction,
} from "@/lib/actions/dashboard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

function buildInviteUrl(token: string): string {
  if (typeof window !== "undefined") {
    return `${window.location.origin}/signup?token=${token}`;
  }
  return `/signup?token=${token}`;
}

export function UsersInvitesClient({
  data,
  currentUserId,
}: {
  data: UsersInvitesData;
  currentUserId: string;
}) {
  const [open, setOpen] = useState(false);
  const [isPending, startTransition] = useTransition();

  const [email, setEmail] = useState("");
  const [role, setRole] = useState<"CLIENT" | "ADMIN">("CLIENT");
  const [orgMode, setOrgMode] = useState<"existing" | "new">("existing");
  const [orgId, setOrgId] = useState(data.organizations[0]?.id ?? "");
  const [newOrgName, setNewOrgName] = useState("");
  const [clientType, setClientType] = useState<
    "BUSINESS_SUBSCRIBER" | "DATA_BUYER"
  >("BUSINESS_SUBSCRIBER");
  const [generatedLink, setGeneratedLink] = useState<string | null>(null);
  const [copiedToken, setCopiedToken] = useState<string | null>(null);

  function copyLink(token: string) {
    const url = buildInviteUrl(token);
    navigator.clipboard.writeText(url);
    setCopiedToken(token);
    toast.success("Invite link copied to clipboard.");
    setTimeout(() => setCopiedToken(null), 2000);
  }

  function handleCreateInvite(e: React.FormEvent) {
    e.preventDefault();
    startTransition(async () => {
      const res = await createInviteAction({
        email,
        role,
        org_id: role === "CLIENT" && orgMode === "existing" ? orgId : null,
        new_org_name:
          role === "CLIENT" && orgMode === "new" ? newOrgName : null,
        client_type: role === "CLIENT" && orgMode === "new" ? clientType : null,
      });

      if (res.ok && res.token) {
        setGeneratedLink(buildInviteUrl(res.token));
        toast.success(`Invite created for ${res.email}.`);
      } else {
        toast.error(res.error || "Could not create invite.");
      }
    });
  }

  function handleToggleActive(userId: string, next: boolean) {
    startTransition(async () => {
      const res = await setUserActiveAction(userId, next);
      if (res.ok) {
        toast.success(next ? "User reactivated." : "User deactivated.");
      } else {
        toast.error(res.error || "Failed to update user.");
      }
    });
  }

  function resetDialog() {
    setEmail("");
    setRole("CLIENT");
    setOrgMode("existing");
    setNewOrgName("");
    setGeneratedLink(null);
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            Users &amp; Invites
          </h1>
          <p className="text-sm text-muted-foreground">
            Manage REMED dashboard accounts and issue one-time 7-day onboarding
            links.
          </p>
        </div>

        <Dialog
          open={open}
          onOpenChange={(next) => {
            setOpen(next);
            if (!next) resetDialog();
          }}
        >
          <DialogTrigger
            render={<Button className="gap-2 rounded-lg" />}
          >
            <UserPlus className="h-4 w-4" />
            Create Invite
          </DialogTrigger>
          <DialogContent className="max-w-md rounded-xl">
            <DialogHeader>
              <DialogTitle>Invite Dashboard User</DialogTitle>
              <DialogDescription>
                Generate a one-time signup link valid for 7 days. Share it
                directly with the recipient.
              </DialogDescription>
            </DialogHeader>

            {generatedLink ? (
              <div className="space-y-4">
                <div className="rounded-lg border border-success/30 bg-success-container/60 p-3 text-xs text-success">
                  Invite created! Copy and send this one-time link:
                </div>
                <div className="flex gap-2">
                  <Input
                    value={generatedLink}
                    readOnly
                    className="font-mono text-xs"
                  />
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => {
                      navigator.clipboard.writeText(generatedLink);
                      toast.success("Copied invite link.");
                    }}
                  >
                    <Copy className="h-4 w-4" />
                  </Button>
                </div>
                <DialogFooter>
                  <Button
                    type="button"
                    onClick={() => {
                      setOpen(false);
                      resetDialog();
                    }}
                  >
                    Done
                  </Button>
                </DialogFooter>
              </div>
            ) : (
              <form onSubmit={handleCreateInvite} className="space-y-4">
                <div className="space-y-1.5">
                  <Label htmlFor="inv-email">Email Address</Label>
                  <Input
                    id="inv-email"
                    type="email"
                    placeholder="analyst@partner.ph"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="inv-role">Role</Label>
                  <select
                    id="inv-role"
                    value={role}
                    onChange={(e) =>
                      setRole(e.target.value as "ADMIN" | "CLIENT")
                    }
                    className="h-9 w-full rounded-lg border border-input bg-card px-3 text-sm"
                  >
                    <option value="CLIENT">CLIENT (Partner / Subscriber)</option>
                    <option value="ADMIN">ADMIN (REMED Administrator)</option>
                  </select>
                </div>

                {role === "CLIENT" && (
                  <div className="space-y-3 rounded-lg border border-border bg-muted/40 p-3">
                    <div className="flex gap-2">
                      <Button
                        type="button"
                        size="sm"
                        variant={orgMode === "existing" ? "default" : "outline"}
                        onClick={() => setOrgMode("existing")}
                        className="flex-1 text-xs"
                      >
                        Existing Org
                      </Button>
                      <Button
                        type="button"
                        size="sm"
                        variant={orgMode === "new" ? "default" : "outline"}
                        onClick={() => setOrgMode("new")}
                        className="flex-1 text-xs"
                      >
                        New Organization
                      </Button>
                    </div>

                    {orgMode === "existing" ? (
                      <div className="space-y-1.5">
                        <Label htmlFor="inv-org">Organization</Label>
                        <select
                          id="inv-org"
                          value={orgId}
                          onChange={(e) => setOrgId(e.target.value)}
                          className="h-9 w-full rounded-lg border border-input bg-card px-3 text-sm"
                        >
                          {data.organizations.map((o) => (
                            <option key={o.id} value={o.id}>
                              {o.name} (
                              {o.client_type === "BUSINESS_SUBSCRIBER"
                                ? "Business Subscriber"
                                : "Data Buyer"}
                              )
                            </option>
                          ))}
                        </select>
                      </div>
                    ) : (
                      <>
                        <div className="space-y-1.5">
                          <Label htmlFor="inv-new-org">Organization Name</Label>
                          <Input
                            id="inv-new-org"
                            placeholder="Acme Health Research"
                            value={newOrgName}
                            onChange={(e) => setNewOrgName(e.target.value)}
                            required
                          />
                        </div>
                        <div className="space-y-1.5">
                          <Label htmlFor="inv-client-type">Partner Type</Label>
                          <select
                            id="inv-client-type"
                            value={clientType}
                            onChange={(e) =>
                              setClientType(
                                e.target.value as
                                  | "BUSINESS_SUBSCRIBER"
                                  | "DATA_BUYER"
                              )
                            }
                            className="h-9 w-full rounded-lg border border-input bg-card px-3 text-sm"
                          >
                            <option value="BUSINESS_SUBSCRIBER">
                              Business Plan Subscriber
                            </option>
                            <option value="DATA_BUYER">Data Buyer</option>
                          </select>
                        </div>
                      </>
                    )}
                  </div>
                )}

                <DialogFooter>
                  <Button type="submit" disabled={isPending} className="gap-2">
                    {isPending && <Loader2 className="h-4 w-4 animate-spin" />}
                    Generate Invite Link
                  </Button>
                </DialogFooter>
              </form>
            )}
          </DialogContent>
        </Dialog>
      </div>

      {/* Dashboard Users Table */}
      <Card className="rounded-xl border-border">
        <CardHeader>
          <CardTitle className="text-base font-semibold">
            Dashboard Users ({data.users.length})
          </CardTitle>
          <CardDescription>
            Regular mobile app users are excluded and cannot access this portal.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>User</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Organization</TableHead>
                <TableHead>Joined</TableHead>
                <TableHead className="text-right">Active</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.users.map((u) => (
                <TableRow key={u.user_id}>
                  <TableCell>
                    <p className="text-sm font-semibold text-foreground">
                      {u.full_name}
                    </p>
                    <p className="text-xs text-muted-foreground">{u.email}</p>
                  </TableCell>
                  <TableCell>
                    <Badge
                      className={
                        u.role === "ADMIN"
                          ? "bg-primary-container text-on-primary-container hover:bg-primary-container"
                          : "bg-muted text-foreground hover:bg-muted"
                      }
                    >
                      {u.role}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-xs">
                    {u.org_name ? (
                      <div>
                        <p className="font-medium text-foreground">
                          {u.org_name}
                        </p>
                        <p className="text-muted-foreground">
                          {u.client_type === "BUSINESS_SUBSCRIBER"
                            ? "Business Subscriber"
                            : "Data Buyer"}
                        </p>
                      </div>
                    ) : (
                      <span className="text-muted-foreground">REMED Internal</span>
                    )}
                  </TableCell>
                  <TableCell className="text-xs text-muted-foreground">
                    {new Date(u.created_at).toLocaleDateString("en-PH", {
                      dateStyle: "medium",
                    })}
                  </TableCell>
                  <TableCell className="text-right">
                    <Switch
                      checked={u.is_active}
                      disabled={isPending || u.user_id === currentUserId}
                      onCheckedChange={(checked) =>
                        handleToggleActive(u.user_id, checked)
                      }
                      aria-label={`Toggle active status for ${u.full_name}`}
                    />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Invites Table */}
      <Card className="rounded-xl border-border">
        <CardHeader>
          <CardTitle className="text-base font-semibold">
            Invitations ({data.invites.length})
          </CardTitle>
          <CardDescription>
            Pending and accepted invite links (expire after 7 days)
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Email</TableHead>
                <TableHead>Role &amp; Org</TableHead>
                <TableHead>Expires</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Invite Link</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.invites.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={5}
                    className="py-8 text-center text-sm text-muted-foreground"
                  >
                    No invitations created yet.
                  </TableCell>
                </TableRow>
              ) : (
                data.invites.map((inv) => {
                  const expired = new Date(inv.expires_at) < new Date();
                  const statusLabel = inv.accepted_at
                    ? "Accepted"
                    : expired
                      ? "Expired"
                      : "Pending";
                  return (
                    <TableRow key={inv.id}>
                      <TableCell className="text-sm font-medium">
                        {inv.email}
                      </TableCell>
                      <TableCell className="text-xs">
                        <span className="font-semibold">{inv.role}</span>
                        {inv.org_name && (
                          <span className="text-muted-foreground">
                            {" "}
                            · {inv.org_name}
                          </span>
                        )}
                      </TableCell>
                      <TableCell className="text-xs text-muted-foreground">
                        {new Date(inv.expires_at).toLocaleDateString("en-PH", {
                          dateStyle: "medium",
                        })}
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant="outline"
                          className={
                            statusLabel === "Accepted"
                              ? "border-success/30 bg-success-container text-success"
                              : statusLabel === "Expired"
                                ? "border-danger/30 bg-danger-container text-danger"
                                : "border-warning/30 bg-warning-container text-warning"
                          }
                        >
                          {statusLabel}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        {statusLabel === "Pending" ? (
                          <Button
                            type="button"
                            size="sm"
                            variant="outline"
                            onClick={() => copyLink(inv.token)}
                            className="gap-1.5"
                          >
                            {copiedToken === inv.token ? (
                              <>
                                <Check className="h-3.5 w-3.5 text-success" />
                                Copied
                              </>
                            ) : (
                              <>
                                <Copy className="h-3.5 w-3.5" />
                                Copy link
                              </>
                            )}
                          </Button>
                        ) : (
                          <span className="text-xs text-muted-foreground">—</span>
                        )}
                      </TableCell>
                    </TableRow>
                  );
                })
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
