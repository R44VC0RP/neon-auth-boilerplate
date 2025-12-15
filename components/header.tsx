"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { NeonLogo } from "@/components/neon-logo";
import { authClient } from "@/lib/auth/client";

interface User {
  id: string;
  name: string;
  email: string;
  image?: string;
}

export function Header() {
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

  const handleSignOut = async () => {
    await authClient.signOut({
      fetchOptions: {
        onSuccess: () => {
          setUser(null);
          window.location.href = "/";
        },
      },
    });
  };

  return (
    <header className="border-b border-border">
      <div className="max-w-4xl mx-auto px-6 h-14 flex items-center justify-between">
        <Link href="/">
          <NeonLogo className="h-5 w-auto" />
        </Link>
        <nav className="flex items-center gap-2">
          {loading ? (
            <div className="h-6 w-20 bg-muted animate-pulse rounded" />
          ) : user ? (
            <>
              {user.image && (
                <img
                  src={user.image}
                  alt={user.name || "User"}
                  className="size-6 rounded-full"
                />
              )}
              <span className="text-xs text-muted-foreground hidden sm:inline">
                {user.email}
              </span>
              <Button variant="ghost" size="sm" asChild>
                <Link href="/dashboard">Dashboard</Link>
              </Button>
              <Button variant="ghost" size="sm" onClick={handleSignOut}>
                Sign out
              </Button>
            </>
          ) : (
            <>
              <Button variant="ghost" size="sm" asChild>
                <Link href="/login">Log in</Link>
              </Button>
              <Button size="sm" asChild>
                <Link href="/signup">Get started</Link>
              </Button>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}

