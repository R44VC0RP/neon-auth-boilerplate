# Neon Auth v2 Boilerplate

A minimal authentication starter with Next.js and Neon database. Google OAuth out of the box.

## Features

- Next.js 15 App Router
- Neon Auth with Google OAuth
- shadcn/ui components
- Protected routes with middleware
- Dark mode

## Getting Started

### 1. Clone and install

```bash
git clone <your-repo-url>
cd neon-auth-b2
npm install
```

### 2. Set up Neon Auth

1. Go to [Neon Console](https://console.neon.tech)
2. Navigate to **Project → Branch → Auth → Configuration**
3. Enable Auth and copy your Auth URL
4. Enable Google as a social provider

### 3. Configure environment

Create a `.env.local` file:

```bash
NEON_AUTH_BASE_URL=https://ep-xxx.neonauth.us-east-1.aws.neon.tech/neondb/auth
```

### 4. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the app.

## Project Structure

```
├── app/
│   ├── api/auth/[...path]/route.ts  # Auth API handler
│   ├── dashboard/page.tsx            # Protected dashboard
│   ├── login/page.tsx                # Login page
│   ├── signup/page.tsx               # Signup page
│   └── page.tsx                      # Landing page
├── components/
│   ├── ui/                           # shadcn components
│   ├── header.tsx                    # Auth-aware header
│   ├── code-block.tsx                # Code block with copy
│   └── neon-logo.tsx                 # Neon logo component
├── lib/
│   └── auth/client.ts                # Auth client
└── middleware.ts                     # Route protection
```

## Auth Usage

### Sign in with Google

```typescript
import { authClient } from "@/lib/auth/client";

await authClient.signIn.social({
  provider: "google",
  callbackURL: "/dashboard",
});
```

### Get session

```typescript
const session = await authClient.getSession();
const user = session?.data?.user;
```

### Sign out

```typescript
await authClient.signOut();
```

## Resources

- [Neon Auth Documentation](https://neon.com/docs/auth/quick-start/nextjs)
- [Neon Console](https://console.neon.tech)
- [shadcn/ui](https://ui.shadcn.com)

## License

MIT
