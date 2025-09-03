
'use client';

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import Link from "next/link"
import { Logo } from "@/components/icons"
import { ChromeIcon, GithubIcon } from "lucide-react"
import React from "react";
import { useRouter } from "next/navigation";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/context/auth-context";

export default function LoginPage() {
  const router = useRouter();
  const { toast } = useToast();
  const { login } = useAuth();
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [isLoading, setIsLoading] = React.useState(false);
  
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    if (!email || !password) {
      toast({
        title: "Login Failed",
        description: "Please enter both email and password.",
        variant: "destructive",
      });
      setIsLoading(false);
      return;
    }

    try {
        // --- REAL AUTHENTICATION LOGIC ---
        // In a real app, you would make an API call to your backend here.
        // const response = await fetch('/api/public/login', {
        //   method: 'POST',
        //   headers: { 'Content-Type': 'application/json' },
        //   body: JSON.stringify({ email, password }),
        // });
        // const data = await response.json();
        // if (!response.ok) {
        //   throw new Error(data.message || 'Login failed');
        // }
        // The backend would return a JWT and user data (including role).
        // login(data.user, data.token);

        // --- MOCK AUTHENTICATION LOGIC ---
        let userRole: 'Student' | 'Admin' | 'Instructor' = 'Student'; // Default role
        if (email.toLowerCase().startsWith('admin')) {
            userRole = 'Admin';
        } else if (email.toLowerCase().startsWith('instructor')) {
            userRole = 'Instructor';
        }
        
        const destination = login({ email, role: userRole });
        
        toast({
            title: "Login Successful!",
            description: `Redirecting to your dashboard...`,
        });

        router.push(destination);

    } catch (error: any) {
        toast({
            title: "Login Failed",
            description: error.message || "An unknown error occurred.",
            variant: "destructive",
        });
    } finally {
        setIsLoading(false);
    }
  };


  return (
    <div className="flex min-h-screen items-center justify-center bg-muted/40 p-4">
      <Card className="w-full max-w-sm rounded-2xl shadow-lg">
        <CardHeader className="space-y-1 text-center">
            <div className="flex justify-center mb-4">
                <Logo className="h-12 w-12 text-primary" />
            </div>
          <CardTitle className="text-2xl">Welcome Back</CardTitle>
          <CardDescription>
            Enter your email below to login to your MetricVision LMS account
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleLogin}>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="admin@metricvision.com"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={isLoading}
                />
              </div>
              <div className="space-y-2">
                <div className="flex items-center">
                  <Label htmlFor="password">Password</Label>
                  <Link
                    href="#"
                    className="ml-auto inline-block text-sm underline"
                  >
                    Forgot your password?
                  </Link>
                </div>
                <Input 
                  id="password" 
                  type="password" 
                  required 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="password"
                  disabled={isLoading}
                />
              </div>
              <Button type="submit" className="w-full" disabled={isLoading}>
                {isLoading ? 'Logging in...' : 'Login'}
              </Button>
            </div>
          </form>
            <div className="relative my-6">
                <div className="absolute inset-0 flex items-center">
                    <span className="w-full border-t" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                    <span className="bg-background px-2 text-muted-foreground">
                    Or continue with
                    </span>
                </div>
            </div>
             <div className="grid grid-cols-2 gap-4">
                <Button variant="outline" disabled={isLoading}>
                    <GithubIcon className="mr-2 h-4 w-4" />
                    GitHub
                </Button>
                 <Button variant="outline" disabled={isLoading}>
                    <ChromeIcon className="mr-2 h-4 w-4" />
                    Google
                </Button>
            </div>
          <div className="mt-6 text-center text-sm">
            Don&apos;t have an account?{" "}
            <Link href="/signup" className="underline">
              Sign up
            </Link>
          </div>
           <div className="mt-4 text-center text-sm text-muted-foreground">
              <Link href="/" className="underline underline-offset-4 hover:text-primary">
                &larr; Back to homepage
              </Link>
            </div>
        </CardContent>
      </Card>
    </div>
  )
}
