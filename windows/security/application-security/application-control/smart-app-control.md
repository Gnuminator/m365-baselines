---
source: https://learn.microsoft.com/windows/security/application-security/application-control/smart-app-control
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "MXyUMbT9CwqxMdqvW7lLYr2f91I="
last_modified: Fri, 04 Dec 2026 02:35:47 GMT
learn_updated_at: 2026-11-17T19:03:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/security/application-security/application-control/smart-app-control
sha256: 870cf30e301285706320938931bf7493629c469f08855ee97d5bbb241dbfda71
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Smart App Control

## Smart App Control at a glance

Smart App Control prevents users from running malicious applications by blocking untrusted or unsigned applications. Smart App Control goes beyond previous built-in browser protections by adding another layer of security that's woven directly into the core of the OS at the process level. Using AI, Smart App Control only allows processes to run if they're predicted to be safe based on existing and new intelligence updated daily.

Smart App Control builds on top of the same cloud-based AI used in *App Control for Business* to predict the safety of an application, so that users can be confident that their applications are safe and reliable. Additionally, Smart App Control blocks unknown script files and macros from the web, greatly improving security for everyday users.

We're making significant improvements to Smart App Control to increase the security, usability, and cloud intelligence response for apps in the Windows ecosystem. Users get the latest and best experience with Smart App Control by keeping their devices up to date via Windows Update every month.

To ensure that users have a seamless experience with Smart App Control enabled, developers should sign all their application code with a code signing certificate from any certificate authority in the Microsoft Trusted Root Program. Developers should include all binaries, such as exe, dll, temp installer files, scripts, and uninstallers. You can also sign using Microsoft's Trusted Signing, which makes the process of obtaining, maintaining, and signing with a trusted certificate simple and secure.

Smart App Control is disabled on devices enrolled in enterprise management. We suggest enterprises running line-of-business applications continue to use *App Control for Business*.

### Learn more

- [Smart App Control](/en-us/windows/apps/develop/smart-app-control/overview)
- [App Control for Business](app-control-for-business/appcontrol)
- [Artifact Signing service](artifact-signing)
