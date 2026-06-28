# End-to-End (E2E) Testing Guide with Playwright

End-to-End tests validate critical user journeys against production application bundles running in real browser environments.

## E2E Guidelines
1. **Test User Journeys, Not Micro-Interactions**: E2E tests verify complete business flows (e.g., authentication -> dashboard navigation -> organization user review).
2. **Resilient Selectors**: Prefer accessible role and text selectors (`page.getByRole('button', { name: /submit/i })`) over fragile CSS classes or internal DOM structures.
3. **Environment Isolation**: E2E tests execute against dedicated test database environments or mocked backend API endpoints.
