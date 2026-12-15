---
source: https://learn.microsoft.com/windows/client-management/pause-unified-copilot-app-deployment
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "W3VzFUg6VsB5ldo0L3wPPY6Ixe8="
last_modified: Fri, 04 Dec 2026 07:01:21 GMT
learn_updated_at: 2026-11-14T00:47:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/client-management/pause-unified-copilot-app-deployment
sha256: f4bdd80efef1c15edfcb2f7d826130f6262d596f28ae689a1572e95efa57444c
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Pause the unified Microsoft Copilot application deployment

We recommend unifying your Copilot applications. If the unification timeline doesn't align with your timeline, or you find issues with Copilot apps in your organization after unification, you can pause the unification deployment to other devices.

## Contact your customer support agent

Please alert your customer support agent of any issues you face during unification. Customer support will help you troubleshoot and communicate any persistent issues to the engineering team for resolution.

## Pause the unified Microsoft Copilot application deployment

Create and set the PauseCopilotAppUnificationRollout registry key to `1` in the following registry path:

`HKLM\SOFTWARE\WOW6432Node\Microsoft\EdgeUpdate`

Note

You can temporarily defer device unification until November 30, 2026. Starting December 1, 2026, unification will be enabled for all eligible devices, and further deferrals will no longer be available.

## Remediate migrated devices as needed

If you paused unification due to issues with unification, you might wish to [uninstall](/en-us/DeployEdge/microsoft-edge-update-policies) the Microsoft Copilot application and [re-install Microsoft 365 apps](/en-us/microsoft-365/copilot/deploy-microsoft-365-copilot-app).

Once the issue has been resolved, to unify devices:

1. Delete the `PauseCopilotAppUnificationRollout` registry key.
2. Setting the [Install policy](copilot-update-policy-control) to `Force Installs`.
