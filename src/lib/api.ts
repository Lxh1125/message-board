import { supabase } from "./supabase";
import { RATE_LIMIT_WINDOW, RATE_LIMIT_MAX_REQUESTS } from "./constants";

export async function checkRateLimit(
  ip: string,
  endpoint: string,
): Promise<{
  allowed: boolean;
  remainingTime: number;
}> {
  const now = new Date();
  const windowStart = new Date(now.getTime() - RATE_LIMIT_WINDOW);

  const { data: existing } = await supabase
    .from("rate_limits")
    .select("*")
    .eq("ip_address", ip)
    .eq("endpoint", endpoint)
    .gte("reset_at", windowStart.toISOString())
    .single();

  if (existing) {
    if (existing.request_count >= RATE_LIMIT_MAX_REQUESTS) {
      const remainingTime = Math.ceil(
        (new Date(existing.reset_at).getTime() - now.getTime()) / 1000,
      );
      return { allowed: false, remainingTime: Math.max(0, remainingTime) };
    }

    await supabase
      .from("rate_limits")
      .update({
        request_count: existing.request_count + 1,
      })
      .eq("id", existing.id);

    return { allowed: true, remainingTime: 0 };
  }

  await supabase.from("rate_limits").insert({
    ip_address: ip,
    endpoint,
    request_count: 1,
    reset_at: new Date(now.getTime() + RATE_LIMIT_WINDOW).toISOString(),
  });

  return { allowed: true, remainingTime: 0 };
}

export async function getClientIP(): Promise<string> {
  try {
    const response = await fetch("https://api.ipify.org?format=json");
    const data = await response.json();
    return data.ip || "unknown";
  } catch {
    return "unknown";
  }
}
