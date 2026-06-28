export interface FeatureFlagService {
  isEnabled(key: string): boolean;
}

class MockFeatureFlagService implements FeatureFlagService {
  isEnabled(key: string): boolean {
    void key;
    return false;
  }
}

export const featureFlags: FeatureFlagService = new MockFeatureFlagService();
