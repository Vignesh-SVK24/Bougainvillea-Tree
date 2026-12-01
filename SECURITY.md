# Security Policy

## Reporting a Vulnerability
If you discover a security or privacy issue in this static site, please report it responsibly through the repository's GitHub **Security Advisories** (*Security → Advisories → Report a vulnerability*) or by opening a minimal issue without publishing exploit details or sensitive data.

## Safe Dependency Updates
1. Inspect updates before applying:
   ```bash
   npm audit
   npm outdated
   ```
2. Apply non-breaking patches first (`npm audit fix`). Avoid `npm audit fix --force` unless breaking changes are reviewed and tested.
3. Verify the build and site locally before publishing:
   ```bash
   npm run typecheck
   npm run build
   npm run preview
   ```

## Rolling Back a Release
This site is a static bundle deployed to GitHub Pages via `.github/workflows/deploy.yml` from `main`. To roll back a bad release:
1. Identify the last known-good commit on `main` (`git log origin/main --oneline`).
2. Revert the faulty commit(s) on `main` (`git revert <commit>`) and push so the GitHub Pages workflow redeploys from a clean build (or re-run a prior clean workflow in GitHub Actions).
3. Verify the live site at `https://vignesh-svk24.github.io/Bougainvillea-Tree/` loads without console or CSP errors.

## Incident Response (Compromised Account or Site)
1. **Revoke access immediately**: Rotate GitHub passwords, revoke all personal access tokens, SSH keys, and OAuth/GitHub App sessions, and verify 2FA is enabled.
2. **Audit repository & workflows**: Check `git log` on `main`, `.github/workflows/`, and repository collaborators/deploy keys for unauthorized changes.
3. **Restore clean state**: Revert any unauthorized commits on `main`, rebuild `dist/` from a verified clean commit, and redeploy via GitHub Pages.
4. **Notify affected parties**: If unauthorized content was served, inform site maintainers/administrators and review GitHub audit logs.
