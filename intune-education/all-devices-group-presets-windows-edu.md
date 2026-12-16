---
source: https://learn.microsoft.com/intune-education/all-devices-group-presets-windows-edu
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "Qjg2nPw+WHHkvCzM5vmvwOdY3AM="
last_modified: Sat, 05 Dec 2026 20:45:02 GMT
learn_updated_at: 2026-06-12T22:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/intune-education/all-devices-group-presets-windows-edu
sha256: 6c0598279f1379c7024d47e8cb12b71443dc834af3781f9b0a0d59bdfba956f0
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Windows All Devices group presets - Intune for Education

**Applies to**:

- Windows

Important

On October 14, 2025, Windows 10 reached end of support and no longer receives quality and feature updates. Windows 10 is an allowed version in Intune. Devices running this version can still enroll in Intune and use eligible features, but functionality isn't guaranteed and can vary.

After you sign up for an account, Intune for Education presets some of the settings in the All Devices group. These settings help you get a head start on managing Windows devices in the classroom. To adjust the settings, go to Intune for Education &gt; **Groups** &gt; **All Devices** &gt; **Windows device settings**.

Note

These presets are applied automatically for new tenants. If your school is already set up in Intune and then you sign up for Intune for Education, these presets aren't applied automatically. This behavior is intentional and prevents unwanted changes to your existing environment. You can, however, see the recommended presets and decide if you want to apply them yourself.

For a list and descriptions of all Windows device settings, see [Windows device settings](all-edu-settings-windows).

| Category | Setting | Preset value |
| --- | --- | --- |
| Apps | Require Microsoft Store for Education apps to be installed from the private store | Require |
| Apps | Trusted apps | Block |
| Apps | Untrusted apps | Block |
| Enrollment | Block manual unenrollment | Block |
| Enrollment | Block adding provisioning packages | Block |
| Enrollment | Block removing provisioning packages | Block |
| Browser | Block untrusted browser extensions | Block |
| Browser | Block overriding security warnings | Block |
| Browser | Use cookies | User-defined |
| Network and connectivity | Block Bluetooth Swift Pair notifications | Block |
| Security | Block user access to Windows Defender settings | Enable |
| Security | Enable real-time monitoring | Enable |
| Security | Enable behavior monitoring | Enable |
| Security | Prompt users to submit suspicious files to Microsoft | Never send data |
| Security | Type of system scan to perform | Quick scan |
| Security | Daily quick scan time | 2 AM |
| Security | Scan all downloaded files | Enable |
| Security | Scan scripts run in Microsoft web browsers | Enable |
| Security | Scan removable drives during full scan | Enable |
| Security | Scan files opened over the network | Enable |
| Security | Scan remote folders during full scan | Enable |
| Security | Scan archive files | Enable |
| Security | Scan incoming email | Enable |
| Security | Scan for malware when files or programs are opened | Monitor all files |
| Security | Days before quarantined malware is removed | 0 |
| Security | Set anti-malware update frequency | 8 hours |
| Security | Enable cloud-delivered protection | Enable |
| Security | Enable Network Inspection Service | Enable |
| Updates and upgrade | Configure how and when updates are installed | Automatically install and reboot without end-user control |
| Updates and upgrade | Days to defer feature updates after they become available | 0 |
| Updates and upgrade | Days to defer quality updates after they become available | 0 |
| Updates and upgrade | Delivery Optimization mode | HTTP with peering NAT |
| User experience | Block Cortana | Block |
| User experience | Send diagnostic data | Basic |
| User experience | Block Windows Spotlight | Block |

Intune for Education blocks users by default from enrolling their personal Windows devices. This default ensures that personal devices aren't accidentally enrolled.

Automatic enrollment isn't configured by default. To automatically enroll Windows devices, you must set up automatic enrollment in the Microsoft Intune admin center. Automatic enrollment connects Microsoft Entra ID and Intune so that when a user signs in with their school account, their device automatically enrolls with Intune. For more information about automatic enrollment, see [Enable Windows automatic enrollment](/en-us/intune/device-enrollment/windows/enable-automatic-mdm).
