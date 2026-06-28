export interface AnalyticsService {
  track(eventName: string, properties?: Record<string, unknown>): void;
  identify(userId: string, traits?: Record<string, unknown>): void;
}

class MockAnalyticsService implements AnalyticsService {
  track(eventName: string, properties?: Record<string, unknown>): void {
    // Analytics telemetry extension point
    void eventName;
    void properties;
  }

  identify(userId: string, traits?: Record<string, unknown>): void {
    void userId;
    void traits;
  }
}

export const analytics: AnalyticsService = new MockAnalyticsService();
