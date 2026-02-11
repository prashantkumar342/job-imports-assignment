"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useRouter } from "next/navigation";

export default function NotFound() {
  const router = useRouter();

  return (
    <div className=" items-center flex mx-auto">
      <Card className="max-w-lg w-full text-center shadow-sm border">
        <CardContent className="py-16 space-y-6">
          <div className="space-y-2">
            <h1 className="text-5xl font-bold tracking-tight">404</h1>
            <h2 className="text-xl font-semibold">Page not found</h2>
            <p className="text-muted-foreground text-sm">The page you are looking for does not exist or has been moved.</p>
          </div>

          <div className="flex items-center justify-center gap-3">
            <Button onClick={() => router.back()} variant="outline">
              Go Back
            </Button>

            <Button onClick={() => router.push("/dashboard")}>Go Dashboard</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
