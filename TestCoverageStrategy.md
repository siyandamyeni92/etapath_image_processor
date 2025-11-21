
Test Coverage Strategy & Approach — etapath QA challenge
This test coverage strategy is designed to ensure high reliability, realistic end-to-end validation, and minimal flakiness for the Rails + Turbo Streams + Playwright automation project for Image Processing

 Testing Layers & Scope
Layer	Focus	Tools / Examples
Unit Tests	Rails model validations, business logic, file handling	RSpec / Minitest
Integration Tests	Controller actions, background jobs, Turbo Streams updates	RSpec / Rails test framework
E2E / Functional Tests	Full UI workflows (upload → process → display)	Playwright + TypeScript
API Tests	JSON endpoints for images	Playwright, request tests
Goal: Cover core features at unit & integration level and validate real browser interactions at E2E level.
________________________________________
 Minimum E2E Scenarios (Baseline Coverage)
1.	Image Upload & Processing (Happy Path)
o	Upload a sample image (sample_picture.jpg)
o	Submit form → assert initial status = processing
o	Wait for Turbo Stream → assert status = completed
o	Validate grayscale thumbnail is displayed
2.	Index Ordering & Detail View
o	Ensure newly uploaded images appear at top (updated_at DESC)
o	Click through to detail page → assert correct name and status
3.	Edit Image Name
o	Update image name → assert UI shows new name
4.	Destroy Image
o	Delete image → confirm removal from index
5.	Health Endpoint
o	GET /up → assert HTTP 200
________________________________________
 Recommended Additional Coverage (Extended)
API / JSON Validation
•	/images.json and /images/:id.json
•	Assert key fields: id, name, status, processed_url, created_at
•	Useful for headless CI API validation
Accessibility Smoke Tests
•	Use @axe-core/playwright on key pages
•	Validate contrast, ARIA roles, semantic HTML
Cross-Browser / Device Matrix
•	Chromium (default)
•	WebKit (Safari)
•	Optional: Firefox
•	Headless in CI, headed locally
Negative / Edge Cases
•	Upload unsupported file types
•	Upload files exceeding max size
•	Edit image with invalid name / empty input
•	Delete missing image ID
•	Turbo Stream update failure simulation
Turbo Stream Reliability
•	Avoid fixed sleep()
•	Use waitForSelector() or expect().toBeVisible() with exact text or CSS identifiers
•	Validate async updates after job completion
________________________________________
 Flakiness Mitigation
•	Locator auto-retries: Use Playwright locators rather than raw CSS selectors
Reason:  Locators automatically wait for elements to be attached, visible, and actionable before interacting.
Raw CSS selectors require you to manually add waitForSelector() or sleep(), which is error-prone and brittle.

•	Avoid fixed delays: Never use sleep()
•	Retries in CI: Retry failing tests 2x in CI to mitigate temporary timing issues
•	Wait for server readiness: Use npx wait-on http://127.0.0.1:3000/up before starting tests
•	Separate tests for independent scenarios: Minimize cross-test dependencies
________________________________________
 Test Data Strategy
•	Use fixtures for sample image uploads (test/fixtures/files/sample_picture.jpg)
•	Clean database between runs using db:prepare in CI
•	Seed minimal data for index/order tests
•	Optionally simulate failed background jobs with test-only flags
________________________________________
 CI / Automation Strategy
•	Run full Playwright suite in GitHub Actions on every PR and push
•	Services: PostgreSQL 16 (CI DB)
•	Rails server started in test environment before tests run
•	Video, screenshots, and trace uploaded as artifacts on failure
________________________________________
 Coverage Metrics & Monitoring
•	Functional coverage: E2E tests cover core flows (upload → process → CRUD)
•	API coverage: Validate JSON endpoints
•	UI coverage: Turbo Stream updates, responsive behavior, and thumbnails
•	Flake monitoring: CI retries + video/trace for debugging intermittent failures
________________________________________
 Future / Proposed Enhancements
•	Add visual regression tests for grayscale image thumbnails
•	Expand API tests to full CRUD with schema validation
•	Add background job failure simulation tests
•	Include cross-device / mobile viewport tests
•	Introduce Dockerized dev & CI environment for reproducible builds
•	Extend accessibility testing across all pages
________________________________________
 Design Decisions & Trade-offs
•	Playwright chosen over Cypress for better multi-browser support and async handling
•	Turbo Streams require locator-based waits instead of sleep → reduces flakiness
•	PostgreSQL chosen over SQLite for CI parity and background job consistency
•	Retries enabled only in CI to preserve local feedback fidelity
________________________________________
 Summary
This test coverage strategy ensures:
1.	Reliable E2E automation for async workflows
2.	Multi-layered validation (Unit → Integration → E2E)
3.	CI-ready, flake-resistant tests
4.	Room for incremental future improvements (visual, API, accessibility)

