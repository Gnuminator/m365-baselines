---
source: https://learn.microsoft.com/entra/identity/domain-services/reference-domain-services-tls-enforcement
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "wpv0FEZRjHSjDeg5ADlQ+SQxIy0="
last_modified: Sat, 05 Dec 2026 09:53:33 GMT
learn_updated_at: 2026-06-15T17:40:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/domain-services/reference-domain-services-tls-enforcement
sha256: 88f6f1666aadbb07f9fc3660e81336a0ff358ab23594d1dce8220a43cd7ead30
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# How to migrate to Transport Layer Security (TLS) 1.2 enforcement for Microsoft Entra Domain Services - Microsoft Entra ID

Microsoft is enhancing security by disabling TLS versions 1.0 and 1.1 as communicated on November 10, 2023. While the Microsoft implementation of TLS 1.0 and TLS 1.1 versions isn't known to have vulnerabilities, TLS 1.2 or later versions provide improved security features, including perfect forward secrecy and stronger cipher suites. This change helps protect customer data and ensures compliance with industry standards.

Microsoft Entra Domain Services supports TLS versions 1.0 and 1.1, but they're disabled by default. Domain Services has removed the ability to disable **TLS 1.2 Only Mode**. Customers who disable **TLS 1.2 Only Mode** can enable it.

You can use the Azure portal or PowerShell to enable **TLS 1.2 Only Mode**.

## Prerequisites

You need the [Application Administrator](../role-based-access-control/permissions-reference#application-administrator) and [Groups Administrator](../role-based-access-control/permissions-reference#groups-administrator) roles in Microsoft Entra ID to change security settings such as **TLS 1.2 Only Mode**.

## Identify applications that use deprecated TLS versions

Before you enable **TLS 1.2 Only Mode**, it's important to identify applications that still use TLS 1.0 or 1.1, and update them or replace them with alternatives that support TLS 1.2. For more information about apps that are expected to be impacted, see [TLS 1.0 and TLS 1.1 deprecation in Windows](/en-us/windows/win32/secauthn/tls-10-11-deprecation-in-windows).

# [Azure portal](#tab/portal)
1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as an [Application Administrator](../role-based-access-control/permissions-reference#application-administrator) and a [Groups Administrator](../role-based-access-control/permissions-reference#groups-administrator).
2. Search for **Domain Services**, and select your Domain Services instance.
3. Select **Security Settings**.
4. If **TLS 1.2 Only Mode** is set to **Disable**, the instance enables TLS versions 1.0 and 1.1. Set **TLS 1.2 Only Mode** to **Enable**, and then click **Save**.

    This change may take about 10 minutes to complete as domain security updates are enforced.

    ![Screenshot that shows how to enable TLS 1.2 Only Mode for Domain Services.](media/reference-domain-services-tls-enforcement/enable.png)

Note

Until June 30, 2026, you can select **Disable** to temporarily allow legacy TLS traffic while you update or replace apps that might fail. Select **Enable** again to remain compliant.

# [PowerShell](#tab/powershell)
1. Install the Az.ADDomainServices module:

    ```powershell
    Install-Module -Name Az.ADDomainServices
    ```
2. Connect to the Azure subscription:

    ```powershell
    Connect-AzAccount -Subscription aaaa0a0a-bb1b-cc2c-dd3d-eeeeee4e4e4e
    ```
3. Update the value of **TLS 1.2 Only Mode** by executing these two commands:

    ```powershell
    $domainService = Get-AzADDomainService
    ```

    ```powershell
    Update-AzADDomainService -Name $domainService.Name -ResourceGroupName $domainService.ResourceGroupName -DomainSecuritySettingTlsV1 Disabled
    ```

    This command may take about 10 minutes to complete as domain security updates are enforced.

## Troubleshooting

- Some apps provide logs or error messages when TLS handshakes fail. Use application-level diagnostics to look for errors related to unsupported protocols.
- Until June 30, 2026, you can modify the following PowerShell example to temporarily allow legacy TLS traffic while you update or replace apps:

    ```powershell
    Update-AzADDomainService -Name $domainService.Name -ResourceGroupName $domainService.ResourceGroupName -DomainSecuritySettingTlsV1 Enabled
    ```
- For more troubleshooting help, you can [create an Azure support request](/en-us/entra/fundamentals/how-to-get-support).

---
