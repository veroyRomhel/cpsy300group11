# CPSY 300 - Group 11: Recipe Insights

Team: Adel Tammam (host), Romhel Veroy (repository), Jonah Gile (back end and pipeline)

- Live app: https://ca-recipes-group11.icysea-aea67fe8.canadacentral.azurecontainerapps.io
- API (Function App): https://fn-recipes-group11-1116.azurewebsites.net/api/insights
- Privacy: https://ca-recipes-group11.icysea-aea67fe8.canadacentral.azurecontainerapps.io/privacy

## What it does

A public dashboard of 7,023 recipes, with search. Visitors sign in with GitHub to leave a review; every review's comment is read by Azure AI Language, which adds its sentiment and key phrases, and the dashboard shows them beside the review.

## How it is built

| Part | Where | What |
|---|---|---|
| Web app | `cpsy300group11/` | Next.js on Azure Container Apps (`ca-recipes-group11`), with the container app's built-in GitHub sign-in |
| API | `api/` | Azure Functions (`fn-recipes-group11-1116`): insights, recipes, reviews, processCsv (Event Grid on each CSV upload), storeReview (Service Bus queue `reviews`, then AI Language) |
| Data | Azure Cosmos DB | `recipesdb`: recipes, insights, reviews |

Every connection signs in with a managed identity and the smallest role that works. No key, password or connection string is stored in this repository or in the apps' settings; the GitHub client secret lives in Azure Key Vault and is read by the container app's identity.

## Run locally

    cd cpsy300group11
    npm install
    npm run dev

Then open http://localhost:3000. The back end's tests:

    cd api
    npm install
    npm test

## Deploy

Every merge to main runs a pipeline:

- `.github/workflows/deploy.yml` (web app, when anything outside `api/` changes): builds the image, tags it with the commit ID, pushes it to Azure Container Registry and updates the container app.
- `.github/workflows/deploy-api.yml` (when `api/` changes): builds and tests the Function App and deploys it.

Changes reach main only through a pull request approved by a teammate.

## Tear down

`docs/TEARDOWN.md` lists every command that removes the project from Azure, and what each one removes.
