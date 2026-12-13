# Automating the API Lifecycle: CI/CD Pipeline

## Chosen Tools & Architecture
- **Source Control & CI/CD Platform:** GitHub & GitHub Actions (`.github/workflows/ci-cd.yml`)
- **Runtime & Testing Framework:** Node.js (Express) with Jest & Supertest
- **Target Deployment Environment:** Render Cloud Web Service

## Pipeline Walkthrough
1. **Push to Branch (`main` or `feature/*`):** Automatically triggers the `API CI/CD Pipeline` workflow.
2. **Environment & Build:** Checks out code on `ubuntu-latest`, installs dependencies (`npm ci`), and packages build files (`npm run build`).
3. **Automated Testing:** Executes unit tests (`tests/unit.test.js`) and API integration tests (`tests/integration.test.js`). Any test failure immediately halts the pipeline.
4. **Artifact Creation:** Uploads the verified build folder (`api-release-bundle`) to GitHub Actions storage.
5. **Deployment Gate:** Verifies that all CI jobs succeeded and the push originated from `main`.
6. **Live Deployment:** Calls the Render Deploy Hook via `curl` to release the updated API.
7. **Post-Deployment Verification:** Sends an HTTP GET request to `/health` on the live URL and confirms an `HTTP 200` response.

## How to Manually Trigger the Pipeline
1. Open the repository on GitHub and click the **Actions** tab.
2. Select **API CI/CD Pipeline** from the left sidebar.
3. Click the **Run workflow** dropdown button on the right, select the `main` branch, and click **Run workflow**.
