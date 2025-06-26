"use client";

import { useState } from "react";
import { Lightbulb, Loader2, Wand2 } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { getSmartTipAction } from "@/app/actions";
import type { SmartTipOutput } from "@/ai/flows/smart-tips";

export function SmartTipCard() {
  const [tip, setTip] = useState<SmartTipOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const fetchTip = async () => {
    setIsLoading(true);
    setTip(null);
    // In a real app, these values would be dynamic based on user activity.
    const userActions = "User has been viewing the dashboard and inventory pages.";
    const currentContext = "User is currently on the main dashboard.";
    const result = await getSmartTipAction(userActions, currentContext);
    setTip(result);
    setIsLoading(false);
  };

  return (
    <Card className="col-span-1 lg:col-span-2">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 font-headline">
          <Lightbulb className="w-6 h-6 text-primary" />
          AI Smart Tip
        </CardTitle>
        <CardDescription>
          Get contextual guidance to improve your farm management efficiency.
        </CardDescription>
      </CardHeader>
      <CardContent className="min-h-[100px]">
        {isLoading && (
          <div className="flex items-center justify-center h-full">
            <Loader2 className="w-8 h-8 animate-spin text-muted-foreground" />
          </div>
        )}
        {tip && !isLoading && (
          <div className="space-y-4">
            <p className="font-semibold text-foreground">{tip.tip}</p>
            <p className="text-sm text-muted-foreground">{tip.reasoning}</p>
          </div>
        )}
        {!tip && !isLoading && (
           <div className="flex flex-col items-center justify-center text-center text-muted-foreground pt-4">
            <Wand2 className="w-8 h-8 mb-2" />
            <p>Click the button to generate a tip.</p>
          </div>
        )}
      </CardContent>
      <CardFooter>
        <Button onClick={fetchTip} disabled={isLoading}>
          {isLoading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Generating...
            </>
          ) : (
            <>
              <Wand2 className="mr-2 h-4 w-4" />
              Get New Tip
            </>
          )}
        </Button>
      </CardFooter>
    </Card>
  );
}
