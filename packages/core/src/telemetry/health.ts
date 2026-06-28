export interface HealthStatus {
  status: "healthy" | "degraded" | "unhealthy";
  timestamp: string;
  uptime: number;
  checks: Record<string, "ok" | "failed">;
}

const startTime = Date.now();

export function getHealthStatus(): HealthStatus {
  return {
    status: "healthy",
    timestamp: new Date().toISOString(),
    uptime: Math.floor((Date.now() - startTime) / 1000),
    checks: {
      kernel: "ok",
      config: "ok",
    },
  };
}
