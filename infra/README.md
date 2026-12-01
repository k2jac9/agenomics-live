# Google Cloud Run deployment

Deploy two independent services: the Rust API and the Next.js web app.

## Prerequisites
- A Google Cloud project with billing enabled.
- Cloud Run, Cloud Build, and Artifact Registry APIs enabled.
- A Docker repository in the target region.
- An authenticated identity with least-privilege permissions to build and deploy.
- A project ID and region selected by the operator.

## Recommended CI/CD
1. Connect this repository to Cloud Build or GitHub Actions.
2. Authenticate CI with Workload Identity Federation. Do not create or commit long-lived service-account keys.
3. Build `services/api/Dockerfile` and `apps/web/Dockerfile` separately.
4. Push images to Artifact Registry.
5. Deploy each image to Cloud Run with unauthenticated access only if the public demo is intended to be public.
6. Configure the web service's API base URL using a non-secret environment variable.
7. Put credentials and private integration tokens in Secret Manager.

## Manual deployment

Set variables in your shell (do not commit them):

```bash
export PROJECT_ID="your-project-id"
export REGION="northamerica-northeast1"
export REPOSITORY="agenomics-live"
```

Create the Artifact Registry repository once:

```bash
gcloud artifacts repositories create "$REPOSITORY" \
  --repository-format=docker --location="$REGION" \
  --project="$PROJECT_ID"
```

Build and deploy the API:

```bash
gcloud builds submit services/api \
  --tag "$REGION-docker.pkg.dev/$PROJECT_ID/$REPOSITORY/api:latest" \
  --project="$PROJECT_ID"

gcloud run deploy agenomics-live-api \
  --image "$REGION-docker.pkg.dev/$PROJECT_ID/$REPOSITORY/api:latest" \
  --region "$REGION" --platform managed --port 8080 \
  --allow-unauthenticated --project "$PROJECT_ID"
```

Build and deploy the web app:

```bash
gcloud builds submit apps/web \
  --tag "$REGION-docker.pkg.dev/$PROJECT_ID/$REPOSITORY/web:latest" \
  --project="$PROJECT_ID"

gcloud run deploy agenomics-live-web \
  --image "$REGION-docker.pkg.dev/$PROJECT_ID/$REPOSITORY/web:latest" \
  --region "$REGION" --platform managed --port 8080 \
  --allow-unauthenticated --project "$PROJECT_ID"
```

After deployment, set the web service's API URL to the API Cloud Run URL and redeploy. Before production, add authentication, rate limiting, structured audit storage, monitoring, and explicit CORS policy. The initial API is a health/demo-status scaffold, not a production payment or execution service.
