

README.md — etapath_QA_challenge (Rails + Playwright E2E Framework)
etapath_QA_challenge — Image Processor (Rails + Playwright E2E)

A complete end-to-end QA automation framework combining:

Ruby on Rails 7 (image processing app)

Playwright + TypeScript (E2E UI automation)

PostgreSQL (storage)

Turbo Stream UI updates (async status updates)

GitHub Actions CI (headless cross-browser automation)

This framework demonstrates modern QA engineering practices including async validation, flake mitigation, Turbo stream synchronization, multi-browser execution, and CI automation.

📦 Project Structure
etapath_image_processor/
├── app/
│   ├── models/              # Image model
│   ├── controllers/         # Images + Health endpoints
│   ├── views/               # Rails views using Turbo Streams
│
├── config/
│   └── database.yml         # Local DB
│   └── database.yml.ci      # CI DB config
│
├── test/fixtures/files/     # Playwright sample image
│
├── playwright/
│   ├── tests/
│   │   ├── image.e2e.spec.ts
│   │   └── health.spec.ts
│   └── fixtures/
│       └── files/sample_picture.jpg
│
├── package.json
├── tsconfig.json
├── Gemfile
└── README.md

🚀 Requirements
Tool	Version
VSCode	latest
Ruby	3.2.x
Rails	7.1.x
Node.js	18+
PostgreSQL	14+
npm or yarn	latest
Playwright	latest
🔧 Local Setup Instructions
1. Install Ruby

Recommended: rbenv

rbenv install 3.2.2
rbenv global 3.2.2


Install Rails:

gem install rails

2. Install PostgreSQL & Tools

Download Windows installer:
https://www.postgresql.org/download/windows/

Make sure you select:

✔ PostgreSQL Server
✔ Command Line Tools (this includes pg_config)
✔ pgAdmin
✔ Development headers

Verify installation:

psql --version
pg_config --version


If pg gem fails:

bundle config build.pg --with-pg-config="C:/Program Files/PostgreSQL/16/bin/pg_config.exe"
bundle install

3. Install Rails Dependencies

Run inside project folder:

bundle install

4. Install Playwright
npm install
npx playwright install --with-deps

🗄 Database Setup
bin/rails db:create
bin/rails db:migrate


Or simply:

bin/rails db:prepare

▶️ Run the Application

Start Rails:

bin/rails server


Visit the app:

http://localhost:3000


Health endpoint:

/up

📸 Application Features
✔ Image Upload

Upload an image

Background job processes → grayscale

Turbo stream updates UI (status: processing → completed)

✔ Image Index

Sorted by updated_at DESC

Shows thumbnails once processing completes

✔ Image Details

Name

Status

Original + processed version

✔ CRUD

Edit name

Delete image

🧪 Playwright E2E Testing

Run all tests:

npx playwright test


Run headed locally:

npx playwright test --headed


Run one test:

npx playwright test playwright/tests/image.e2e.spec.ts


Show report:

npx playwright show-report

📋 Included E2E Test Scenarios
1️⃣ Upload & Process Image (Happy Path)

Go to /images/new

Upload sample file

Status should show processing

Wait for Turbo → completed

Validate thumbnail exists

2️⃣ Index Ordering & Detail View

Ensure new image appears first
Open show page
Validate status

3️⃣ Edit Image Name

Change name
Confirm UI updates

4️⃣ Destroy Image

Delete
Ensure removed from index

5️⃣ Health Endpoint

/up returns HTTP 200

✨ Proposed Additional Test Coverage
✔ JSON API Tests

Endpoints:

/images.json

/images/:id.json

Check:
id, name, status, processed_url, created_at

✔ Accessibility Smoke Tests

Using Axe:

import { AxeBuilder } from '@axe-core/playwright';

✔ Cross-Browser Tests

Chromium

WebKit

Firefox (optional)

✔ Negative Scenarios

Upload invalid file

Upload unsupported type

Missing image ID

Edit with invalid values

✔ Turbo Stream Validation

Wait for specific Turbo markers, not timing:

await page.waitForSelector('text=completed');

🌪 Flakiness Mitigation Strategy

This project uses strong anti-flake techniques:

✔ Never use sleep()

Bad:

await page.wait(3000);


Good:

await expect(locator).toBeVisible();

✔ Auto-retrying Playwright Locators

Locators retry internally → fewer flakes.

✔ Retries in CI

Configured in playwright.config.ts:

retries: process.env.CI ? 2 : 0

✔ Turbo Stream Wait Patterns

Turbo updates are asynchronous — we validate UI changes, not background jobs.

✔ Server readiness checks in CI
npx wait-on http://127.0.0.1:3000/up





.................................................................................................



RADEME how to run locally and on CI
# etapath_image_processor — Image Processor (Rails + Playwright E2E)

## Overview
Rails 7.1 app (Ruby 3.2) that supports image upload, asynchronous processing, Turbo updates, and Playwright E2E tests.

## Quickstart (Windows)

1. Ensure prerequisites:
   - Ruby 3.2.x (with MSYS2 devkit)
   - PostgreSQL 14+
   - Node 18+
   - 7-Zip (if using .7z)
2. Open **MSYS2 MinGW 64-bit** shell for native gems or PowerShell for general tasks.
3. From project root (where `Gemfile` is):
   ```powershell
   gem install bundler
   bundle config build.pg --with-pg-config="C:/Program Files/PostgreSQL/16/bin/pg_config.exe"
   bundle install
   bundle exec rails active_storage:install
   bundle exec rails db:create db:migrate
   npm install
   npx playwright install --with-deps
   bundle exec rails server
   
   4.
Visit http://localhost:3000
 and health at /up