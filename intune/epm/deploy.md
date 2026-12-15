---
source: https://learn.microsoft.com/intune/epm/deploy
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "gMA/sfoASdtY9xjbS8vYjI4kmII="
last_modified: Fri, 11 Dec 2026 00:29:42 GMT
learn_updated_at: 2026-12-10T23:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/intune/epm/deploy
sha256: 2224d2b8e8765fcf6a1493b927782c82dbc26443f98364a6e413ce7e2293806d
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Deploy Endpoint Privilege Management with Microsoft Intune - Microsoft Intune

To deploy Endpoint Privilege Management (EPM), start by enabling reporting, then use reports to create rules for elevation. This article describes some common deployment scenarios and outlines the recommended deployment phases for your organization.

- [Windows elevation settings policy](manage-elevation-settings)
- [Windows elevation rules policy](create-elevation-rules)
- [Reusable settings groups](create-elevation-rules#reusable-settings-groups), which are optional configurations for your elevation rules

## Deployment overview

EPM can help control the elevation of applications in Intune. [Local Users and Groups](../device-configuration/endpoint-security/account-protection) can be used to control the local administrators group and transition users from administrators to standard users.

The common deployment phases are:

![The five phases to deploy EPM.](media/deploy/epm-deploy-phases.png)

- **Phase 1: Audit**. Enable EPM client and enable reporting collection using an [elevation settings policy](manage-elevation-settings).
- **Phase 2: Persona identification**. Identity groups of users with common requirements.
- **Phase 3: Build rules**. Use [EPM reports](monitor-reports) to create [elevation rules](create-elevation-rules) for different personas.
- **Phase 4: Monitoring**. Iterate and refine rules, identify new scenarios.
- **Phase 5: Review user privileges**. Identify and optionally move users from administrator to standard user using [Local Users and Groups](../device-configuration/endpoint-security/account-protection#manage-local-groups-on-windows-devices).

    Consider enabling [support approved elevation](manage-support-approvals) so that users can request elevation for apps that aren't covered by rules.

Repeat phases 2 to 5 continuously to ensure your users have least privilege in line with [Zero Trust principles](../fundamentals/zero-trust).

The common deployment scenarios for EPM are:

| Scenario | Local User (Before) | Local User (After) | Example Role | Use Case |
| --- | --- | --- | --- | --- |
| 1 | Admin | Admin | IT Support Technicians | A certain subset of users required ongoing local admin, but you want to gain security improvements by using EPM. |
| 2 | Admin | Standard User | Information Workers | You want to move users with local admin rights to standard users, with minimal disruption. You want to allow them to request an app to run as administrator on occasion. See [Using EPM to transition users from administrator to standard users](tutorial-admin-to-standard-user) |
| 2 | Standard User | Standard User | Developers | You want to allow specific users to *elevate up* without granting local admin rights or using [LAPS](../device-security/laps/overview). |
