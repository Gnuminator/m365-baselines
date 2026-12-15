---
source: https://learn.microsoft.com/windows-365/enterprise/set-up-omnissa-horizon
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "km2qEj7ZU2BtgqVQJmd+L7aqxK8="
last_modified: Sat, 05 Dec 2026 08:16:21 GMT
learn_updated_at: 2026-04-09T20:41:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-365/enterprise/set-up-omnissa-horizon
sha256: f673298697931f405e1230279293b84ebf37f955a994f26b80e84fe47649a9b4
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Set up Omnissa Horizon for Windows 365 Enterprise

Omnissa Horizon is a cloud-based service that lets you deliver Windows 365 Enterprise desktops to your users from any device and location. With Omnissa Horizon, you can use the power and security of Windows 365 Enterprise, while simplifying the management and deployment of your virtual desktop infrastructure (VDI).

## Set up overview

To set up Omnissa Horizon for Windows 365 Enterprise, follow these steps. The first two steps are explained here at learn.microsoft.com. The remaining steps are explained on the Omnissa web site.

1. [Fulfill requirements](requirements-omnissa-horizon).
2. Turn on the Windows 365 Omnissa connector in Intune.
3. [Configure your Horizon Cloud Service Tenant](https://go.microsoft.com/fwlink/?linkid=2242843).
4. [Configure identity provider](https://go.microsoft.com/fwlink/?linkid=2242843).
5. [Connect Horizon Cloud Service with Windows 365](https://go.microsoft.com/fwlink/?linkid=2242843).
6. [Assign Omnissa licenses to Microsoft Entra users or groups](https://go.microsoft.com/fwlink/?linkid=2242843).

### Turn on the Windows 365 Omnissa connector in Intune

To turn on the Omnissa connector, follow these steps:

1. As an Intune administrator, sign in to [Microsoft Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431), select **Tenant administration**
2. Select **Windows 365 partner connectors** &gt; **Add**.
3. Under **Add connector**, select **Omnissa** in the drop-down list.
4. Next to **Allow people to use Omnissa to connect to their Cloud PCs**, set the toggle to **On** &gt; **Add**.
