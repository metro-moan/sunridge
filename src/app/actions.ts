"use server";

import { getSmartTip } from "@/ai/flows/smart-tips";
import type { SmartTipOutput } from "@/ai/flows/smart-tips";

export async function getSmartTipAction(
  userActions: string,
  currentContext: string
): Promise<SmartTipOutput> {
  try {
    const tip = await getSmartTip({ userActions, currentContext });
    return tip;
  } catch (error) {
    console.error("Error getting smart tip:", error);
    return {
      tip: "Could not retrieve a tip at this time. Please try again later.",
      reasoning: "An unexpected error occurred on the server.",
    };
  }
}
