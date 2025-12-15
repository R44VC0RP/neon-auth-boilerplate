import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Header } from "@/components/header";
import { CodeBlock } from "@/components/code-block";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 py-12">
        <div className="max-w-4xl mx-auto px-6 space-y-12">
          {/* Hero */}
          <div className="space-y-4">
            <p className="text-xs text-muted-foreground uppercase tracking-wider">
              Boilerplate
            </p>
            <h1 className="text-2xl font-semibold tracking-tight">
              Neon Auth v2
            </h1>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-md">
              A minimal authentication starter with Next.js and Neon database.
              Google OAuth out of the box.
            </p>
            <div className="flex gap-3 pt-2">
              <Button asChild>
                <Link href="/signup">Get started</Link>
              </Button>
              <Button variant="outline" asChild>
                <Link href="/dashboard">Dashboard</Link>
              </Button>
            </div>
          </div>

          <Separator />

          {/* Quickstart */}
          <div className="space-y-6">
            <h2 className="text-sm font-medium">Quickstart</h2>

            <div className="space-y-8">
              {/* Step 1 */}
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <span className="text-xs text-muted-foreground font-mono">01</span>
                  <h3 className="text-sm font-medium">Enable Auth in Neon Console</h3>
                </div>
                <p className="text-xs text-muted-foreground pl-6">
                  Go to your Neon project → Branch → Auth → Configuration and copy your Auth URL.
                </p>
              </div>

              {/* Step 2 */}
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <span className="text-xs text-muted-foreground font-mono">02</span>
                  <h3 className="text-sm font-medium">Install the SDK</h3>
                </div>
                <CodeBlock className="ml-6">npm install @neondatabase/neon-js</CodeBlock>
              </div>

              {/* Step 3 */}
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <span className="text-xs text-muted-foreground font-mono">03</span>
                  <h3 className="text-sm font-medium">Set environment variable</h3>
                </div>
                <CodeBlock className="ml-6">NEON_AUTH_BASE_URL=https://ep-xxx.neonauth.us-east-1.aws.neon.tech/neondb/auth</CodeBlock>
              </div>

              {/* Step 4 */}
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <span className="text-xs text-muted-foreground font-mono">04</span>
                  <h3 className="text-sm font-medium">Create API route</h3>
                </div>
                <p className="text-xs text-muted-foreground pl-6 mb-2">
                  <code className="bg-muted/50 px-1 rounded">app/api/auth/[...path]/route.ts</code>
                </p>
                <CodeBlock className="ml-6">{`import { authApiHandler } from '@neondatabase/neon-js/auth/next';

export const { GET, POST } = authApiHandler();`}</CodeBlock>
              </div>

              {/* Step 5 */}
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <span className="text-xs text-muted-foreground font-mono">05</span>
                  <h3 className="text-sm font-medium">Create auth client</h3>
                </div>
                <p className="text-xs text-muted-foreground pl-6 mb-2">
                  <code className="bg-muted/50 px-1 rounded">lib/auth/client.ts</code>
                </p>
                <CodeBlock className="ml-6">{`'use client';

import { createAuthClient } from '@neondatabase/neon-js/auth/next';

export const authClient = createAuthClient();`}</CodeBlock>
              </div>

              {/* Step 6 */}
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <span className="text-xs text-muted-foreground font-mono">06</span>
                  <h3 className="text-sm font-medium">Add middleware</h3>
                </div>
                <p className="text-xs text-muted-foreground pl-6 mb-2">
                  <code className="bg-muted/50 px-1 rounded">middleware.ts</code>
                </p>
                <CodeBlock className="ml-6">{`import { neonAuthMiddleware } from "@neondatabase/neon-js/auth/next";

export default neonAuthMiddleware({
  loginUrl: "/login",
});

export const config = {
  matcher: ["/dashboard/:path*"],
};`}</CodeBlock>
              </div>

              {/* Step 7 */}
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <span className="text-xs text-muted-foreground font-mono">07</span>
                  <h3 className="text-sm font-medium">Sign in with Google</h3>
                </div>
                <CodeBlock className="ml-6">{`await authClient.signIn.social({
  provider: "google",
  callbackURL: "/dashboard",
});`}</CodeBlock>
              </div>

              {/* Step 8 */}
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <span className="text-xs text-muted-foreground font-mono">08</span>
                  <h3 className="text-sm font-medium">Get session</h3>
                </div>
                <CodeBlock className="ml-6">{`const session = await authClient.getSession();
const user = session?.data?.user;`}</CodeBlock>
              </div>

              {/* Step 9 */}
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <span className="text-xs text-muted-foreground font-mono">09</span>
                  <h3 className="text-sm font-medium">Sign out</h3>
                </div>
                <CodeBlock className="ml-6">await authClient.signOut();</CodeBlock>
              </div>
            </div>
          </div>

          <Separator />

          {/* Links */}
          <div className="space-y-4">
            <h2 className="text-sm font-medium">Resources</h2>
            <div className="flex flex-col gap-2">
              <a
                href="https://neon.com/docs/auth/quick-start/nextjs"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-muted-foreground hover:text-foreground transition-colors"
              >
                Neon Auth Documentation →
              </a>
              <a
                href="https://console.neon.tech"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-muted-foreground hover:text-foreground transition-colors"
              >
                Neon Console →
              </a>
            </div>
          </div>
        </div>
      </main>

      <footer className="border-t border-border">
        <div className="max-w-4xl mx-auto px-6 h-12 flex items-center">
          <p className="text-xs text-muted-foreground">
            Built with Next.js and Neon
          </p>
        </div>
      </footer>
    </div>
  );
}
