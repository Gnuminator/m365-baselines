---
source: https://learn.microsoft.com/microsoft-365-apps/outlook/profiles-and-accounts/control-autodiscover-via-group-policy
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "vecdEBal5l9QY9rMRSUd4zopZPA="
last_modified: Sat, 05 Dec 2026 21:20:39 GMT
learn_updated_at: 2025-05-07T19:43:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365-apps/outlook/profiles-and-accounts/control-autodiscover-via-group-policy
sha256: 6f7ca5b39b2cdeac93d81986eafb2143399e9919a717f65b1308acdeade8fa4e
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# How to control AutoDiscover via Group Policy

*Original KB number:* 2612922

When you view the Outlook policy settings in the Group Policy Object Editor, you only see the following policy setting that's related to `AutoDiscover`:

Automatically configure profile based on Active Directory Primary SMTP address

However, this policy setting only controls whether the startup wizard dialog box appears when Microsoft Exchange mailbox information is available to your domain-joined workstation.

In some scenarios, you may want to control the methods that are used by Outlook to find the `AutoDiscover` service. It depends on the client/server topology, but these methods are used by Outlook:

- SCP lookup
- HTTPS root domain query
- HTTPS `AutoDiscover` domain query
- HTTP redirect method
- SRV record query

By default, Outlook uses one or more of these methods to reach the `AutoDiscover` service. For example, for a computer that isn't joined to a domain, Outlook tries to connect to the predefined URLs (for example, `https://autodiscover.contoso.com/autodiscover/autodiscover.xml`) by using DNS. If that fails, Outlook tries the HTTP redirect method. If it doesn't work, Outlook tries to use the SRV record lookup method. If all lookup methods fail, Outlook can't obtain "Outlook Anywhere" configuration and URL settings.

This article discusses how you can enable or disable the `AutoDiscover` feature and how you can specify which methods for Outlook to use to try to reach the `AutoDiscover` service.

## Deploy the Group Policy template for AutoDiscover

To deploy the custom Group Policy template to control the behavior of the Outlook `AutoDiscover` feature, follow these steps:

1. Download and extract the custom Group Policy template for your version of Outlook from the Microsoft Download Center:

    - Outlook 2016, Outlook 2019, and Outlook for Microsoft 365: https://www.microsoft.com/download/details.aspx?id=49030
    - Outlook 2013: https://www.microsoft.com/download/details.aspx?id=35554
    - Outlook 2010: https://download.microsoft.com/download/C/5/2/C5252326-202E-4674-A5A2-BC9F5C8F53BE/outlk14-autodiscover.adm
    - Outlook 2007: https://download.microsoft.com/download/C/5/2/C5252326-202E-4674-A5A2-BC9F5C8F53BE/outlk12-autodiscover.adm
2. Copy the .adm or .admx file that you downloaded in step 1 to your domain controller:

    Note

    The steps to add the .adm or .admx file to a domain controller vary, depending on the version of Windows that you're running. Also, because you may be applying the policy to an organizational unit (OU) and not to the whole domain, the steps may vary in this aspect of applying a policy. Therefore, check your Windows documentation for more information.
3. Under **User Configuration**, expand Classic Administrative Templates (ADM) or XML‑based administrative template (ADMX) to locate the policy node for your template.
4. To configure the `AutoDiscover` feature, find the **Exchange** node. In the Exchange node, select the **AutoDiscover** node. Double-click the **AutoDiscover** policy setting in the details pane.
5. In the dialog box for the policy setting, select **Enabled** to enable the policy.

    Note

    When you enable the policy setting, the five **Exclude** check boxes under this item are selected. To disable the AutoDiscover feature, make sure that all the check boxes are selected. Or, you can use the five check boxes to specify which discovery methods Outlook AutoDiscover uses to try to reach the AutoDiscover service.
6. After you finish configuring the `AutoDiscover` policy and the information is propagated to your Outlook clients, you can verify that the policies are available to Outlook by examining the following subkey in the registry:

    `HKEY_CURRENT_USER\Software\Policies\Microsoft\Office\<x.0>\Outlook\AutoDiscover`

    Note

    The &lt;x.0&gt; placeholder represents your version of Outlook (12.0 = Outlook 2007, 14.0 = Outlook 2010, 15.0 = Outlook 2013, and 16.0 = Outlook 2016, Outlook 2019 and Outlook for Microsoft 365).

## Methods used to try to reach the `AutoDiscover` service

### SCP object lookup

Outlook performs an Active Directory query for Service Connection Point (SCP) objects.

### Root domain query based on your primary SMTP address

Outlook uses the root domain of your primary SMTP address to try to locate the `AutoDiscover` service. Outlook tries to connect to the following URL based on your SMTP address:

`https://<smtp-address-domain>/autodiscover/autodiscover.xml`

### Query for the Auto-Discover domain

Outlook uses the `AutoDiscover` domain to try to locate the `AutoDiscover` service. Outlook tries to connect to the following URL based on your SMTP address:

`https://autodiscover.<smtp-address-domain>/autodiscover/autodiscover.xml`

### HTTP redirect

Outlook uses HTTP redirection if Outlook can't reach the `AutoDiscover` service through either of the secure HTTPS URLS:

`https://<smtp-address-domain>/autodiscover/autodiscover.xml`

`https://autodiscover.<smtp-address-domain>/autodiscover/autodiscover.xml`

### SRV record query in DNS

Outlook uses an SRV record lookup in DNS to try to locate the `AutoDiscover` service.
