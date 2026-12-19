# MISSION: Automotive Marketplace — Core Engineering Remediation

Act as a principal software architect, senior Next.js/TypeScript engineer, application security engineer, database engineer, and DevSecOps specialist.

Your task is to **inspect, repair, test, and harden the existing automotive-marketplace repository for commercial production readiness**.

Repository: `uzzirulzz-cyber/automotive-marketplace`

Work directly in the existing repository. Do not merely produce recommendations. Implement the necessary corrections.

## 1. Mandatory operating rules

- Inspect the actual repository, package configuration, source code, Git history, and CI workflows before editing.
- Establish the current branch, working-tree status, and existing user modifications.
- Preserve all existing legitimate functionality and user changes.
- Do not overwrite, delete, or revert unrelated work.
- Do not fabricate successful tests, security checks, or deployment results.
- Do not introduce mock implementations as substitutes for production functionality.
- Do not disable failing tests or reduce existing coverage thresholds.
- Do not use `--legacy-peer-deps` to conceal dependency incompatibilities.
- Do not expose secrets, API keys, database credentials, tokens, or private configuration.
- Do not deploy, publish, or push changes without explicit authorization.
- Make changes incrementally and verify each major repair.

## 2. Critical: dependency and installation integrity

Investigate the reported Better Auth and Drizzle ORM peer dependency conflict.

1. Inspect `package.json`, `package-lock.json`, and the complete dependency tree.
2. Identify the exact incompatible package versions and their peer dependency requirements.
3. Select mutually compatible, stable package versions.
4. Preserve compatibility with the existing application architecture.
5. Update the lockfile correctly.
6. Remove `--legacy-peer-deps` from installation and CI workflows.
7. Confirm a clean installation using:

   `npm ci`

8. Check for duplicate packages, deprecated dependencies, and known vulnerabilities.
9. Do not blindly upgrade every dependency or introduce unnecessary breaking changes.

**Acceptance criteria:** A clean, reproducible installation succeeds without dependency-resolution bypasses.

## 3. Critical: application security

Perform a security review of the complete application.

### CORS and trusted origins
Inspect `next.config.ts` and all API/CORS configuration.

- Remove wildcard API origins when credentials are enabled.
- Define explicit trusted origins using environment configuration.
- Validate origins against an allowlist.
- Reject unauthorized origins.
- Do not trust arbitrary forwarded headers.
- Ensure development and production origins are handled separately.

### Authentication
Inspect `src/lib/auth.ts` and the complete authentication flow.

The existing `requireAuth()` implementation reportedly calls:

`auth.api.getSession({ headers: new Headers() })`

Investigate this carefully.

- Obtain the actual incoming request headers or cookies using the correct supported Next.js API for the installed version.
- Pass authenticated request context into session retrieval.
- Ensure server components, route handlers, and server actions use the appropriate authentication mechanism.
- Preserve Better Auth compatibility.
- Ensure unauthenticated requests are rejected.
- Ensure role-based authorization is enforced server-side.
- Prevent privilege escalation and insecure direct object references.
- Never rely on frontend-only role checks.

### Additional security checks
Review:

- Environment variable exposure.
- Password and session handling.
- Cookie security settings.
- CSRF protections.
- SQL injection and unsafe database queries.
- Input validation and output encoding.
- Rate limiting.
- Authentication and authorization boundaries.
- File upload validation.
- Payment and webhook verification.
- Sensitive information in logs and error responses.
- Security headers and content security policy.
- Administrative endpoints.
- Dependency vulnerabilities.

Add or repair tests for important security boundaries.

## 4. Critical: CI/CD workflow repair

Inspect `.github/workflows/ci.yml` and all related workflows.

Resolve:

- Incorrect job dependency declarations.
- References to outputs from jobs not declared in `needs`.
- Incorrect Node.js version.
- Inconsistent npm installation behavior.
- Missing lockfile-based dependency caching.
- Missing or incorrectly ordered quality gates.
- Deployment jobs that can run before required checks succeed.

Determine the actual Node.js requirement from `package.json` and the application dependencies.

Build a reliable pipeline with:

1. Checkout.
2. Node.js setup.
3. Dependency installation using `npm ci`.
4. Lint.
5. TypeScript type checking.
6. Unit and integration tests.
7. Coverage verification.
8. Production build.
9. Dependency/security audit.

Ensure every job declares the dependencies and outputs it actually uses.

Do not allow production deployment when mandatory quality gates fail.

## 5. Version and documentation consistency

Inspect:

- `package.json`
- `package-lock.json`
- `README.md`
- `DEPLOYMENT.md`
- `.github/workflows/`
- Next.js and TypeScript configuration.

Resolve the reported mismatch between the documented Next.js version and the actual installed version.

Ensure documentation describes the real application, actual commands, actual dependencies, and supported Node.js version.

Do not claim a feature or integration exists unless it is implemented and verified.

## 6. Database and architecture integrity

Inspect the Neon PostgreSQL and Drizzle ORM integration.

Review:

- Database connection lifecycle.
- Environment validation.
- Schema consistency.
- Migrations.
- Transaction handling.
- Connection failures and retry behavior.
- Query validation.
- Database access boundaries.
- Test database isolation.
- Production versus test configuration.

Preserve the existing lazy database initialization and test utilities unless a demonstrated defect requires changes.

Do not run destructive migrations against production.

## 7. Test quality and coverage

Inspect `vitest.config.ts` and the existing test suite.

Preserve the existing thresholds:

- Lines: 70%
- Functions: 65%
- Branches: 65%
- Statements: 70%

Do not lower thresholds.

Add meaningful tests for:

- Authentication and session retrieval.
- Role-based access control.
- CORS and trusted origins.
- Database error handling.
- Listing creation and updates.
- Dealer and merchant permissions.
- Payment and webhook verification.
- Critical API validation.

Use existing testing conventions and avoid brittle tests.

## 8. Repository hygiene

Review:

- `.gitignore`
- Untracked files.
- Generated artifacts.
- Build output.
- Temporary files.
- Accidental secrets.
- Duplicate configuration.
- Unnecessary dependencies.
- Inconsistent formatting.

Keep legitimate source files, migrations, tests, and documentation.

Never delete files simply because they appear unfamiliar.

## 9. Commercial production readiness

Review the existing automotive marketplace workflows end to end:

- Customer registration and authentication.
- Dealer registration and management.
- Vehicle listing creation and moderation.
- Vehicle search and discovery.
- Listing verification and inspection workflows.
- Fraud prevention and reporting.
- Payments and webhook processing.
- Administrative permissions.
- Database persistence.
- Error handling and operational logging.

Identify broken, incomplete, insecure, or misleading functionality.

Fix verified defects. If an issue requires external credentials, unavailable infrastructure, or a third-party account, document the blocker instead of pretending it is resolved.

## 10. Execution sequence

Work in this order:

**Phase A — Baseline**
- Inspect the repository.
- Record current Git status.
- Inspect dependencies and workflows.
- Run available baseline checks where practical.
- Identify root causes.

**Phase B — Critical repairs**
- Resolve dependency compatibility.
- Repair authentication.
- Fix CORS and security configuration.
- Correct CI job dependencies and Node.js setup.

**Phase C — Quality and architecture**
- Repair database and application defects.
- Add regression tests.
- Correct documentation.
- Clean repository configuration.

**Phase D — Verification**
Run the applicable commands:

- `npm ci`
- `npm run lint`
- `npm run typecheck` (if defined; otherwise use the actual TypeScript validation command)
- `npm test` (or the repository's actual test command)
- `npm run build`
- `npm audit`

Run coverage separately if required by the project scripts.

Resolve failures caused by your changes. Distinguish pre-existing failures from newly introduced failures.

## 11. Final deliverables

At completion, provide a factual engineering report containing:

1. Root causes discovered.
2. Files changed.
3. Dependency versions corrected.
4. Security vulnerabilities fixed.
5. Authentication corrections.
6. CI/CD corrections.
7. Tests added.
8. Commands actually executed.
9. Exact test/build/audit outcomes.
10. Remaining blockers and risks.
11. Production readiness assessment.

Use these statuses:

- FIXED AND VERIFIED
- FIXED BUT NOT FULLY VERIFIED
- NOT FIXED
- BLOCKED BY EXTERNAL REQUIREMENT

**Final objective:** Deliver a stable, secure, maintainable automotive marketplace foundation suitable for commercial release. Prioritize correctness, security, reproducibility, and real functionality over superficial code changes.