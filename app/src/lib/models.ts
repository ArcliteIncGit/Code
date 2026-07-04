import type { Model, Tier } from "@/lib/store";

/**
 * Open-weight model catalog — the single source of truth for the frontend.
 * Model `id`s MUST match the backend tier gates in api/src/routes/chat.ts.
 * Ordered from lowest to highest required tier.
 */
export const TIER_ORDER: Tier[] = ["free", "bronze", "silver", "gold", "diamond"];

export interface ModelInfo {
  id: Model;
  label: string;
  /** Minimum tier required to use this model. */
  minTier: Tier;
}

export const MODELS: ModelInfo[] = [
  { id: "mixtral-7b", label: "Mixtral 7B", minTier: "free" },
  { id: "llama3-70b", label: "Llama 3 70B", minTier: "bronze" },
  { id: "dolphin-r2", label: "Dolphin R2", minTier: "silver" },
  { id: "qwen2.5-72b", label: "Qwen 2.5 72B", minTier: "gold" },
];

/** True if `tier` meets or exceeds `minTier`. */
export function tierMeets(tier: Tier, minTier: Tier): boolean {
  return TIER_ORDER.indexOf(tier) >= TIER_ORDER.indexOf(minTier);
}

/** Models available to the given tier. */
export function modelsForTier(tier: Tier): ModelInfo[] {
  return MODELS.filter((m) => tierMeets(tier, m.minTier));
}

/** The default (lowest-tier) model id — always available. */
export const DEFAULT_MODEL: Model = "mixtral-7b";
