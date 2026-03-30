# Security Policy

## Scope

This project is designed to run locally as a research and demonstration tool. It does not include authentication, authorization, or network-facing security controls.

## Supported Versions

| Version | Supported |
|---------|-----------|
| 0.1.x   | Yes       |

## Reporting a Vulnerability

If you discover a security issue, please report it by opening a GitHub issue with the label `security`. For sensitive disclosures, contact the maintainers directly via the email listed in the repository profile.

## Known Limitations

- The FastAPI backend binds to `localhost` by default. Do not expose it to public networks without adding authentication.
- Model inference accepts arbitrary text input. No input sanitization beyond standard framework protections is applied.
- CORS is configured to allow requests from the local Vite dev server only.
