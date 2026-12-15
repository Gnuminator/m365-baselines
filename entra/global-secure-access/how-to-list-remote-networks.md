---
source: https://learn.microsoft.com/entra/global-secure-access/how-to-list-remote-networks
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "YP/iu+7SoViFeQnyk+R2xdHd2Y4="
last_modified: Sat, 05 Dec 2026 09:50:44 GMT
learn_updated_at: 2026-03-25T22:09:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/global-secure-access/how-to-list-remote-networks
sha256: 6bd65274e9213153aef1053c97df776875508e81d636b41befdf95495eb12b7a
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# How to list remote networks for Global Secure Access - Global Secure Access

## Overview

Reviewing your remote networks is an important part of managing your Global Secure Access deployment. As your organization grows, you add more remote networks. You use the Microsoft Entra admin center or the Microsoft Graph API.

## Prerequisites

- A **Global Secure Access Administrator** role in Microsoft Entra ID.
- The product requires licensing. For details, see the licensing section of [What is Global Secure Access](overview-what-is-global-secure-access). If needed, you can [purchase licenses or get trial licenses](https://aka.ms/azureadlicense).

## List all remote networks using the Microsoft Entra admin center

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com).
2. Browse to **Global Secure Access** &gt; **Connect** &gt; **Remote networks**. All remote networks are listed.
3. To view the details, select a remote network.

## List all remote networks using the Microsoft Graph API

1. Sign in to [Graph Explorer](https://aka.ms/ge).
2. Select `GET` as the HTTP method from the dropdown.
3. Set the API version to beta.
4. Enter the following query.

    ```
       GET https://graph.microsoft.com/beta/networkaccess/connectivity/branches
    ```
5. Select the **Run query** button to list the remote networks.
