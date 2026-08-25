# Security Policy

## Reporting Vulnerabilities

If you discover a security vulnerability, please report it responsibly. Do NOT open a public issue.

## Security Standards

SentinelIQ follows these security baselines:

- **OWASP Top 10:2025** — Web application security
- **OWASP API Security Top 10:2023** — API-specific controls

### Key Security Controls

| Control                    | Implementation                                    |
|----------------------------|---------------------------------------------------|
| Authentication             | bcrypt password hashing, JWT access/refresh tokens |
| Authorization              | RBAC + object-level checks + PostgreSQL RLS        |
| Multi-tenancy              | organization_id on every tenant table + RLS        |
| Input validation           | Pydantic (backend) + Zod (frontend)                |
| SQL injection prevention   | SQLAlchemy parameterized queries only              |
| Rate limiting              | Per-IP, per-user, per-endpoint limits              |
| Secrets management         | Environment variables, never committed             |
| Audit logging              | Structured logs for all sensitive actions           |
| HTTPS                      | Required in production                             |
| Security headers           | CSP, HSTS, X-Frame-Options, etc.                   |
| AI SQL safety              | Read-only role, statement validation, cost limits   |

## Dependency Security

- Dependencies locked with version pins
- Automated vulnerability scanning (planned)
- Container image scanning (planned)
- Minimal base images
- Non-root containers

## References

- https://owasp.org/Top10/2025/
- https://owasp.org/API-Security/editions/2023/en/0x11-t10/
