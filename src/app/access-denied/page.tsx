
'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuth } from "@/context/auth-context";
import { Lock } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function AccessDeniedPage() {
    const { user } = useAuth();
    const router = useRouter();

    const handleGoBack = () => {
        if (user) {
            switch (user.role) {
                case 'Admin':
                    router.push('/admin/dashboard');
                    break;
                case 'Instructor':
                    router.push('/instructor/dashboard');
                    break;
                default:
                    router.push('/');
            }
        } else {
            router.push('/login');
        }
    }

    return (
        <div className="flex min-h-screen items-center justify-center bg-muted/40 p-4">
            <Card className="w-full max-w-md text-center">
                <CardHeader>
                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-destructive/10 text-destructive mb-4">
                        <Lock className="h-8 w-8" />
                    </div>
                    <CardTitle className="text-3xl">Access Denied</CardTitle>
                    <CardDescription className="text-lg">
                        You do not have permission to view this page.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground mb-6">
                        Your current role is <span className="font-semibold text-foreground">{user?.role || 'Guest'}</span>, which does not have access to this resource.
                    </p>
                    <div className="flex justify-center gap-4">
                        <Button onClick={handleGoBack}>Go to My Dashboard</Button>
                        <Button variant="outline" asChild>
                            <Link href="/support">Contact Support</Link>
                        </Button>
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}
