---
source: https://learn.microsoft.com/windows-365/enterprise/set-up-citrix
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "r412sCrTGvZdU3GtCsvMLlUIC7M="
last_modified: Sat, 05 Dec 2026 08:16:21 GMT
learn_updated_at: 2026-04-09T20:41:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-365/enterprise/set-up-citrix
sha256: 4f3a20f8278a9f6d070fd2e7814c9bd920bfe6edce56446a725c5008b67ce241
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Set up Citrix HDX Plus for Windows 365 Enterprise

Citrix HDX Plus for Windows 365 lets you integrate Citrix Cloud with Windows 365. This integration gives you access to Citrix HDX technologies for enhanced Cloud PC security and manageability.

## Set up overview

To set up Citrix HDX Plus for Windows 365 Enterprise, follow these steps. The first two steps are explained here at learn.microsoft.com. The remaining steps are explained on the citrix.com web site.

1. [Fulfill requirements](requirements-citrix).
2. Turn on the Citrix connector in Intune.
3. [Connect Microsoft Entra ID to Citrix Cloud](https://docs.citrix.com/en-us/citrix-hdxplus-w365).
4. [Configure Citrix Workspace](https://docs.citrix.com/en-us/citrix-hdxplus-w365).
5. [Connect Windows 365 to Citrix Cloud](https://docs.citrix.com/en-us/citrix-hdxplus-w365).
6. [Assign Citrix licenses to users](https://docs.citrix.com/en-us/citrix-hdxplus-w365).
7. [Provision Cloud PCs](https://docs.citrix.com/en-us/citrix-hdxplus-w365).

### Turn on the Windows 365 Citrix connector in Intune

To turn on the Citrix connector, follow these steps:

1. As an Intune Administrator, sign in to [Microsoft Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431), select **Tenant administration**
2. Select **Windows 365 partner connectors** &gt; **Add**.
3. Under **Add connector**, select **Citrix** in the drop-down list.
4. Next to **Allow people to use Citrix to connect to their Cloud PCs**, set the toggle to **On** &gt; **Add**.
