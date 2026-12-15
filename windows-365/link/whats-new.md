---
source: https://learn.microsoft.com/windows-365/link/whats-new
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "hT161z2Z/jH5s8j22jfBaHEQCHI="
last_modified: Fri, 11 Dec 2026 08:20:15 GMT
learn_updated_at: 2026-12-11T00:54:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-365/link/whats-new
sha256: 294c17f8fa513b68fb4dc4e749f7192fc86d9c5cbba5fe7b43221654176a19d7
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# What's new in Windows 365 Link

Learn what new features are available in Windows 365 Link.

For information about Windows 365 Enterprise new features, see [What's new in Windows 365 Enterprise](../enterprise/whats-new).

## Week of December 7, 2026

### Plugin configuration (preview)

You can configure Zoom VDI and Cisco Webex VDI plugins on Windows 365 Link devices to optimize meetings by offloading audio and video processing from the Cloud PC to the local device. Use a remote connection experience policy in Microsoft Intune to enable automatic plugin installation when users connect to targeted Cloud PCs. For setup instructions and prerequisites, see [Plugin configuration (preview)](plugin-configuration).

### New build released: Windows 365 Link December Quality Update version 26300.10248

#### Diagnostic reports

After signing in, you can view the mobile device management (MDM) diagnostic report from **Quick Settings**: go to **About** &gt; **Diagnostic reports**. This is the same MDM Diagnostic Information report that Windows creates, which shows the device's management settings, policies, and certificates. For more information, see [Collect MDM logs](/en-us/windows/client-management/mdm-collect-logs). The **Licensing** and **Device** tabs aren't available yet. Depending on the policies you've configured, the MDM report might show some errors.

#### Sign-in, menu, and accessibility

Fixed an issue where, after you signed in without an internet connection, the **No Internet** screen on some devices didn't show available Wi-Fi networks, so you couldn't connect. The Connection Center actions menu shows all available Cloud PC actions. Press **Windows logo key** + **Minus sign (-)** on the work or school sign-in screen to zoom out with Magnifier.

#### Other improvements and fixes

The Wi-Fi network list in **Quick Settings** has an updated design, and you can now forget a saved network from the list. This update also improves keyboard focus in dialogs and menus, and Narrator support.

### Week of November 16, 2026

#### Security updates

This update addresses potential security vulnerabilities that might allow escalation of privilege, denial of service, or information disclosure.

#### Windows Update name

- Microsoft Corporation System Hardware Update (200.0.7.0)
- Microsoft Corporation System Hardware Update (200.0.8.0)

| Driver Version | Device Manager |
| --- | --- |
| 24.70.0.4 | Intel(R) Wireless Bluetooth(R) - Bluetooth |
| 24.70.0.3 | Intel(R) Wi-Fi 6E AX211 160MHz - Network adapters |

### Week of November 9th, 2026

### New build released: Windows 365 Link November Quality Update version 26300.9974

#### Windows 11, version 26H2 rollout

Windows 11, version 26H2 is rolling out to Windows 365 Link devices, increasing the OS build number from 26200 to 26300. Some devices may receive the quality update before 26H2; most should need only one restart when both updates are installed together.

#### User-initiated device reset

Device reset is now available everywhere via Quick Settings. By default, users can reset their device while preserving enrollment. Admins can control both the type of reset available and where users can initiate the reset. To learn more, see [Wipe or reset Windows 365 Link device](/en-us/windows-365/link/wipe-reset-windows-365-link)

#### Update restart deferral

Windows 365 Link now more reliably postpones update restarts while the device is in use.

#### Bug fixes and performance improvements

This update improves keyboard focus visibility for the Return to Cloud PC and sign-out buttons in high contrast mode, detection of an unresponsive sign-in screen, and update error messaging when the device is offline.

#### Security updates

This build includes the security updates described in [November 2026 Security Updates](https://msrc.microsoft.com/update-guide/releaseNote/2026-Nov)

### Week of October 12th, 2026

### New build released: Windows 365 Link October Quality Update version 26200.9711

#### More reliable Cloud PC connections

If something goes wrong with your Cloud PC connection, it no longer affects the rest of Windows 365 Link. Your device stays responsive, so you can get back to your Cloud PC faster.

#### Windows 365 Flex naming

Windows 365 Frontline is now [Windows 365 Flex](/en-us/windows-365/enterprise/introduction-windows-365-flex). Cloud PC cards on Windows 365 Link now show **Flex** and **Flex Shared** instead of **Frontline** and **Frontline Shared**. These Cloud PCs work the same as before.

#### Bug fixes and performance improvements

We've made accessibility improvements and improved connection and display reliability. This update fixes an issue that could cause black boxes or other graphics glitches during a Cloud PC session. Cloud PC cards now show the correct status icon while a Flex Cloud PC is starting or turned off. When a Cloud PC is busy, the error messages are clearer, and you now see a confirmation when you copy connection details.

#### Security updates

This build includes the security updates described in [October 2026 Security Updates](https://msrc.microsoft.com/update-guide/releaseNote/2026-Oct).

### Week of September 8th, 2026

### New build released: Windows 365 Link August Quality Update version 26200.9445

#### Bug fixes and performance improvements

This update includes a fix for an issue that could cause the sign-in screen to become unresponsive after an OS update or during update checks. It also includes security updates, improves setup reliability and Bluetooth pairing, enhances keyboard navigation across Cloud PC screens and diagnostic reports, and addresses issues with Wi-Fi accessibility and Magnifier behavior.

#### Security updates

This build includes the security updates described in [September 2026 Security Updates](https://msrc.microsoft.com/update-guide/releaseNote/2026-Sep)

### Week of August 10, 2026

### New build released: Windows 365 Link August Quality Update version 26200.9168

#### Device Update Indicator

The Power button now shows an indicator when an update is pending installation and requires your action. As the grace period approaches, the Power button also displays an *Update available* label.

#### Serial device support

Windows 365 Link now redirects local serial ports to Cloud PC sessions, so apps that rely on connected serial devices can use them during a session.

#### Connection status and details

Connection Center marks the active Cloud PC with a green checkmark when more than one Cloud PC is available, and connection details are available from the actions menu.

#### Tenant wallpaper branding

Windows 365 Link sign-in screens can now display your organization’s background wallpaper. This creates a consistent, branded experience for your users and builds on support for your organization’s name and logo (available since April 2026, Build 26200.8246), and now wallpaper (available starting August 2026, Build 26200.9168). The experience automatically scales across all screens and monitors for a consistent, full-screen experience.

#### Security updates

This build includes the security updates described in [August 2026 Security Updates - Release Notes - Security Update Guide - Microsoft.](https://msrc.microsoft.com/update-guide/releaseNote/2026-Aug)

#### Bug fixes and performance improvements

We’ve made a variety of fixes to improve quality, and overall experience. This includes fixes for sign in and setup reliability, wake behavior and more.

### Week of August 3, 2026

#### Security updates

This release includes updates that help address Intel graphics, chipset, and processor advisories ([INTEL-SA-01356](https://www.intel.com/content/www/us/en/security-center/advisory/intel-sa-01356.html), [INTEL-SA-01371](https://www.intel.com/content/www/us/en/security-center/advisory/intel-sa-01371.html), [INTEL-SA-01372](https://www.intel.com/content/www/us/en/security-center/advisory/intel-sa-01372.html), [INTEL-SA-01427](https://www.intel.com/content/www/us/en/security-center/advisory/intel-sa-01427.html), [INTEL-SA-01428](https://www.intel.com/content/www/us/en/security-center/advisory/intel-sa-01428.html), and [INTEL-SA-01441](https://www.intel.com/content/www/us/en/security-center/advisory/intel-sa-01441.html)). It also addresses potential security vulnerabilities that may allow escalation of privilege, denial of service, or information disclosure ([CVE-2026-6727](https://www.cve.org/CVERecord?id=CVE-2026-6727) and [CVE-2026-6726](https://www.cve.org/CVERecord?id=CVE-2026-6726)).

#### Windows Update name

· Microsoft Corporation System Hardware Update (200.0.6.0)

· Microsoft Corporation System Hardware Update (200.0.7.0)

| Driver Version | Device Manager |
| --- | --- |
| 18.25.1777.1 | Surface ME - Firmware |
| 12.102.143.0 | Surface UEFI - Firmware |
| 2603.9.4.0 | Intel(R) Management Engine Interface #1 - System devices |
| 7.2.4.1 | Surface TPM - Firmware |
| 32.0.101.7085 | Intel(R) Graphics - Display adapters |
| 32.0.101.7085 | Intel(R) Graphics - Extensions |

## Week of July 13, 2026

### New build released: Windows 365 Link July Quality Update version 26200.8875

#### Connection security

Improved protection for remote connections, audio setup, display information, and clipboard files.

#### License policies

Resolved an issue where WAM sign in would fail unexpectedly.

#### Connection reliability

Improvements to error handling during connection attempts and connection reliability during network drops

#### Device Reset

You can now initiate a full [Device Reset](wipe-reset-windows-365-link#quick-settings-reset) during OOBE only from the quick settings (i) menu.

#### Security updates

This build includes the security updates described in [July 2026 Security Updates - Release Notes - Security Update Guide - Microsoft.](https://msrc.microsoft.com/update-guide/releaseNote/2026-Jul)

#### Bug fixes and performance improvements

We’ve made a variety of fixes to improve quality, and overall experience.

## Week of June 8, 2026

### New build released: Windows 365 Link June Quality Update version 26200.8655

#### Refreshed Cloud PC device cards

Cloud PC cards have an updated design with a new details panel and improved loading indicators. You can quickly see more device information, including operating system and device details.

#### Bug fixes and performance improvements

We’ve made a range of updates to improve reliability, accessibility, and overall experience. This includes enhanced Narrator and keyboard support, security fixes, and fixes for keyboard Bluetooth pairing, settings navigation, updates in the table below, and more.

| Driver Version | Device Manager |
| --- | --- |
| 4.100.139.0 | Surface System Aggregator - Firmware |
| 131.0.422.0 | Surface Integration - System devices |

## Week of May 11, 2026

### New build released: Windows 365 Link May Quality Update version 26200.8457

#### Government Cloud Support (GCC/GCCH)

Windows 365 Link now supports connectivity to Windows 365 Government Cloud PCs in GCC and GCCH environments, bringing the Cloud PC device experience to government customers. To learn more, go here [What is Windows 365 Government?](/en-us/windows-365/enterprise/introduction-windows-365-government)

#### Language & Localization Enhancements

This update adds expanded keyboard layouts and improved font rendering for mixed-language text. Whether you're navigating sign-in, settings, or typing in your preferred language, the experience adapts to you.

#### Disk Space Usage visibility in Intune

You can now view disk space usage for Windows 365 Link devices in Intune, providing insight into device health. You can do so by going to Hardware &gt; storage when looking at the device details for a particular Link device.

#### Bug fixes and performance improvements

We made a variety of fixes, performance improvements and more.

## Week of April 13, 2026

### New build released: Windows 365 Link April Quality Update version 26200.8246

#### Product improvements and bug fixes

With this release, all Windows 365 Link devices move to 25H2, providing customers with continued access to the latest quality updates. The OS build update from 26100 to 26200 also provides clear validation that devices are running on the latest supported platform.

#### Tenant branding for Company Logo and Name

You can now personalize the Windows 365 Link experience to reflect your organization’s identity, creating a more familiar and trusted environment for users from the moment they sign-in.

Using [Personalization CSP](/en-us/windows/configuration/background/) in Microsoft Intune, organizations can now:

- Display [company logo](/en-us/windows/client-management/mdm/personalization-csp#companylogourl) across managed devices
- Display [company name](/en-us/windows/client-management/mdm/personalization-csp#companyname) across managed devices

Branding assets must be hosted on publicly accessible endpoints (HTTP/HTTPS), local disk, or script‑based installation isn’t supported. Supported image formats include: .jpg, .jpeg, and .png.

#### Bug fixes and performance improvements

Performance improvements in setup and sign‑in experience.

## Week of March 23, 2026

### Documentation

#### New recovery option available: Bare Metal Recovery (BMR) for Windows 365 Link

Bare Metal Recovery (BMR) is now supported for Windows 365 Link devices. This feature enables IT administrators to recover devices by reimaging them using external recovery media when remote management or in-device reset options are unavailable. See the [Bare Metal Recovery](/en-us/windows-365/link/wipe-reset-windows-365-link#bare-metal-recovery-bmr) section in [Wipe or reset Windows 365 Link](/en-us/windows-365/link/wipe-reset-windows-365-link).

## Week of March 9, 2026

### New build released: Windows 365 Link March Quality Update version 26100.8037

#### Product improvements and bug fixes

This update improves reliability across sign‑in, connectivity, and recovery experiences. Enhancements to accessibility, visual consistency, and diagnostics make it easier for users to get productive quickly.

Additionally, we’ve published a set of short, easy‑to‑consume videos covering Windows 365 Link best practices from initial setup to daily use to help you get most out of solution, see [Quick Start Videos | Microsoft Learn](/en-us/windows-365/link/guidevideos).

## Week of February 9, 2026

### New build released: Windows 365 Link February Quality Update version 26100.7840

#### Product improvements and bug fixes

This release delivers reliability and accessibility improvements, including more stable sign‑in and Cloud PC connections when changing displays, visible progress during update installation, improved keyboard navigation so you can tab to everything you see, and more.

Additionally, this release includes updates that help address Intel advisories ([INTEL-SA-01398](https://www.intel.com/content/www/us/en/security-center/advisory/intel-sa-01398.html), [INTEL-SA-01315](https://www.intel.com/content/www/us/en/security-center/advisory/intel-sa-01315.html), and [INTEL-SA-01396](https://www.intel.com/content/www/us/en/security-center/advisory/intel-sa-01396.html)). It also corrects issues related to incorrect device chassis type, serial numbers, and model names. This release further resolves an issue where devices in certain regions were using reduced Wi‑Fi power levels instead of the appropriate country-specific settings. The components installed will vary based on your device configuration.

| Driver Version | Device Manager |
| --- | --- |
| 2540.8.7.0 | Intel(R) Management Engine Interface #1 - System devices |
| 11.104.143.0 | Surface UEFI - Firmware |
| 18.22.1710.1 | Surface ME - Firmware |
| 23.160.0.4 | Intel(R) Wi-Fi 6E AX211 160MHz - Network adapters |
| 23.160.0.9 | Intel(R) Wireless Bluetooth(R) - Bluetooth |

## Week of January 12, 2026

### New build released: Windows 365 Link January Quality Update version 26100.7623

This update has general bug fixes and quality improvements.

## Week of December 8, 2025

### New build released: Windows 365 Link December Quality Update version 26100.7462

#### Improved Sign-in Experience with Web Account Manager (WAM) Interactive Support

Windows 365 Link now supports a broader set of interactive authentication experiences when connecting to Cloud PCs with support of Web Account Manager (WAM) interactive flows, improving the sign-in experience. With WAM interactive functionality:

- It's no longer a hard requirement to create a Conditional Access policy enforcing MFA on the user action of register or join devices to use Windows 365 Link in your environment. Please note: implementing such a Conditional Access policy is still a best practice and highly recommended from Microsoft.
- Windows 365 Link can work with a broader range of Conditional Access policy configurations on Windows 365 cloud resources within your environment such as use of sign-in frequency conditions or use of authentication strengths.
- Users can be prompted for consent during sign-in when needed such as first connection to a Single Sign‑On (SSO) enabled Cloud PC.

This enhancement enables Windows 365 Link to work with a wider range of Conditional Access policy configurations within your environment to better align with your organization’s security requirements.

#### Product improvements and bug fixes

This release has improvements, including sign-in reliability, performance optimizations, Bluetooth menu enhancement, and more.

Additionally, this release includes updates that help address Intel chipset and graphics advisories ([INTEL‑SA‑01280](https://www.intel.com/content/www/us/en/security-center/advisory/intel-sa-01280.html) and I[NTEL‑SA‑01259](https://www.intel.com/content/www/us/en/security-center/advisory/intel-sa-01259.html)). These updates help improve overall device stability. The components installed will vary based on your device configuration.

| Driver Version | Device Manager |
| --- | --- |
| 32.0.101.6737 | Intel(R) Graphics - Extensions |
| 32.0.101.6737 | Intel(R) Graphics - Display adapters |
| 18.20.1647.1 | Surface ME - Firmware |
| 2512.7.3.0 | Intel(R) Management Engine Interface #1 - System devices |
| 10.109.143.0 | Surface UEFI - Firmware |

## Week of November 10, 2025

### New build released: Windows 365 Link November Quality Update version 26100.7171

We recently published a blog to help you choose the right connection method to Windows 365 for your environment. Check out [Windows 365: How to choose the best connection method for your team - Windows IT Pro Blog](https://techcommunity.microsoft.com/blog/Windows-ITPro-blog/windows-365-how-to-choose-the-best-connection-method-for-your-team/4463228) (posted 10/27/2025) for practical guidance tailored to your needs.

#### Voice Access

Voice access empowers users to control their PC and input text using voice commands, without needing a keyboard or mouse. Supported languages include:

- English: US, UK, India, New Zealand, Canada, Australia
- German: Germany
- French: France, Canada
- Japan: Japanese

#### Windows 365 Reserve

Support for use with [Windows 365 Reserve](/en-us/windows-365/enterprise/introduction-windows-365-reserve) Cloud PCs, making Windows 365 Link a great backup option when someone’s primary desktop is unavailable due to hardware failure.

## Week of October 13, 2025

### New build released: Windows 365 Link October Quality Update version 26100.6899

#### Built-In Disaster Recovery

With Disaster Recovery (DR) and DR Premium, your Cloud PCs are protected with cross-region failover, helping ensure business continuity in the event of a regional outage. For more information, see [Windows 365 disaster recovery plus | Microsoft Learn.](/en-us/windows-365/enterprise/disaster-recovery-plus)

#### Product improvements and bug fixes

This release has improvements, including refined permissions for device actions within Connection Center, improved reconnection behavior after resume with visible progress indicators to reduce hangs and uncertainty, Teams reliability improvements, and more.

## Week of September 8, 2025

### New build released: Windows 365 Link September Quality Update version 26100.6584

#### Sign in screen supports captive portal

The quick settings on the sign-in screen now support connecting to captive portal Wi-Fi networks, allowing users to connect and authenticate to such networks before signing in to the device.

#### Product improvements and bug fixes

This release has improvements to accessibility, performance, updates, and connection reliability across setup. Connection detail improvements, now users can copy information from the connection details by using Ctrl+C on the connection detail dialog box. Fixes for internet connectivity issues and quick settings access, along with improvements to Cloud PC startup time.

## Week of August 11, 2025

### New build released: Windows 365 Link August Quality Update version 26100.4946

#### Product improvements and bug fixes

This release improves the Windows 365 sign-in experience, connection reliability, and accessibility. You see 'update in progress' message instead of a black screen during reboot. It also adds more regional keyboard support and fixes issues with sign-in, Quick Settings, and overall reliability.

## Week of July 7, 2025

### New build released: Windows 365 Link July Quality Update version 26100.4652

#### New Connection Center

Users can now access the Connection Center by using the Control-Alt-Delete menu. For more information, see [Connection Center](sign-in#connection-center).

## Week of June 9, 2025

### New build released: Windows 365 Link June Quality Update version 26100.4349

#### Multi-monitor support (preview)

Windows 365 Link now supports more display settings in the Cloud PC Display Settings menu:

- Duplicate and extended modes.
- Adjust the resolution, scale, and orientation of each monitor.

For more information, see [Display redirections](quick-settings#display-redirections).

#### Connection Center

If a user is assigned more than one Windows 365 Cloud PC, the new Connection Center screen now appears when a user first signs in to their Windows 365 Link device. On the Connection Center screen, users can:

- Choose which of their Cloud PCs to connect to.
- Troubleshoot connection errors.
- Reboot and restore their Cloud PCs.

#### Bug fixes and performance improvements

- Fixed an issue that could cause Keyboard Language settings to not persist correctly during locked sessions and after profile updates (56347820).
- Fixed an issue that could sometimes prevent Task Manager from launching correctly (57115154).
- Fixed issue with inadvertent timeouts on certain actions in the security key sign-in process (57007130).

## Week of May 12, 2025

## New build released - 26100.4061

Build number 26100.4061 was released on May 13. This build includes various bug fixes.

## Week of April 7, 2025

### New build released

4B build number 26100.3775 released. This build includes various bug fixes.

### Documentation

#### New documentation article: Out-of-process plugin for Windows 365 Link

A new help documentation article is now available. For more information, see [Out-of-process plugin for Windows 365 Link (preview)](out-process-plugin).

## Week of March 31, 2025

### Windows 365 Link now generally available

Windows 365 Link is out of preview and now in general availability.

This release includes the following new help articles:

- [Supported configuration service provider policies for Windows 365 Link](configuration-service-provider-support)
- [Device management overview for Windows 365 Link](device-management-overview)
- [Windows 365 Link security](security-overview)
- [Service and repair options for your Windows 365 Link](service-repair)
- [Windows 365 Link sign-in methods](sign-in-methods)
- [Tested peripherals for Windows 365 Link devices](tested-peripherals-windows-365-link)
- [Troubleshooting Windows 365 Link](troubleshooting)
- [Windows 365 Link update behavior and control](update-behavior-control)
- [USB near field communication (NFC) smart card reader support](usb-nfc-reader-support)
- [Commercial warranty and Protection Plan](warranty)
- [Wipe or reset Windows 365 Link device](wipe-reset-windows-365-link)
