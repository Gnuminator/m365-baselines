---
source: https://learn.microsoft.com/microsoftteams/devices/teams-phones-certified-hardware
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "ooEBUqrMtwpxs3zx2hsb8FRzmn8="
last_modified: Mon, 14 Dec 2026 22:34:49 GMT
learn_updated_at: 2026-12-14T21:30:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/devices/teams-phones-certified-hardware
sha256: f12bfea239340212126bb9b44a95b3298d5a5aafebd15bdc92c0a8689008f7db
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Teams phones certified hardware - Microsoft Teams

The Microsoft Teams devices Certification Program ensures devices meet a high standard, with higher performance targets and quality metrics across the entire Teams experience (audio, video, user interface). Microsoft and OEM partners are actively working together to ensure devices meet all certification requirements, including security, audio and video quality, Teams experience, and accessibility.

Certification programs are designed to ensure all certified devices run an Android version with the required feature set for Teams and Teams Admin Center. Certification end dates are based on the Android version running on the device when it enters into the certification program. Our OEM partners are working to extend the lifetime of the certification by upgrading the Android version and recertifying, or by releasing new models that are state-of-the-art.

Microsoft is committed to certifying Teams devices that run the latest available versions of Android. For a device to be certified, OEM partners and SoC manufacturers must meet all certification requirements that are in effect at the time the device enters certification.

Microsoft and its Original Equipment Manufacturers (OEM) partners continually develop products to meet the needs of the market and elevate the Teams devices experience. During the product lifecycle, some products might receive an OS upgrade before their certification expires and will need to be recertified. However, other products might not be recertified, and will be discontinued by the OEMs.

We recognize that device certification expiration can affect your business. Our OEM partners detail their End-of-Life policies to assist and direct you towards adopting newer technologies. For the most current information on Teams certified devices referenced here, consult our OEM partners' websites.

After a certification expires, Microsoft is committed to supporting the latest version of the Teams devices applications on certified devices for a span of two (2) years. While Microsoft makes every effort to maintain support as described here, it retains the discretion to modify its support policy. Should any changes occur, those changes are communicated through the established customer facing communication channels.

# [Certified Teams phones](#tab/certified-phones)
The following devices are certified under the Microsoft Teams phones Android Certification Program.

For updates regarding certification and/or Microsoft support end dates, see [Android versioning support for Teams devices](android-version-support).

| Device model | Firmware version | Current certification end date | Android OS version |
| --- | --- | --- | --- |
| AudioCodes C430HD | `2.3.364` | August 15, 2028 | 12 |
| AudioCodes C435HD | `2.1.673` | August 15, 2028 | 12 |
| AudioCodes C436HD | `2.7.324` | August 15, 2028 | 12 |
| AudioCodes C455HD | `2.1.638` | August 15, 2028 | 12 |
| AudioCodes C456HD | `3.1.20` | August 15, 2028 | 13 |
| AudioCodes C470HD | `2.1.87` | August 15, 2028 | 12 |
| AudioCodes Exp Module supported on C455HD-DBW | `2.1.638` | August 15, 2027 | N/A |
| AudioCodes G2 Exp module supported on C456HD | `3.1.20` | August 15, 2028 | N/A |
| Poly CCX350 | `9.0.0.10315` | August 15, 2028 | 12 |
| Poly CCX400 | `9.0.0.10315` | August 15, 2028 | 12 |
| Poly CCX500 | `9.0.0.10315` | August 15, 2028 | 12 |
| Poly CCX505 | `9.0.0.10315` | August 15, 2028 | 12 |
| Poly CCX600 | `9.0.0.10315` | August 15, 2028 | 12 |
| Poly Trio C60, Trio C60 NR, Trio C60 ND | `9.0.0.10315` | August 15, 2028 | 12 |
| Poly EM60 supported on CCX505 and CCX600 | `9.0.0.10315` | August 15, 2027 | N/A |
| Yealink CP965 E2 | ` 200.15.0.12` | October 15, 2029 | 15 |
| Yealink MP52 E2 | `176.15.0.182` | October 15, 2029 | 15 |
| Yealink MP54 E2 | `176.15.0.182` | October 15, 2029 | 15 |
| Yealink MP55 E2 | `176.15.0.182` | October 15, 2029 | 15 |
| Yealink MP56 E2 | `176.15.0.182` | October 15, 2029 | 15 |
| Yealink MP58 E2 | `176.15.0.182` | October 15, 2029 | 15 |
| Yealink MP54 | `122.15.0.135` | August 15, 2028 | 12 |
| Yealink MP56 | `122.15.0.135` | August 15, 2028 | 12 |
| Yealink MP58 | `122.15.0.135` | August 15, 2028 | 12 |
| Yealink CP965 | `143.15.0.48` | August 15, 2028 | 12 |
| Yealink MP66 W | `202.15.0.5` | October 15, 2029 | 15 |
| Yealink EXP50 supported on MP56, MP58 | For each supported device model, see firmware version | August 15, 2027 | N/A |
| Yealink EXP50 supported on MP56 E2, MP58 E2 | `176.15.0.160` | August 15, 2027 | N/A |

# [Firmware](#tab/firmware)
The following are the latest firmware versions released using Microsoft Teams Pro Management Portal for each device and OEM along with the Teams, Authenticator, Intune, and Admin Agent applications bundled into the firmware release.

Important

Devices must be updated to newer application releases (when available) to remain supported by Microsoft. The applications listed here are for reference to what is bundled into with the OEM firmware release. For information about the latest Teams app releases, see [Teams Phone Release Notes](/en-us/microsoftteams/devices/devices-release-notes?tabs=phones) & [Teams Management App Release Notes.](/en-us/microsoftteams/devices/certified-device-apps)

### Firmware versions released to the Public cloud

 **Audiocodes**

| Device model | Latest firmware version | Minimum version details | Included Microsoft applications | Release date |
| --- | --- | --- | --- | --- |
| C430HD/C435HD/C436HD/C455HD/C470HD | `2.7.604 (AOSP)` | `N/A` | Teams client: `1449/1.0.94.2026224505` Microsoft Intune: `26.6.4` Authenticator: `6.2609.6407` Admin Agent: `1.0.0.202609172331.product (870)` | December 04, 2026 |
| C456HD | `3.1.246 (AOSP)` | `N/A` | Teams client: `1.0.94.2026224505` Microsoft Intune: `26.6.4` Authenticator: `6.2609.6407` Admin Agent: `1.0.0.202609172331.product (870)` MDEP: `TPBA.251030.034` | December 04, 2026 |
| C430HD/C435HD/C436HD/C455HD/C470HD | `2.7.597 (AOSP)` | `N/A` | Teams client: `1449/1.0.94.2026224505` Microsoft Intune: `26.6.3` Authenticator: `6.2607.4685` Admin Agent: `1.0.0.202609172331.product (870)` | October 19, 2026 |
| C456HD | `3.1.226 (AOSP)` | `N/A` | Teams client: `1449/1.0.94.2026101002` Microsoft Intune: `25.02.1` Authenticator: `6.2605.3066` Admin Agent: `1.0.0.202604060507.product (820)` | September 10, 2026 |
| C430HD/C435HD/C436HD/C455HD/C470HD | `2.7.565 (AOSP)` | `N/A` | Teams client: `1449/1.0.94.2026104705` Microsoft Intune: `25.02.1` Authenticator: `6.2605.3066` Admin Agent: `1.0.0.202604060507.product (820)` | August 24, 2026 |
| C456HD | `3.1.98 (AOSP)` | `N/A` | Teams client: `1449/1.0.94.2026101002` Microsoft Intune: `25.02.1` Authenticator: `6.2605.3066` Admin Agent: `1.0.0.202604060507.product (820)` | July 15, 2026 |
| C430HD/C435HD/C436HD/C455HD/C470HD | `2.7.517 (AOSP)` | `N/A` | Teams client: `1449/1.0.94.2026044404` Microsoft Intune: `25.02.1` Authenticator: `6.2601.0189` Admin Agent: `1.0.0.202511230136.product (803)` | May 7, 2026 |
| C436HD | `2.7.461 (AOSP)` | `N/A` | Teams client: `1449/1.0.94.2025325103` Microsoft Intune: `25.02.1` Authenticator: `6.2505.3166` Admin Agent: `1.0.0.202507210031.product (794)` | February 2, 2026 |
| C430HD/C435HD/C436HD/C455HD/C470HD | `2.7.460 (AOSP)` | `N/A` | Teams client: `1449/1.0.94.2025325103` Microsoft Intune: `25.02.1` Authenticator: `6.2505.3166` Admin Agent: `1.0.0.202507210031.product (794)` | December 11, 2025 |
| C455HD/C470HD | `2.7.415 (AOSP)` | `N/A` | Teams client: `1449/1.0.94.2025168802` Microsoft Intune: `25.02.1` Authenticator: `6.2505.3166` Admin Agent: `1.0.0.202505080136.product (784)` | August 8, 2025 |
| C430HD/C435HD/C436HD | `2.7.415 (AOSP)` | `N/A` | Teams client: `1449/1.0.94.2025087003` Microsoft Intune: `25.02.1` Authenticator: `6.2505.3166` Admin Agent: `1.0.0.202505080136.product (784)` | August 8, 2025 |
| C436HD | `2.7.358 (AOSP)` | `2.3.497` | Teams client: `1449/1.0.94.2025084203` Microsoft Intune: `24.09.1` Authenticator: `6.2410.7268` Admin Agent: `1.0.0.202412110504.product (753)` | June 10, 2025 |
| C430HD/C435HD/C455HD/C470HD | `2.7.358 (AOSP)` | `2.3.497` | Teams client: `1449/1.0.94.2025084203` Microsoft Intune: `24.09.1` Authenticator: `6.2410.7268` Admin Agent: `1.0.0.202412110504.product (753)` | April 28, 2025 |
| C430HD/C435HD/C455HD/C470HD | `2.3.497 (AOSP)` | `2.3.453` | Teams client: `1449/1.0.94.2024122303` Microsoft Intune: `24.09.1` Authenticator: `6.2410.7268` Admin Agent: `1.0.0.202407050618.product (733)` | February 24, 2025 |
| C470HD | `2.3.480 (AOSP)` | `2.3.453` | Teams client: `1449/1.0.94.2024092304` Microsoft Intune: `24.09.1` Authenticator: `6.2410.7268` Admin Agent: `1.0.0.202407050618.product (733)` | December 18, 2024 |
| C430HD | `2.3.461` | `1.19.584` | Teams client: `1449/1.0.94.2024080808` Company Portal: `5.0.6152.0` Admin Agent: `1.0.0.202407050618.product` | November 20, 2024 |
| C435HD/C455HD/C470HD | `2.3.453` | `1.19.584` | Teams client: `1449/1.0.94.2024080808` Company Portal: `5.0.6152.0` Admin Agent: `1.0.0.202402202353.product` | September 19, 2024 |
| C430HD | `2.3.423` | `N/A` | Teams client: `1449/1.0.94.2024062010` Company Portal: `5.0.6152.0` Admin Agent: `1.0.0.202402202353.product` | September 17, 2024 |
| C448HD/C450HD | `1.19.712` | `N/A` | Teams client: `1449/1.0.94.2024062301` Company Portal: `5.0.6152.0` Admin Agent: `1.0.0.202402202353.product` | July 22, 2024 |
| C435HD/C455HD/C470HD | `2.3.423` | `1.19.584` | Teams client: `1449/1.0.94.2024062010` Company Portal: `5.0.6152.0` Admin Agent: `1.0.0.202402202353.product` | Recalled |
| C435HD/C455HD/C470HD | `2.3.410` | `1.19.584` | Teams client: `1449/1.0.94.2024061301` Company Portal: `5.0.6152.0` Admin Agent: `1.0.0.202402202353.product` | Recalled |
| C435HD/C448HD/C450HD/C455HD/C470HD | `1.19.705` | `1.19.456` | Teams client: `1449/1.0.94.2024011003` Company Portal: `5.0.5484.0` Admin Agent: `1.0.0.202310260109.product` | February 19, 2024 |
| C435HD/C448HD/C450HD/C455HD/C470HD | `1.19.642` | `N/A` | Teams client: `1449/1.0.94.2024011601` Company Portal: `5.0.6061.0` Admin Agent: `1.0.0.202310260109.product` | February 8, 2024 |
| C435HD/C448HD/C450HD/C455HD/C470HD | `1.19.584` | `1.19.516` | Teams client: `1449/1.0.94.2023100602` Company Portal: `5.0.5954.0` Admin Agent: `1.0.0.202306202019.product` | November 6, 2023 |
| C435HD/C448HD/C450HD/C455HD/C470HD | `1.19.516` | N/A | Teams client: `1449/1.0.94.2023060906` Company Portal: `5.0.5882.0` Admin Agent: `1.0.0.202301162118.product` | Recalled |
| C435HD/C448HD/C450HD/C455HD/C470HD | `1.19.456` | `1.15.289` | Teams client: `1449/1.0.94.2023020602` Company Portal: `5.0.5484.0` Admin Agent: `1.0.0.202301162118.product` | April 6, 2023 |
| C435HD/C448HD/C450HD/C455HD/C470HD | `1.19.341` | N/A | Teams client: `1449/1.0.94.2022110803` Company Portal: `5.0.5484.0` Admin Agent: `1.0.0.202209060820.product` | January 23, 2023 |

 **Crestron**

| Device model | Latest firmware version | Minimum version details | Included Microsoft applications | Release date |
| --- | --- | --- | --- | --- |
| UC-P8/UC-P10 | `1.0.6.38` | N/A | Teams client: `1449/1.0.94.2024060310` Company Portal: `5.0.6152.0` Admin Agent: `1.0.0.202402202353.product` | July 22, 2024 |
| UC-2 | `1.0.7.56` | N/A | Teams client: `1449/1.0.94.2024060310` Company Portal: `5.0.6152.0` Admin Agent: `1.0.0.202402202353.product` | July 22, 2024 |
| UC-P8/UC-P10 | `1.0.6.20` | N/A | Teams client: `1449/1.0.94.2022110803` Company Portal: `5.0.5484.0` Admin Agent: `1.0.0.202301162118.product` | April 20, 2023 |
| UC-2 | `1.0.7.35` | N/A | Teams client: `1449/1.0.94.2022110803` Company Portal: `5.0.5484.0` Admin Agent: `1.0.0.202301162118.product` | April 20, 2023 |
| UC-2 | `1.0.6.28` | N/A | Teams client: `1449/1.0.94.2022062103` Company Portal: `5.0.5484.0` Admin Agent: `1.0.0.202205230848.product` | February 14, 2023 |

 **HP | Poly**

| Device model | Latest firmware version | Minimum version details | Included Microsoft applications | Release date |
| --- | --- | --- | --- | --- |
| CCX350/CCX400/CCX500/CCX505/CCX600/Trio C60 | `9.6.0.1666 (AOSP)` | `N/A` | Teams client: `1449/1.0.94.2026224505` Microsoft Intune: `26.06.0` Authenticator: `6.2607.4685` Admin Agent: `1.0.0.202608280411.product (856)` | November 19, 2026 |
| CCX350/CCX400/CCX500/CCX505/CCX600/Trio C60 | `9.5.1.0130 (AOSP)` | `N/A` | Teams client: `1449/1.0.94.2026047602` Microsoft Intune: `25.02.1` Authenticator: `6.2601.189` Admin Agent: `1.0.0.202604060507.product (820)` | October 02, 2026 |
| CCX350/CCX400/CCX500/CCX505/CCX600/Trio C60 | `9.5.1.0067 (AOSP)` | `N/A` | Teams client: `1449/1.0.94.2026047602` Microsoft Intune: `25.02.1` Authenticator: `6.2601.189` Admin Agent: `1.0.0.202604060507.product (820)` | September 15, 2026 |
| CCX350/CCX400/CCX500/CCX505/CCX600/Trio C60 | `9.5.0.1321 (AOSP)` | `N/A` | Teams client: `1449/1.0.94.2026047602` Microsoft Intune: `25.02.1` Authenticator: `6.2601.189` Admin Agent: `1.0.0.202604060507.product (820)` | July 20, 2026 |
| CCX350/CCX400/CCX500/CCX505/CCX600/Trio C60 | `9.4.1.0508 (AOSP)` | `N/A` | Teams client: `1449/1.0.94.2025443703` Microsoft Intune: `25.02.1` Authenticator: `6.2509.6046` Admin Agent: `1.0.0.202511230136.product  (803)` | June 04, 2026 |
| CCX350/CCX400/CCX500/CCX505/CCX600/Trio C60 | `9.4.0.1491 (AOSP)` | `N/A` | Teams client: `1449/1.0.94.2025443703` Microsoft Intune: `25.02.1` Authenticator: `6.2509.6046` Admin Agent: `1.0.0.202511230136.product  (803)` | March 23, 2026 |
| CCX350/CCX400/CCX500/CCX505/CCX600/Trio C60 | `9.3.1.0062 (AOSP)` | `N/A` | Teams client: `1449/1.0.94.2025325103` Microsoft Intune: `25.02.1` Authenticator: `6.2505.3334` Admin Agent: `1.0.0.202507210031.product (794)` | January 7, 2026 |
| CCX350/CCX400/CCX500/CCX505/CCX600/Trio C60 | `9.3.0.3132 (AOSP)` | `N/A` | Teams client: `1449/1.0.94.2025248901` Microsoft Intune: `25.02.1` Authenticator: `6.2505.3334` Admin Agent: `1.0.0.202505080136.product (784)` | December 8, 2025 |
| CCX350/CCX400/CCX500/CCX505/CCX600/Trio C60 | `9.2.1.0643 (AOSP)` | `N/A` | Teams client: `1449/1.0.94.2025168802` Microsoft Intune: `25.02.1` Authenticator: `6.2505.3334` Admin Agent: `1.0.0.202505080136.product (784)` | September 4, 2025 |
| CCX350/CCX400/CCX500/CCX505/CCX600/Trio C60 | `9.2.0.15437 (AOSP)` | `N/A` | Teams client: `1449/1.0.94.2025084203` Microsoft Intune: `24.09.1` Authenticator: `6.2410.7268` Admin Agent: `1.0.0.202412110504.product (753)` | August 8, 2025 |
| CCX350 | `9.1.1.0324 (AOSP)` | `N/A` | Teams client: `1449/1.0.94.2025084203` Microsoft Intune: `24.09.1` Authenticator: `6.2410.7268` Admin Agent: `1.0.0.202412110504.product (753)` | May 19, 2025 |
| CCX350/CCX400/CCX500/CCX505/CCX600/Trio C60 | `9.1.1.0258 (AOSP)` | `N/A` | Teams client: `1449/1.0.94.2025032003` Microsoft Intune: `24.09.1` Authenticator: `6.2410.7268` Admin Agent: `1.0.0.202412110504.product (753)` | May 14, 2025 |
| CCX350/CCX400/CCX500/CCX505/CCX600/Trio C60 | `9.1.0.9161 (AOSP)` | `N/A` | Teams client: `1449/1.0.94.2024122303` Microsoft Intune: `24.09.1` Authenticator: `6.2410.7268` Admin Agent: `1.0.0.202407050618.product (733)` | March 5, 2025 |
| CCX350/CCX400/CCX500/CCX505/CCX600/Trio C60 | `9.0.1.6562` | `N/A` | Teams client: `1449/1.0.94.2024080808` Company Portal: `5.0.6152.0` Admin Agent: `1.0.0.202402202353.product` | December 16, 2024 |
| CCX350/CCX400/CCX500/CCX505/CCX600/Trio C60 | `9.0.0.10460` | `N/A` | Teams client: `1449/1.0.94.2024080808` Company Portal: `5.0.6152.0` Admin Agent: `1.0.0.202402202353.product` | Recalled |
| CCX350/CCX400/CCX500/CCX505/CCX600 | `8.1.6.1006` | `8.1.3.1301` | Teams client: `1449/1.0.94.2024011003` Company Portal: `5.0.5484.0` Admin Agent: `1.0.0.202310260109.product` | April 12, 2024 |
| Trio C60 | `8.1.6.1005` | `8.1.3.1300` | Teams client: `1449/1.0.94.2024011003` Company Portal: `5.0.5484.0` Admin Agent: `1.0.0.202310260109.product` | April 12, 2024 |
| CCX350/CCX400/CCX500/CCX505/CCX600 | `8.1.5.1732` | `8.1.3.1301` | Teams client: `1449/1.0.94.2023072509` Company Portal: `5.0.5484.0` Admin Agent: `1.0.0.202306202019.product` | January 12, 2024 |
| Trio C60 | `8.1.5.1737` | `8.1.3.1300` | Teams client: `1449/1.0.94.2023072509` Company Portal: `5.0.5484.0` Admin Agent: `1.0.0.202306202019.product` | January 12, 2024 |
| CCX350/CCX400/CCX500/CCX505/CCX600 | `8.1.4.1480` | N/A | Teams client: `1449/1.0.94.2023072509` Company Portal: `5.0.5484.0` Admin Agent: `1.0.0.202306202019.product` | November 6, 2023 |
| Trio C60 | `8.1.4.1456` | N/A | Teams client: `1449/1.0.94.2023072509` Company Portal: `5.0.5484.0` Admin Agent: `1.0.0.202306202019.product` | November 6, 2023 |
| CCX350/CCX400/CCX500/CCX505/CCX600 | `8.1.3.1301` | N/A | Teams client: `1449/1.0.94.2023060906` Company Portal: `5.0.5484.0` Admin Agent: `1.0.0.202306202019.product` | August 4, 2023 |
| Trio C60 | `8.1.3.1300` | N/A | Teams client: `1449/1.0.94.2023072509` Company Portal: `5.0.5484.0` Admin Agent: `1.0.0.202306202019.product` | August 4, 2023 |
| CCX350/CCX400/CCX500/CCX505/CCX600 | `8.1.2.1122` | N/A | Teams client: `1449/1.0.94.2023041203` Company Portal: `5.0.5484.0` Admin Agent: `1.0.0.202301162118.product` | May 5, 2023 |
| Trio C60 | `8.1.2.1124` | N/A | Teams client: `1449/1.0.94.2023041203` Company Portal: `5.0.5484.0` Admin Agent: `1.0.0.202301162118.product` | May 5, 2023 |
| CCX350/CCX400/CCX500/CCX505/CCX600 | `8.1.1.3290` | N/A | Teams client: `1449/1.0.94.2022110803` Company Portal: `5.0.5484.0` Admin Agent: `1.0.0.202301162118.product` | March 30, 2023 |
| Trio C60 | `8.1.1.3291` | N/A | Teams client: `1449/1.0.94.2022110803` Company Portal: `5.0.5484.0` Admin Agent: `1.0.0.202301162118.product` | March 30, 2023 |
| CCX350/CCX400/CCX500/CCX505/CCX600 | `8.0.2.3267` | N/A | Teams client: `1449/1.0.94.2022110803` Company Portal: `5.0.5484.0` Admin Agent: `1.0.0.202209060820.product` | February 16, 2023 |
| Trio C60 | `8.0.2.3266` | N/A | Teams client: `1449/1.0.94.2022110803` Company Portal: `5.0.5484.0` Admin Agent: `1.0.0.202209060820.product` | February 16, 2023 |

 **Yealink**

| Device model | Latest firmware version | Minimum version details | Included Microsoft applications | Release date |
| --- | --- | --- | --- | --- |
| MP52 E2/MP54 E2/MP55 E2/MP56 E2/MP58 E2 | `176.15.0.200 (AOSP)` | Firmware: `176.15.0.160` | Teams client: `1449/1.0.94.2026226711` Microsoft Intune: `26.06.4` Authenticator: `6.2609.6407` Admin Agent: `1.0.0.202609172331.product (870)`MDEP: `VPA0.250418.193` | December 11, 2026 |
| MP66 W | `202.15.0.16` | `N/A` | Teams client: `1449/1.0.94.2026220406` Microsoft Intune: `26.03.1` Authenticator: `6.2606.4246` Admin Agent: `1.0.0.202607160723.product  (856)` | September 02, 2026 |
| MP52 E2/MP54 E2/MP55 E2/MP56 E2/MP58 E2 | `176.15.0.194 (AOSP)` | `176.15.0.160` | Teams client: `1449/1.0.94.2025443703` Microsoft Intune: `25.02.1` Authenticator: `6.2509.6046` Admin Agent: `1.0.0.202511230136.product (803)` | May 12, 2026 |
| MP52 E2/MP54 E2/MP55 E2/MP56 E2/MP58 E2 | `176.15.0.191 (AOSP)` | `176.15.0.160` | Teams client: `1449/1.0.94.2025443703` Microsoft Intune: `25.02.1` Authenticator: `6.2509.6046` Admin Agent: `1.0.0.202511230136.product (803)` | February 11, 2026 |
| MP52 E2/MP54 E2/MP56 E2/MP58 E2 | `176.15.0.177 (AOSP)` | `176.15.0.19` | Teams client: `1449/1.0.94.2025165302` Microsoft Intune: `25.02.1` Authenticator: `6.2505.3166` Admin Agent: `1.0.0.202505080136.product (784)` | November 14, 2025 |
| MP52 | `145.15.0.100` | `N/A` | Teams client: `1449/1.0.94.2025042103` Company Portal: `5.0.6423.0` Admin Agent: `1.0.0.202412110504.product (753)` | September 17, 2025 |
| MP54/MP56/MP58 | `122.15.0.243 (AOSP)` | `122.15.0.166` | Teams client: `1449/1.0.94.2025165302` Microsoft Intune: `25.02.1` Authenticator: `6.2505.3166` Admin Agent: `1.0.0.202505080136.product (784)` | September 4, 2025 |
| MP52 E2/MP54 E2/MP56 E2/MP58 E2 | `176.15.0.170 (AOSP)` | `176.15.0.19` | Teams client: `1449/1.0.94.2025165302` Microsoft Intune: `25.02.1` Authenticator: `6.2505.3166` Admin Agent: `1.0.0.202505080136.product (784)` | August 18, 2025 |
| CP965 | `143.15.0.144 (AOSP)` | `143.15.0.74` | Teams client: `1449/1.0.94.2025165302` Microsoft Intune: `25.02.1` Authenticator: `6.2505.3166` Admin Agent: `1.0.0.202505080136.product (784)` | August 13, 2025 |
| MP54/MP56/MP58 | `122.15.0.234 (AOSP)` | `122.15.0.166` | Teams client: `1449/1.0.94.2025084203` Microsoft Intune: `24.09.1` Authenticator: `6.2410.7268` Admin Agent: `1.0.0.202412110504.product (753)` | June 30, 2025 |
| CP965 | `143.15.0.138 (AOSP)` | `143.15.0.74` | Teams client: `1449/1.0.94.2025084203` Microsoft Intune: `24.09.1` Authenticator: `6.2410.7268` Admin Agent: `1.0.0.202412110504.product (753)` | June 30, 2025 |
| MP52 E2/MP54 E2/MP56 E2/MP58 E2 | `176.15.0.164 (AOSP)` | `176.15.0.19` | Teams client: `1449/1.0.94.2025084203` Microsoft Intune: `24.09.1` Authenticator: `6.2410.7268` Admin Agent: `1.0.0.202412110504.product (753)` | June 30, 2025 |
| MP54/MP56/MP58 | `122.15.0.231 (AOSP)` | `122.15.0.166` | Teams client: `1449/1.0.94.2025084203` Microsoft Intune: `24.09.1` Authenticator: `6.2407.4386` Admin Agent: `1.0.0.202412110504.product (753)` | April 21, 2025 |
| CP965 | `143.15.0.135 (AOSP)` | `143.15.0.74` | Teams client: `1449/1.0.94.2025084203` Microsoft Intune: `24.09.1` Authenticator: `6.2407.4386` Admin Agent: `1.0.0.202412110504.product (753)` | April 21, 2025 |
| MP52 E2/MP54 E2/MP56 E2/MP58 E2 | `176.15.0.160 (AOSP)` | `176.15.0.19` | Teams client: `1449/1.0.94.2025084203` Microsoft Intune: `24.09.1` Authenticator: `6.2407.4386` Admin Agent: `1.0.0.202412110504.product (753)` | April 21, 2025 |
| MP54/MP56/MP58 | `122.15.0.166` | `N/A` | Teams client: `1449/1.0.94.2024101709` Company Portal: `5.0.6152.0` Admin Agent: `1.0.0.202407050618.product (733)` | February 10, 2025 |
| CP965 | `143.15.0.74` | `N/A` | Teams client: `1449/1.0.94.2024101709` Company Portal: `5.0.6152.0` Admin Agent: `1.0.0.202407050618.product` | February 10, 2025 |
| MP52 E2/MP54 E2/MP56 E2/MP58 E2 | `176.15.0.31` | `N/A` | Teams client: `1449/1.0.94.2024101709` Company Portal: `5.0.6152.0` Admin Agent: ` 1.0.0.202407050618.product` | December 20, 2024 |
| MP52 E2/MP54 E2/MP56 E2/MP58 E2 | `176.15.0.25` | `N/A` | Teams client: `1449/1.0.94.2024082806` Company Portal: `5.0.6152.0` Admin Agent: `1.0.0.202402202353.product` | October 23, 2024 |
| MP54/MP56/MP58 | `122.15.0.160` | `122.15.0.142` | Teams client: `1449/1.0.94.2024082806` Company Portal: `5.0.6152.0` Admin Agent: `1.0.0.202402202353.product` | Recalled |
| CP965 | `143.15.0.68` | `143.15.0.54` | Teams client: `1449/1.0.94.2024082806` Company Portal: `5.0.6152.0` Admin Agent: `1.0.0.202402202353.product` | Recalled |
| MP52 | `145.15.0.97` | `N/A` | Teams client: `1449/1.0.94.2024060310` Company Portal: `5.0.6152.0` Admin Agent: `1.0.0.202402202353.product` | August 29, 2024 |
| MP54/MP56/MP58 | `122.15.0.157` | `122.15.0.142` | Teams client: `1449/1.0.94.2024071104` Company Portal: `5.0.6152.0` Admin Agent: `1.0.0.202402202353.product` | Recalled |
| CP965 | `143.15.0.65` | `143.15.0.54` | Teams client: `1449/1.0.94.2024071104` Company Portal: `5.0.6152.0` Admin Agent: `1.0.0.202402202353.product` | August 7, 2024 |
| MP52 E2/MP54 E2/MP56 E2/MP58 E2 | `176.15.0.19` | `N/A` | Teams client: `1449/1.0.94.2024071104` Company Portal: `5.0.6152.0` Admin Agent: `1.0.0.202402202353.product` | July 31, 2024 |
| MP52 | `145.15.0.94` | `N/A` | Teams client: `1449/1.0.94.2024060310` Company Portal: `5.0.6152.0` Admin Agent: `1.0.0.202402202353.product` | July 2, 2024 |
| VP59 | `91.15.0.147` | `N/A` | Teams client: `1449/1.0.94.2024060310` Company Portal: `5.0.6152.0` Admin Agent: `1.0.0.202402202353.product` | July 2, 2024 |
| MP52 | `145.15.0.83` | `N/A` | Teams client: `1449/1.0.94.2023072509` Company Portal: `5.0.5484.0` Admin Agent: `1.0.0.202306202019.product` | January 18, 2024 |
| VP59 | `91.15.0.136` | `N/A` | Teams client: `1449/1.0.94.2023091801` Company Portal: `5.0.5484.0` Admin Agent: `1.0.0.202306202019.product` | January 18, 2024 |
| MP54/MP56/MP58 | `122.15.0.142` | `122.15.0.107` | Teams client: `1449/1.0.94.2023091801` Company Portal: `5.0.5484.0` Admin Agent: `1.0.0.202306202019.product` | October 9, 2023 |
| CP965 | `143.15.0.54` | `143.15.0.27` | Teams client: `1449/1.0.94.2023091801` Company Portal: `5.0.5484.0` Admin Agent: `1.0.0.202306202019.product` | October 9, 2023 |
| MP54/MP56/MP58 | `122.15.0.139 ` | `122.15.0.107` | Teams client: `1449/1.0.94.2023063003` Company Portal: `5.0.5484.0` Admin Agent: `1.0.0.202305022347.product` | August 4, 2023 |
| CP965 | `143.15.0.48 ` | `143.15.0.27` | Teams client: `1449/1.0.94.2023050205` Company Portal: `5.0.5484.0` Admin Agent: `1.0.0.202305022347.product` | August 18, 2023 |

>
> ### Firmware versions released to the Federal clouds

 **Audiocodes**

| Device model | Latest firmware version | Minimum version details | Included Microsoft applications | Release date | Cloud |
| --- | --- | --- | --- | --- | --- |
| C435HD/C436HD/C455HD | `2.7.565 (AOSP)` | `N/A` | Teams client: `1449/1.0.94.2026104705` Microsoft Intune: `25.02.1` Authenticator: `6.2605.3066` Admin Agent: `1.0.0.202604060507.product (820)` | October 07, 2026 | GCCH |
| C456HD | `3.1.98 (AOSP)` | `N/A` | Teams client: `1449/1.0.94.2026101002` Microsoft Intune: `25.02.1` Authenticator: `6.2605.3066` Admin Agent: `1.0.0.202604060507.product (820)` | August 04, 2026 | GCCH |
| C435HD/C436HD/C455HD | `2.7.517 (AOSP)` | `N/A` | Teams client: `1449/1.0.94.2026044404` Microsoft Intune: `25.02.1` Authenticator: `6.2601.0189` Admin Agent: `1.0.0.202511230136.product (803)` | June 18, 2026 | GCCH |
| C455HD | `2.7.415 (AOSP)` | `N/A` | Teams client: `1449/1.0.94.2025168802` Microsoft Intune: `25.02.1` Authenticator: `6.2505.3166` Admin Agent: `1.0.0.202505080136.product (784)` | December 9, 2025 | GCCH |
| C435HD | `2.7.415 (AOSP)` | `N/A` | Teams client: `1449/1.0.94.2025087003` Microsoft Intune: `25.02.1` Authenticator: `6.2505.3166` Admin Agent: `1.0.0.202505080136.product (784)` | December 9, 2025 | GCCH |
| C435HD/C455HD | `2.3.453` | `1.19.584` | Teams client: `1449/1.0.94.2024080808` Company Portal: `5.0.6152.0` Admin Agent: `1.0.0.202402202353.product` | September 24, 2025 | GCCH |
| C435HD/C455HD | `1.19.705` | `1.19.456` | Teams client: `1449/1.0.94.2024011003` Company Portal: `5.0.5484.0` Admin Agent: `1.0.0.202310260109.product` | August 27, 2025 | GCCH |
| C435HD/C455HD | `1.19.456` | `1.15.289` | Teams client: `1449/1.0.94.2023020602` Company Portal: `5.0.5484.0` Admin Agent: `1.0.0.202301162118.product` | April 6, 2023 | GCCH |

 **HP | poly**

| Device model | Latest firmware version | Minimum version details | Included Microsoft applications | Release date | Cloud |
| --- | --- | --- | --- | --- | --- |
| CCX350/CCX400/CCX500/CCX505/CCX600/Trio C60 | `9.5.1.0130 (AOSP)` | `N/A` | Teams client: `1449/1.0.94.2026047602` Microsoft Intune: `25.02.1` Authenticator: `6.2601.189` Admin Agent: `1.0.0.202604060507.product (820)` | November 10, 2026 | DoD |
| CCX350/CCX400/CCX500/CCX505/CCX600/Trio C60 | `9.5.1.0130 (AOSP)` | `N/A` | Teams client: `1449/1.0.94.2026047602` Microsoft Intune: `25.02.1` Authenticator: `6.2601.189` Admin Agent: `1.0.0.202604060507.product (820)` | November 10, 2026 | GCCH |
| CCX350/CCX400/CCX500/CCX505/CCX600/Trio C60 | `9.5.0.1321 (AOSP)` | `N/A` | Teams client: `1449/1.0.94.2026047602` Microsoft Intune: `25.02.1` Authenticator: `6.2601.189` Admin Agent: `1.0.0.202604060507.product (820)` | Sepetember 18, 2026 | DoD |
| CCX350/CCX400/CCX500/CCX505/CCX600/Trio C60 | `9.5.0.1321 (AOSP)` | `N/A` | Teams client: `1449/1.0.94.2026047602` Microsoft Intune: `25.02.1` Authenticator: `6.2601.189` Admin Agent: `1.0.0.202604060507.product (820)` | Sepetember 17, 2026 | GCCH |
| CCX350/CCX400/CCX500/CCX505/CCX600/Trio C60 | `9.4.0.1491 (AOSP)` | `N/A` | Teams client: `1449/1.0.94.2025443703` Microsoft Intune: `25.02.1` Authenticator: `6.2509.6046` Admin Agent: `1.0.0.202511230136.product  (803)` | June 26, 2026 | GCCH |
| CCX350/CCX400/CCX500/CCX505/CCX600/Trio C60 | `9.2.1.0765 (AOSP)` | N/A | Teams client: `1449/1.0.94.2025168802` Microsoft Intune: `25.02.1` Authenticator: `6.2505.3334` Admin Agent: `1.0.0.202505080136.product (784)` | June 23, 2026 | DoD |
| CCX350/CCX400/CCX500/CCX505/CCX600/Trio C60 | `9.2.1.0643 (AOSP)` | Teams client: `1449/1.0.94.2025325103` Admin Agent: `1.0.0.202507210031.product (794)` | Teams client: `1449/1.0.94.2025168802` Microsoft Intune: `25.02.1` Authenticator: `6.2505.3334` Admin Agent: `1.0.0.202505080136.product (784)` | February 25, 2026 | DoD |
| CCX350/CCX400/CCX500/CCX505/CCX600/Trio C60 | `9.2.1.0643 (AOSP)` | Teams client: `1449/1.0.94.2025325103` Admin Agent: `1.0.0.202507210031.product (794)` | Teams client: `1449/1.0.94.2025168802` Microsoft Intune: `25.02.1` Authenticator: `6.2505.3334` Admin Agent: `1.0.0.202505080136.product (784)` | December 9, 2025 | GCCH |
| CCX350/CCX400/CCX500/CCX505/CCX600 | `8.1.6.1006` | `N/A` | Teams client: `1449/1.0.94.2024011003` Company Portal: `5.0.5484.0` Admin Agent: `1.0.0.202310260109.product` | September 4, 2025 | DoD |
| Trio C60 | `8.1.6.1005` | `N/A` | Teams client: `1449/1.0.94.2024011003` Company Portal: `5.0.5484.0` Admin Agent: `1.0.0.202310260109.product` | September 4, 2025 | DoD |
| CCX350/CCX400/CCX500/CCX505/CCX600/Trio C60 | `9.0.1.6562` | `N/A` | Teams client: `1449/1.0.94.2024080808` Company Portal: `5.0.6152.0` Admin Agent: `1.0.0.202402202353.product` | February 26, 2025 | GCCH |
| CCX350/CCX400/CCX500/CCX505/CCX600 | `8.1.6.1006` | `8.1.3.1301` | Teams client: `1449/1.0.94.2024011003` Company Portal: `5.0.5484.0` Admin Agent: `1.0.0.202310260109.product` | August 2, 2024 | GCCH |
| Trio C60 | `8.1.6.1005` | `8.1.3.1300` | Teams client: `1449/1.0.94.2024011003` Company Portal: `5.0.5484.0` Admin Agent: `1.0.0.202310260109.product` | August 2, 2024 | GCCH |
| CCX350/CCX400/CCX505/CCX600 | `8.1.2.1122` | N/A | Teams client: `1449/1.0.94.2023041203` Company Portal: `5.0.5484.0` Admin Agent: `1.0.0.202301162118.product` | January 22, 2024 | DoD |
| CCX350/CCX400/CCX500/CCX505/CCX600 | `8.1.5.1732` | `8.1.3.1301` | Teams client: `1449/1.0.94.2023072509` Company Portal: `5.0.5484.0` Admin Agent: `1.0.0.202306202019.product` | January 19, 2024 | GCCH |
| Trio C60 | `8.1.5.1737` | `8.1.3.1300` | Teams client: `1449/1.0.94.2023072509` Company Portal: `5.0.5484.0` Admin Agent: `1.0.0.202306202019.product` | January 19, 2024 | GCCH |
| CCX500 | `8.1.2.1122` | `N/A` | Teams client: `1449/1.0.94.2023041203` Company Portal: `5.0.5484.0` Admin Agent: `1.0.0.202301162118.product` | September 26, 2023 | DoD |
| CCX350/CCX400/CCX500/CCX505/CCX600 | `8.1.3.1301` | `N/A` | Teams client: `1449/1.0.94.2023060906` Company Portal: `5.0.5484.0` Admin Agent: `1.0.0.202306202019.product` | August 10, 2023 | GCCH |
| Trio C60 | `8.1.3.1300` | `N/A` | Teams client: `1449/1.0.94.2023060906` Company Portal: `5.0.5484.0` Admin Agent: `1.0.0.202306202019.product` | August 10, 2023 | GCCH |
| CCX350/CCX400/CCX500/CCX505/CCX600 | `8.1.2.1122` | `N/A` | Teams client: `1449/1.0.94.2023041203` Company Portal: `5.0.5484.0` Admin Agent: `1.0.0.202301162118.product` | May 8, 2023 | GCCH |
| CCX350/CCX400/CCX500/CCX505/CCX600 | `8.1.1.3290` | `N/A` | Teams client: `1449/1.0.94.2022110803` Company Portal: `5.0.5484.0` Admin Agent: `1.0.0.202301162118.product` | March 30, 2023 | GCCH |
| Trio C60 | `8.1.1.3291` | `N/A` | Teams client: `1449/1.0.94.2022110803` Company Portal: `5.0.5484.0` Admin Agent: `1.0.0.202301162118.product` | March 30, 2023 | GCCH |
| CCX350/CCX400/CCX500/CCX505/CCX600 | `8.0.2.3267` | `N/A` | Teams client: `1449/1.0.94.2022110803` Company Portal: `5.0.5484.0` Admin Agent: `1.0.0.202209060820.product` | February 16, 2023 | GCCH |
| Trio C60 | `8.0.2.3266` | `N/A` | Teams client: `1449/1.0.94.2022110803` Company Portal: `5.0.5484.0` Admin Agent: `1.0.0.202209060820.product` | February 16, 2023 | GCCH |

# [End of certification](#tab/eol)
| Device Category | Device Model | Android OS Version | Certification end date | Microsoft support end date |
| --- | --- | --- | --- | --- |
| Teams phones - conference | Poly Trio 8500/8800 | 7 | October 4, 2021 | October 4, 2023 |
| Teams phones | Yealink T55/T55A | 7 | October 4, 2021 | October 4, 2023 |
| Teams phones | Yealink T56/T56A | 7 | October 4, 2021 | October 4, 2023 |
| Teams phones | Yealink T58/T57A | 7 | October 4, 2021 | October 4, 2023 |
| Teams phones - conference | Yealink CP960 | 7 | October 4, 2021 | October 4, 2023 |
| Teams phones | Lenovo ThinkSmart View | 8.1 | December 31, 2021 | December 31, 2023 |
| Teams phones | Yealink MP52 | 9 | August 5, 2023 | August 5, 2025 |
| Teams phones - video | Yealink VP59 | 9 | August 5, 2023 | August 5, 2025 |
| Teams phones | AudioCodes C448HD | 9 | August 5, 2023 | August 5, 2025 |
| Teams phones | AudioCodes C450HD | 9 | August 5, 2023 | August 5, 2025 |
| Teams phones - conference | Crestron UC-2 | 9 | August 5, 2023 | August 5, 2025 |
| Teams phones | Crestron UC-P8 | 9 | August 5, 2023 | August 5, 2025 |
| Teams phones | Crestron UC-P10 | 9 | August 5, 2023 | August 5, 2025 |
| Teams phones - video | Crestron UC-P8-C | 9 | August 5, 2023 | August 5, 2025 |
| Teams phones - video | Crestron UC-P10-C | 9 | August 5, 2023 | August 5, 2025 |

---
