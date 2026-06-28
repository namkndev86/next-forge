export function generateCorrelationId(): string {
  return `corr-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;
}

export function getTracingHeaders(correlationId?: string): Record<string, string> {
  return {
    "x-correlation-id": correlationId || generateCorrelationId(),
  };
}
