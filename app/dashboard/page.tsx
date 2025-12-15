"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { Header } from "@/components/header";
import { authClient } from "@/lib/auth/client";

interface User {
  id: string;
  name: string;
  email: string;
  image?: string;
}

export default function DashboardPage() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getSession = async () => {
      try {
        const session = await authClient.getSession();
        if (session?.data?.user) {
          setUser(session.data.user as User);
        }
      } catch (error) {
        console.error("Failed to get session:", error);
      } finally {
        setLoading(false);
      }
    };
    getSession();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <div className="flex-1 flex items-center justify-center">
          <p className="text-sm text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      {/* Main Content */}
      <main className="flex-1 py-8">
        <div className="max-w-4xl mx-auto px-6 space-y-8">
          {/* Page Header */}
          <div className="space-y-1">
            <h1 className="text-lg font-semibold">Dashboard</h1>
            <p className="text-xs text-muted-foreground">
              Welcome back{user?.name ? `, ${user.name}` : ""}. Here&apos;s an overview of your account.
            </p>
          </div>

          <Separator />

          {/* Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Card size="sm">
              <CardHeader>
                <CardDescription>Total Projects</CardDescription>
                <CardTitle className="text-2xl font-semibold">12</CardTitle>
              </CardHeader>
            </Card>

            <Card size="sm">
              <CardHeader>
                <CardDescription>Active Sessions</CardDescription>
                <CardTitle className="text-2xl font-semibold">3</CardTitle>
              </CardHeader>
            </Card>

            <Card size="sm">
              <CardHeader>
                <CardDescription>API Calls</CardDescription>
                <CardTitle className="text-2xl font-semibold">1.2k</CardTitle>
              </CardHeader>
            </Card>
          </div>

          {/* Recent Activity */}
          <div className="space-y-4">
            <h2 className="text-sm font-medium">Recent Activity</h2>
            <Card size="sm">
              <CardContent className="divide-y divide-border">
                <div className="flex items-center justify-between py-3 first:pt-0 last:pb-0">
                  <div className="space-y-0.5">
                    <p className="text-sm">Signed in with Google</p>
                    <p className="text-xs text-muted-foreground">Just now</p>
                  </div>
                  <Badge variant="outline">Session</Badge>
                </div>
                <div className="flex items-center justify-between py-3 first:pt-0 last:pb-0">
                  <div className="space-y-0.5">
                    <p className="text-sm">Project &quot;api-gateway&quot; created</p>
                    <p className="text-xs text-muted-foreground">Yesterday at 11:20 AM</p>
                  </div>
                  <Badge variant="outline">Project</Badge>
                </div>
                <div className="flex items-center justify-between py-3 first:pt-0 last:pb-0">
                  <div className="space-y-0.5">
                    <p className="text-sm">Account created</p>
                    <p className="text-xs text-muted-foreground">Dec 12 at 4:15 PM</p>
                  </div>
                  <Badge variant="outline">Security</Badge>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Quick Actions */}
          <div className="space-y-4">
            <h2 className="text-sm font-medium">Quick Actions</h2>
            <div className="flex flex-wrap gap-2">
              <Button variant="outline" size="sm">Create Project</Button>
              <Button variant="outline" size="sm">View API Keys</Button>
              <Button variant="outline" size="sm">Account Settings</Button>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border">
        <div className="max-w-4xl mx-auto px-6 h-12 flex items-center justify-center">
          <p className="text-xs text-muted-foreground">
            Built with Next.js and Neon
          </p>
        </div>
      </footer>
    </div>
  );
}
