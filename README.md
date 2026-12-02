# SonarQube Security Demo — Crypto Vault

Node.js + Express sample application themed around encryption. **Every security flaw below is intentional** for SonarQube Cloud demos (SAST taint, secrets, weak crypto, SCA/CVEs). Search the codebase for `DEMO:` comments.

> **Not Apache Sling.** This project uses only npm dependencies (lodash, xml2js, serialize-javascript, etc.). If a `sling`-named repository exists in the org from an earlier experiment, delete it separately (see [Remove stray Sling repo](#remove-stray-sling-repo)).

## Quick start

```bash
npm install
npm start
# http://127.0.0.1:3847
```

## SonarQube Cloud capabilities exercised

| Capability | How this repo demonstrates it | SonarQube docs |
|------------|--------------------------------|----------------|
| **Taint analysis / injection** | User input → SQL, shell, file path, reflected HTML | [Taint analysis](https://www.sonarsource.com/solutions/taint-analysis/) |
| **Deeper SAST (JS)** | First-party misuse of third-party sensitive APIs (e.g. lodash `merge` with attacker-controlled objects) | [Deeper SAST blog](https://www.sonarsource.com/blog/sonar-power-of-deeper-sast/) |
| **Dependency CVEs (SCA)** | Pinned vulnerable versions in `package.json` + committed `package-lock.json` | [Analyzing projects for dependencies (SCA)](https://docs.sonarsource.com/sonarqube-cloud/advanced-security/analyzing-projects-for-dependencies-sca) |
| **Reachable CVEs** | **JavaScript:** SCA lists CVEs from lockfiles; **reachability for npm is not supported** (supported for Java/Kotlin, Python, C#/VB.NET). Dependencies are still **imported on live routes** so SCA and deeper SAST apply to real code paths. | Same SCA doc — reachability column for JavaScript |
| **Secrets** | High-entropy fake keys in `config/credentials.js` (not in this README — `.md` is excluded by default) | [Secrets](https://docs.sonarsource.com/sonarqube-cloud/analyzing-source-code/languages/secrets) |
| **SBOM (npm)** | `npm run cyclonedx` → `cyclonedx.json`; Sonar SCA from `package-lock.json`; optional `sonar.sca.sbomImportPaths` | [SCA](https://docs.sonarsource.com/sonarqube-cloud/advanced-security/analyzing-projects-for-dependencies-sca), [Viewing dependencies / SBOM export](https://docs.sonarsource.com/sonarqube-cloud/advanced-security/viewing-dependencies) |
| **CBOM** | Weak crypto rules (MD5, ECB) in app code; **automated CBOM inventory in SonarQube Cloud is early access** and planned languages are **Java, Kotlin, C#, Python, PHP** — **not JavaScript/npm yet** | [What is a CBOM?](https://www.sonarsource.com/resources/library/what-is-a-cbom/) |
| **Hunter Agent** | Logic flaws (e.g. broken access control / IDOR) on vault APIs — see open PR `feat/vault-entries` | [Hunter Agent](https://docs.sonarsource.com/agent-centric-development-cycle/in-your-long-living-branches-the-code-maintenance-loop/hunter-agent) |

## Scan with SonarCloud

1. Create project on [SonarCloud](https://sonarcloud.io) under organization `manish-kapur-sonarsource` (or your org).
2. Set `sonar.projectKey` / `sonar.organization` in `sonar-project.properties`.
3. Export `SONAR_TOKEN` and run:

   ```bash
   npm ci
   npm run cyclonedx   # optional SBOM
   npx @sonar/scan
   ```

4. Or copy `docs/templates/sonarcloud-github-action.yml` to `.github/workflows/sonarcloud.yml` and add `SONAR_TOKEN` as a GitHub secret.

Enable **Advanced Security** on a Team+ plan for full SCA/CVE and SBOM import.

## Intentional findings map

| Demo issue | Location | Expected Sonar category |
|------------|----------|-------------------------|
| SQL injection | `src/db.js` — string concat in SQL | Security hotspot / injection (taint) |
| SQL injection (handler) | `src/routes/vulnerable.js` `/lookup` | Injection (taint) |
| Reflected XSS / HTML | `src/routes/vulnerable.js` `/preview` | XSS (taint) |
| Path traversal | `src/routes/vulnerable.js` `/file` | Path traversal (taint) |
| OS command injection | `src/routes/vulnerable.js` `/ping` | Command injection (taint) |
| Weak hash MD5 / SHA-1 | `config/crypto-weak.js` | Weak cryptography |
| AES-ECB / DES-CBC / static IV / RC4 | `config/crypto-weak.js`, `/api/crypto/*` | Weak cryptography |
| Hardcoded secrets | `config/credentials.js`, `config/runtime-secrets.json` | Secret detection |
| lodash CVE (prototype pollution) | `package.json` + `src/routes/vulnerable.js` `/merge-config` | SCA / dependency risk |
| xml2js CVE | `package.json` + `/parse-xml` | SCA |
| serialize-javascript CVE | `package.json` + `/serialize-state` | SCA |
| Vault IDOR (Hunter) | `src/routes/vault.js` `GET /:entryId` | Hunter Agent — CWE-639 / broken access control |

## CBOM vs SBOM for this Node project

- **SBOM:** Supported for JavaScript via npm manifests and lockfiles, CycloneDX export (`npm run cyclonedx`), and SonarQube Advanced Security dependency analysis.
- **CBOM:** Inventories *cryptographic* assets (algorithms, keys, certificates). Sonar’s **CBOM generation** is separate from SBOM and is **not generally available for JavaScript** in early access; use SAST weak-crypto findings plus `npm run cyclonedx` for supply-chain visibility until JS CBOM is supported.

## Pinned vulnerable dependencies (SCA)

| Package | Pinned version | Used on path |
|---------|----------------|--------------|
| lodash | 4.17.15 | `POST /api/vuln/merge-config` |
| xml2js | 0.4.19 | `POST /api/vuln/parse-xml` |
| serialize-javascript | 1.4.0 | `POST /api/vuln/serialize-state` |

After `npm install`, run `npm audit` locally to see npm advisory IDs; SonarQube Cloud SCA matches its own CVE database from your lockfile.

## Remove stray Sling repo

This deliverable never adds Apache Sling, Maven modules, or Java CVE demos. If someone created a repository named like `sling` or `apache-sling-demo` under `manish-kapur-sonarsource`:

```bash
gh auth login
gh repo delete manish-kapur-sonarsource/<sling-repo-name> --yes
```

## Publish this repo to GitHub

```bash
cd sonarqube-security-demo
git init
git add .
git commit -m "feat: SonarQube Cloud security demo (Crypto Vault)"
gh repo create manish-kapur-sonarsource/sonarqube-security-demo --public --source=. --remote=origin --push
```

If `gh` is not authenticated, create an empty repo in the GitHub UI and:

```bash
git remote add origin https://github.com/manish-kapur-sonarsource/sonarqube-security-demo.git
git branch -M main
git push -u origin main
```

## Ethics

Do not deploy to production. Do not use real credentials. All keys in `config/credentials.js` are fake placeholders for scanner calibration.