"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";

export default function Home() {
  const [loading, setLoading] = useState(false);

  async function pingApi() {
    setLoading(true);
    try {
      const res = await fetch("/api/example");
      const data = await res.json();
      toast.success(`API responded: ${data.message}`);
    } catch {
      toast.error("API call failed — check the server console.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex flex-1 flex-col items-center justify-center px-6 py-16">
      <div className="w-full max-w-2xl space-y-8">
        <div className="space-y-3 text-center">
          <Badge variant="secondary">hackathon-kit</Badge>
          <h1 className="text-4xl font-bold tracking-tight">
            Your project name here
          </h1>
          <p className="text-muted-foreground text-lg">
            Replace this page with your idea. Everything below is wired up
            and working — Button, Card, Badge, and Toast from shadcn/ui, plus
            a sample API route. Delete what you don&apos;t need.
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Wiring check</CardTitle>
            <CardDescription>
              Confirms the frontend can talk to the backend before you build
              anything on top of it.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex items-center gap-3">
            <Button onClick={pingApi} disabled={loading}>
              {loading ? "Pinging..." : "Ping /api/example"}
            </Button>
            <span className="text-muted-foreground text-sm">
              See src/app/api/example/route.ts
            </span>
          </CardContent>
        </Card>

        <p className="text-muted-foreground text-center text-sm">
          See README.md for the full pre-hackathon checklist and demo-day
          playbook.
        </p>
      </div>
    </div>
  );
}
