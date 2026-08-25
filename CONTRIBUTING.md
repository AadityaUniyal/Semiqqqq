# Contributing to SentinelIQ

## Development Guidelines

### Build One Vertical Slice at a Time

For each feature:
1. Read current architecture
2. Inspect existing files
3. State files to modify
4. Implement
5. Run tests
6. Fix errors
7. Update documentation
8. Do not rewrite unrelated code
9. Preserve existing contracts
10. Add migrations for schema changes
11. Add tests for security-sensitive behavior

### Definition of Done

A feature is done only when:
- UI works
- API works
- Database works
- Authorization works
- Error handling works
- Loading states work
- Tests pass
- Audit event exists where needed
- Logs are safe (no secrets)
- Docs updated
- No secrets exposed
- Tenant isolation verified
- Edge cases handled

### Never

- Commit secrets or real credentials
- Bypass authorization to make a feature "work"
- Use fake API success responses in production paths
- Invent environment variables without documenting them
- Expose database credentials to the frontend
- Let the LLM execute arbitrary shell commands
- Trust model-generated authorization decisions

### Code Style

- **Python**: Black formatting, Ruff linting, type hints everywhere
- **TypeScript**: ESLint + Prettier, strict mode
- **SQL**: Parameterized queries only via SQLAlchemy
- **Git**: Conventional commits preferred
