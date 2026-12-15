---
source: https://learn.microsoft.com/entra/global-secure-access/concept-clients
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "KIi91djFtdA2v9X63cx6xgPh93I="
last_modified: Sat, 05 Dec 2026 09:50:34 GMT
learn_updated_at: 2026-03-25T05:05:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/global-secure-access/concept-clients
sha256: 86cb9325c088d655cac9e6a5b4584bebbfcfe6c255b7e6f7cd5770aa967e755b
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Learn about the Global Secure Access clients for Microsoft Entra Private Access and Microsoft Entra Internet Access - Global Secure Access

## Overview

The Global Secure Access client gives organizations control over network traffic at the end-user computing device. With this client, organizations can route specific traffic profiles through Microsoft Entra Internet Access and Microsoft Entra Private Access. Routing traffic in this method allows for more controls like continuous access evaluation (CAE), device compliance, or multifactor authentication to be required for resource access.

The Global Secure Access client uses a lightweight filter (LWF) driver to acquire traffic. In contrast, many other Security Service Edge (SSE) solutions integrate as a virtual private network (VPN) connection. This distinction allows the Global Secure Access client to coexist with these other solutions. The Global Secure Access client acquires traffic based on the traffic forwarding profiles you configure.

## Available clients

You install the client on a device, such as computer or phone, and then use Global Secure Access settings in the Microsoft Entra admin center to secure the device. Clients are currently available for Windows, Android, macOS, and iOS. For more information about installing the Windows client, see [Global Secure Access client for Windows](how-to-install-windows-client). For more information about installing the Android client, see [Global Secure Access client for Android](how-to-install-android-client). For more information about installing the macOS client, see [Global Secure Access client for macOS](how-to-install-macos-client). For more information about installing the iOS client, see [Global Secure Access client for iOS](how-to-install-ios-client).
