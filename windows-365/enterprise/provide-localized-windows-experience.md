---
source: https://learn.microsoft.com/windows-365/enterprise/provide-localized-windows-experience
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "VEeUMzaWGeYbyafT8Fc8wTE099g="
last_modified: Sat, 05 Dec 2026 05:26:52 GMT
learn_updated_at: 2026-02-10T18:55:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-365/enterprise/provide-localized-windows-experience
sha256: 7788c4392bf6fa16edad624322df05f59ad40a12132d586f91180b9cd41d9dda
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Provide users a localized Windows experience on their Cloud PC

For users to be productive on their Windows 365 Cloud PC, it's important for Windows to use a display language that they're comfortable with. Users can always change the display language themselves through the Settings app in Windows. But the Windows experience is more welcoming if the user sees the right language immediately, starting when they first sign in.

There are two different ways to provide a localized Windows experience when users first sign in:

- [Use a provisioning policy](use-provisioning-policy-default-display-language). If you plan on using a gallery image, you can select the language when you create the provisioning policy. When using this method to deploy language packs, the required content is automatically installed during the provisioning process. This content is downloaded from endpoints listed on the [Network endpoints for Microsoft Intune](/en-us/mem/intune/fundamentals/intune-endpoints) page. These Intune endpoints are a [requirement for Windows 365](requirements-network?tabs=enterprise,ent) operation, so if the network is correctly configured they're already accessible in your environment. Make sure TCP port 80 is open for these endpoints. As explained by the Intune requirements, this port is used to download elements of the content.
- [Create a custom device image](create-custom-image-languages). If you plan on using a custom image and you manage your Cloud PCs through group policy, you can include the language as part of the custom image. See the following section for the links to download content for this method of deployment.

## URLs to allow for custom image deployment

For custom image deployments, you can download display languages from the following FQDNs:

- All Windows versions
    - http://\*.delivery.mp.microsoft.com
    - http://\*.windowsupdate.com
    - For more information, see [Microsoft Connected Cache content and services endpoints](/en-us/windows/deployment/do/delivery-optimization-endpoints).
- Windows 11 21H2
    - LanguagePack: https://software-download.microsoft.com/download/sg/22000.1.210604-1628.co_release_amd64fre_CLIENT_LOF_PACKAGES_OEM.iso
    - FodToLP: https://download.microsoft.com/download/7/6/0/7600F9DC-C296-4CF8-B92A-2D85BAFBD5D2/Windows-10-1809-FOD-to-LP-Mapping-Table.xlsx
- Windows 10 21H2 and 21H1
    - LanguagePack: https://software-download.microsoft.com/download/pr/19041.1.191206-1406.vb_release_CLIENTLANGPACKDVD_OEM_MULTI.iso
    - FOD: https://software-download.microsoft.com/download/pr/19041.1.191206-1406.vb_release_amd64fre_FOD-PACKAGES_OEM_PT1_amd64fre_MULTI.iso
    - InboxApps: https://software-download.microsoft.com/download/sg/19041.928.210407-2138.vb_release_svc_prod1_amd64fre_InboxApps.iso
- Windows 10 21H2
    - LanguagePack: https://software-download.microsoft.com/download/pr/19041.1.191206-1406.vb_release_CLIENTLANGPACKDVD_OEM_MULTI.iso
    - FOD: https://software-download.microsoft.com/download/pr/19041.1.191206-1406.vb_release_amd64fre_FOD-PACKAGES_OEM_PT1_amd64fre_MULTI.iso
    - InboxApps: https://software-download.microsoft.com/download/pr/19041.508.200905-1327.vb_release_svc_prod1_amd64fre_InboxApps.iso
- Windows 10 1909
    - LanguagePack: https://software-download.microsoft.com/download/pr/18362.1.190318-1202.19h1_release_CLIENTLANGPACKDVD_OEM_MULTI.iso
    - FOD: https://software-download.microsoft.com/download/pr/18362.1.190318-1202.19h1_release_amd64fre_FOD-PACKAGES_OEM_PT1_amd64fre_MULTI.iso
    - InboxApps: https://software-download.microsoft.com/download/pr/18362.1.190318-1202.19h1_release_amd64fre_InboxApps.iso
