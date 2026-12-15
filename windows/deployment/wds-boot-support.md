---
source: https://learn.microsoft.com/windows/deployment/wds-boot-support
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "JZK02zfzfdJMmHLf2F8Wh4xUwsA="
last_modified: Fri, 04 Dec 2026 04:54:03 GMT
learn_updated_at: 2026-09-21T23:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/deployment/wds-boot-support
sha256: 18354da618f73b5b0f66f06db0abd4f8b1c65c78aa9ab4d075f6e980035bac2b
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Windows Deployment Services (WDS) boot.wim support

Important

Windows Deployment Services (WDS) is deprecated beginning with the OS version following Windows Server 2025. This includes the inbox WDS role, WDS services, management tools and interfaces, and WDS-provided Preboot Execution Environment (PXE) boot functionality. Begin planning your migration to the recommended alternatives such as [Microsoft Configuration Manager](/en-us/mem/configmgr/osd/understand/introduction-to-operating-system-deployment). For complete details and guidance, see [Windows Deployment Services (WDS) deprecation in the next Windows Server release](https://support.microsoft.com/servicing/os/windows/docs/2026/09/windows-deployment-services-deprecation-in-the-next-windows-server-release).

The operating system deployment functionality of [Windows Deployment Services](/en-us/previous-versions/windows/it-pro/windows-server-2012-r2-and-2012/hh831764%28v=ws.11%29) (WDS) is being partially deprecated. Starting with Windows 11, workflows that rely on **boot.wim** from installation media or on running Windows Setup in WDS mode is no longer supported.

When PXE booting from a WDS server that uses the **boot.wim** file from installation media as its boot image, Windows Setup automatically launches in WDS mode. This workflow is deprecated for Windows 11 and newer boot images. The following deprecation message is displayed:

>
> Windows Setup
>
> Windows Deployment Services client functionality is being partly deprecated. Please visit https://aka.ms/WDSSupport for more details on what is deprecated and what is still supported.

>
> Hands-free Deployment Support
>
> Starting with the April 2026 release, WDS no longer supports hands‑free deployment functionality by default across all supported platforms. Admins should review guidance and follow instructions provided here: [Windows Deployment Services (WDS) Hands-Free Deployment Hardening Guidance related to CVE-2026-0386](https://go.microsoft.com/fwlink/?linkid=2344403).

## Deployment scenarios affected

The following table provides support details for specific deployment scenarios. Boot.wim is the `boot.wim` file obtained from the Windows source files for each specified version of Windows.

| Windows Version being deployed | Boot.wim from Windows 10 | Boot.wim from Windows Server 2016 | Boot.wim from Windows Server 2019 | Boot.wim from Windows Server 2022 | Boot.wim from Windows 11 |
| --- | --- | --- | --- | --- | --- |
| **Windows 11** | Not supported, blocked. | Not supported, blocked. | Not supported, blocked. | Not supported, blocked. | Not supported, blocked. |
| **Windows 10** | Supported, using a boot image from matching or newer version. | Supported, using a boot image from a [currently supported version of Windows 10](/en-us/windows/release-health/supported-versions-windows-client#windows-10-supported-versions). | Supported, using a boot image from a [currently supported version of Windows 10](/en-us/windows/release-health/supported-versions-windows-client#windows-10-supported-versions). | Not supported. | Not supported. |
| **Windows Server 2025** | Not supported. | Not supported. | Not supported. | Not supported. | Not supported. |
| **Windows Server 2022** | Deprecated, with a warning message. | Deprecated, with a warning message. | Deprecated, with a warning message. | Deprecated, with a warning message. | Not supported. |
| **Windows Server 2019** | Supported, using a boot image from a [currently supported version of Windows 10](/en-us/windows/release-health/supported-versions-windows-client#windows-10-supported-versions). | Supported. | Supported. | Not supported. | Not supported. |
| **Windows Server 2016** | Supported, using a boot image from a [currently supported version of Windows 10](/en-us/windows/release-health/supported-versions-windows-client#windows-10-supported-versions). | Supported. | Not supported. | Not supported. | Not supported. |

Note

The following error message might be displayed when attempting to use **boot.wim** on WDS running on Windows Server 2025:

`A media driver your computer needs is missing. This could be a DVD, USB or Hard disk driver. If you have a CD, DVD, or USB flash drive with the driver on it, please insert it now.`

An error message is expected since using **boot.wim** on WDS running on Windows Server 2025 isn't supported.

## Reason for the change

Alternatives to WDS, such as [Microsoft Configuration Manager](/en-us/mem/configmgr/osd/understand/introduction-to-operating-system-deployment), provide a better, more flexible, and feature-rich experience for deploying Windows images.

## Not affected

This change doesn't affect WDS PXE boot. WDS can still be used to PXE boot devices with custom boot images, but **boot.wim** can't be used as the boot image and run Windows Setup in WDS mode.

Windows Setup can still run from a network share. This change doesn't change Workflows that use a custom boot.wim, such as Microsoft Deployment Toolkit (MDT) or Microsoft Configuration Manager.

## Summary

- Windows 11 workflows that rely on **boot.wim** from installation media are blocked. An end to end deployment of Windows 11 using only WDS can't be performed.
- This change doesn't affect Windows 10, Windows Server 2019, and previous operating system versions.
- Windows Server 2022 workflows that rely on **boot.wim** from installation media show a non-blocking deprecation notice. The notice can be dismissed, and currently the workflow isn't blocked.
- Windows Server workflows after Windows Server 2022 that rely on **boot.wim** from installation media are blocked.

If WDS is being used with **boot.wim** from installation media for end-to-end operating system deployment, and the OS version isn't supported, deprecated, or blocked, Microsoft recommends using deployment tools such as Microsoft Configuration Manager, or a non-Microsoft solution that uses a custom boot.wim image.
