import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { School, UserCog } from 'lucide-react';
import { AppLogo } from '@/components/icons';

export default function LoginPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
      <div className="absolute inset-0 -z-10 h-full w-full bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px] dark:bg-[radial-gradient(#ffffff20_1px,transparent_1px)]"></div>
      <Card className="w-full max-w-md shadow-2xl">
        <CardHeader className="text-center">
          <div className="mx-auto mb-4 flex items-center justify-center gap-2">
            <AppLogo className="h-8 w-8 text-primary" />
            <h1 className="text-3xl font-bold text-primary">MyAbsensi</h1>
          </div>
          <CardTitle className="text-2xl font-semibold tracking-tight">Welcome Back!</CardTitle>
          <CardDescription>Choose your role to sign in to your dashboard.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Button asChild size="lg" className="h-24 flex-col gap-2">
              <Link href="/teacher/dashboard">
                <School className="h-8 w-8" />
                <span>Login as Teacher</span>
              </Link>
            </Button>
            <Button asChild variant="secondary" size="lg" className="h-24 flex-col gap-2">
              <Link href="/admin/dashboard">
                <UserCog className="h-8 w-8" />
                <span>Login as Admin</span>
              </Link>
            </Button>
          </div>
        </CardContent>
      </Card>
      <footer className="mt-8 text-center text-sm text-muted-foreground">
        <p>&copy; {new Date().getFullYear()} MyAbsensi. All rights reserved.</p>
        <p className="mt-1">A modern attendance solution.</p>
      </footer>
    </div>
  );
}
