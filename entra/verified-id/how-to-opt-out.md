---
source: https://learn.microsoft.com/entra/verified-id/how-to-opt-out
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "WwYYdHaU0kD+x8Z+Ci+RX+C2f+8="
last_modified: Mon, 07 Dec 2026 09:00:52 GMT
learn_updated_at: 2026-12-07T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/verified-id/how-to-opt-out
sha256: 7b3ff013a513dbb2d62c1c22e02a89832e84190a771dc44198ae1dd8b54529b1
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Opt out of Microsoft Entra Verified ID - Microsoft Entra Verified ID

## Overview

Opting out is the process of resetting your Microsoft Entra Verified ID environment.

## When do you need to opt out?

Opting out is a one-way operation. After the process finishes, your Microsoft Entra Verified ID environment is reset. You might need to opt out to:

- Enable new service capabilities.
- Reset your service configuration.
- Switch between the ION and web trust systems.

## What happens to your data?

When you finish opting out of the Microsoft Entra Verified ID service, the following actions occur:

- The decentralized identifier (DID) keys in Azure Key Vault are [soft deleted](/en-us/azure/key-vault/general/soft-delete-overview).
- The issuer object is deleted from the database.
- The tenant identifier is deleted from the database.
- All the verifiable credentials contracts are deleted from the database.

After an opt-out action takes place, you can't recover your DID or conduct any operations on your DID. This step is a one-way operation, and you need to onboard again. Onboarding again creates a new environment.

## Effect on existing verifiable credentials

All verifiable credentials already issued continue to exist. For the ION trust system, they aren't cryptographically invalidated because your DIDs remain resolvable through ION. However, when relying parties call the status API, they always receive a failure message.

## Opt out of Microsoft Entra Verified ID

1. From the **Azure portal**, search for verifiable credentials.
2. Select **Organization Settings** on the leftmost menu.
3. In the section **Reset your organization**, select **Delete all credentials and reset service**.

    ![Screenshot that shows the section on the Organization settings page where you reset your organization.](media/how-to-opt-out/settings-reset.png)
4. Read the warning message and select **Delete & opt out** to continue.

    ![Screenshot that shows Delete &amp; opt out.](media/how-to-opt-out/delete-and-opt-out.png)
