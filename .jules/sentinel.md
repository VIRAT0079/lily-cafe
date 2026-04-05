## 2025-05-15 - Security Hardening & Defense in Depth
**Vulnerability:** Multiple security gaps: hardcoded JWT secret fallback, missing security headers, lack of rate limiting on sensitive endpoints, and insufficient input validation.
**Learning:** Even modern frameworks and cloud-based databases (like Supabase) don't automatically provide all necessary application-level security controls like rate limiting and strict input validation.
**Prevention:**
1. Always use `helmet` for standard security headers in Express apps.
2. Implement `express-rate-limit` on all public POST endpoints to prevent brute-force and DoS.
3. Never use hardcoded secrets, even as fallbacks. Ensure the application fails to start if critical secrets are missing in production.
4. Add basic length and format validation on all user-facing inputs to prevent malicious payloads.
