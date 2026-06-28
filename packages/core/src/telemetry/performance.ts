export interface Metric {
  id: string;
  name: string;
  value: number;
  rating: "good" | "needs-improvement" | "poor";
  delta: number;
}

export function reportWebVitals(metric: Metric): void {
  // Telemetry dispatch extension point for Web Vitals monitoring
  void metric;
}
