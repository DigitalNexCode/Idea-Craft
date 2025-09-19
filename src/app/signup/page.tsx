
'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { signupAction } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Terminal, Loader2, UserPlus } from 'lucide-react';
import Link from 'next/link';
import Logo from '@/components/logo';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Signing up...
        </>
      ) : (
        <>
          <UserPlus className="mr-2 h-4 w-4" />
          Sign Up
        </>
      )}
    </Button>
  );
}

export default function SignupPage() {
  const [state, formAction] = useFormState(signupAction, {});

  return (
     <div className="flex flex-col min-h-screen items-center justify-center p-4">
        <div className="w-full max-w-md">
            <div className="flex justify-center mb-6">
                 <Link href="/" className="flex items-center space-x-2">
                    <Logo />
                    <span className="font-bold sm:inline-block">IdeaCraft AI</span>
                </Link>
            </div>
            <Card>
                <CardHeader>
                <CardTitle>Create an Account</CardTitle>
                <CardDescription>Join IdeaCraft and start bringing your ideas to life.</CardDescription>
                </CardHeader>
                <CardContent>
                <form action={formAction} className="space-y-4">
                    <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" name="email" type="email" placeholder="m@example.com" required />
                    </div>
                    <div className="space-y-2">
                    <Label htmlFor="password">Password</Label>
                    <Input id="password" name="password" type="password" required />
                    </div>
                     {state?.error && (
                        <Alert variant="destructive">
                            <Terminal className="h-4 w-4" />
                            <AlertTitle>Sign-up Failed</AlertTitle>
                            <AlertDescription>{state.error}</AlertDescription>
                        </Alert>
                    )}
                    <SubmitButton />
                </form>
                </CardContent>
                <div className="p-6 pt-0 text-center text-sm text-muted-foreground">
                    Already have an account?{' '}
                    <Link href="/login" className="font-medium text-primary hover:underline">
                        Login
                    </Link>
                </div>
            </Card>
        </div>
    </div>
  );
}
