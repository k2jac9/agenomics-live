# Security Policy

Agenomics Live is an early-stage public demonstration. Do not use it to process real funds, sensitive customer data, or production workloads.

## Reporting
Please do not disclose suspected vulnerabilities in public issues. Contact the repository maintainers privately through GitHub's security advisory feature.

## Scope
Security-sensitive areas include authentication and authorization, commission budgets, execution permissions, evidence integrity, acceptance decisions, settlement state, secrets handling, and deployment configuration.

## Expectations
- All consequential state transitions must be authorized server-side.
- Budget and permission limits must be enforced independently of agent claims.
- Evidence references must be traceable and tamper-evident.
- Demo settlement must never be represented as a real transfer.
- Secrets belong in a managed secret store, never in source control.
