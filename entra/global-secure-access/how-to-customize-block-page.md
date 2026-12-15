---
source: https://learn.microsoft.com/entra/global-secure-access/how-to-customize-block-page
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "Y/Ek+c7WbqX7x2Y+A6OJsnXQq90="
last_modified: Sat, 05 Dec 2026 09:50:42 GMT
learn_updated_at: 2026-03-25T05:05:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/global-secure-access/how-to-customize-block-page
sha256: 13a59f2e88e876de7513ddcb7dbc8c36ddddf3cfed540b6fc39d3c24c19480d5
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# How to Customize Global Secure Access Block Page - Global Secure Access

## Overview

The custom block page empowers you to customize the default body of the page from, "It's been restricted by your organization." you configure and preview tailored messaging to coincide with your organization's style guide when internet access policies block a user's request to access an internet resource. Use custom block pages to display organization-specific messaging internet access policies block users from accessing websites.

## Prerequisites

- Configure [Transport Layer Security (TLS) inspection](how-to-transport-layer-security).
- Configure [web content filtering](how-to-configure-web-content-filtering) and/or [threat intelligence filtering](how-to-configure-threat-intelligence).
- Ensure you have the [Global Secure Access Administrator role](/en-us/azure/active-directory/roles/permissions-reference) or equivalent role in Microsoft Entra ID assigned.

## Configure a custom block page

1. Navigate to **Global Secure Access** &gt; **Settings** &gt; **Session management** &gt; **Custom Block Page**
2. Switch **Custom body message** to **On**.
3. Configure the Customized body message you would prefer. For example, `Your admin at Contoso has blocked your access.`
4. (Optional) Paste one or multiple clickable links via limited markdown language (for example, `[click here](https://bing.com)`).
5. Preview the customized message with the **Preview** button.
6. Select **Save** to save the custom block page.

![Screenshot showing the preview experience in the admin portal](media/how-to-customize-block-page/custom-block-preview.png)

Note

A known transient issue could result in the configuration failing. The current mitigation is to reconfigure the custom block page and try again.

## Verify the block page

1. From a device with the Global Secure Access client installed and the Internet Access traffic forwarding profile enabled, attempt to navigate to a site that your policy blocks.
2. Observe the block experience and confirm the custom messaging displays.

![Screenshot showing end user experience of the custom block page](media/how-to-customize-block-page/custom-block.png)

## Notes and limitations

- The Custom body message is limited to 1024 Unicode (utf-8) characters.
- Changes to a custom block page might take a few minutes to propagate to active sessions.
- Custom block pages appear for TLS inspected traffic only.
- A known transient issue could result in the configuration failing. The current mitigation is to reconfigure the custom block page and try again.
- Ensure any contact information you publish complies with your organization's privacy policies.
