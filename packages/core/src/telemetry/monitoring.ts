export interface MonitoringService {
  captureException(error: Error | unknown, context?: Record<string, unknown>): void;
}

class MockMonitoringService implements MonitoringService {
  captureException(error: Error | unknown, context?: Record<string, unknown>): void {
    void error;
    void context;
  }
}

export const monitoring: MonitoringService = new MockMonitoringService();
