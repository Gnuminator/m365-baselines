---
source: https://learn.microsoft.com/security-exposure-management/defender-cli-cicd
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "pVCxdVlA1l1NrMni4Y/XxB7uX2M="
last_modified: Sat, 05 Dec 2026 09:24:14 GMT
learn_updated_at: 2026-12-05T08:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/security-exposure-management/defender-cli-cicd
sha256: 7eae559a7c95ce846c96df37cad9ad98729c4010f6d5cd21a21b594e757694b9
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# CI/CD example for Defender CLI - Microsoft Security Exposure Management

This sample GitHub Actions workflow downloads Defender CLI at runtime, passes credentials as environment variables, and runs both a file system scan and an AI scan submission. Use it as a baseline and adapt the trigger, path scope, and secret names to match your repository standards.

Important

Don't commit credential values to source control or include them in workflow logs. Rotate secrets regularly and replace them before they expire to avoid pipeline failures.

For instructions on obtaining the required credentials and configuring them as pipeline secrets, see [Configure credentials for CI/CD](defender-cli-authentication#configure-credentials-for-cicd).

```yaml
name: Defender ASPM scan
on: [workflow_dispatch]

permissions:
  contents: read
  id-token: write
  security-events: write

jobs:
  scan:
    runs-on: ubuntu-latest
    env:
      DEFENDER_ASPM_TENANT_ID:     ${{ secrets.DEFENDER_ASPM_TENANT_ID }}
      DEFENDER_ASPM_CLIENT_ID:     ${{ secrets.DEFENDER_ASPM_CLIENT_ID }}
      DEFENDER_ASPM_CLIENT_SECRET: ${{ secrets.DEFENDER_ASPM_CLIENT_SECRET }}
    steps:
      - uses: actions/checkout@v4
      - name: Download Defender CLI
        run: |
          curl -fL -o defender \
            "https://cli.dfd.security.azure.net/public/v2/latest/Defender_linux-x64"
          chmod +x defender
      - run: ./defender scan fs .                            # will run filesystem scans: open source dependencies, secrets, IaC misconfigurations, etc.
      - run: ./defender scan ai-scan ai submit .             # runs MDASH
```
