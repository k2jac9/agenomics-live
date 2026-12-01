# Agenomics Live

A public product demonstration of accountable autonomous work.

Agenomics Live makes an agent-work lifecycle inspectable:

1. **Commission** work with a bounded scope, budget, deadline, and deliverables.
2. **Execute** through an agent or worker while recording events and evidence.
3. **Evaluate** outputs against explicit acceptance criteria.
4. **Accept or reject** with a reasoned, attributable decision.
5. **Settle** a sandbox payment only after the configured acceptance gate.

> **Demo status:** settlement is simulated. No real funds, wallets, or on-chain transactions are used by this application.

## Product principles

- Evidence before claims; decisions link to the records that support them.
- Buyer-controlled acceptance; execution does not imply approval.
- Explicit budgets, permissions, deadlines, and failure states.
- Append-only activity history with clear actor and timestamp attribution.
- Public demo surfaces only; never publish credentials, private keys, internal protocol details, or customer data.

## Architecture

- `apps/web`: Next.js public experience and demo workspace.
- `services/api`: Rust API service (Axum), designed for Cloud Run.
- `infra`: Google Cloud Build and Cloud Run deployment configuration.

The first release uses deterministic demo data so the full workflow can be explored without external credentials. Integration with existing Agenomics components must happen through documented, versioned interfaces. Do not duplicate protocol logic in the presentation layer.

## Local development

### Web
```bash
cd apps/web
npm install
npm run dev
```

### Rust API
```bash
cd services/api
cargo run
```

The API listens on `0.0.0.0:8080` by default. Set `PORT` to override it.

## Google Cloud Run

Deploy the API and web app as separate Cloud Run services. Build images with Cloud Build and store them in Artifact Registry. Use Workload Identity Federation for CI authentication; do not commit service-account keys. Store runtime secrets in Secret Manager.

See [deployment guide](infra/README.md). A Google Cloud project ID and an authenticated deployment identity are required to deploy.

## Security

See [SECURITY.md](SECURITY.md). Report vulnerabilities privately; do not publish exploit details in issues.

## Status

Early scaffold. Interfaces and integration contracts will be added incrementally, with working vertical slices preferred over speculative infrastructure.
