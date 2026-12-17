---
source: https://learn.microsoft.com/deployedge/microsoft-edge-cross-tenant-support-using-intune-mam
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "E9+fnN16xE2WNWkWChooh68myGE="
last_modified: Fri, 04 Dec 2026 13:43:31 GMT
learn_updated_at: 2026-10-06T16:11:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/deployedge/microsoft-edge-cross-tenant-support-using-intune-mam
sha256: 4b0284c39e8b8498032778492f303593df5fbab45b2b3a597d3aea0e84347c2d
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Protect corporate data in Microsoft Edge using Intune App Protection (MAM)

Edge for Business supports Intune App Protection (MAM) policies on Windows, including for users working on devices managed by a different tenant.

This capability allows organizations to apply data protection controls—such as clipboard restrictions, protected downloads, watermarking, and leak prevention—directly to Edge work profiles without requiring full device management. Policies are enforced through Microsoft Intune App Protection policies and Microsoft Entra Conditional Access, ensuring corporate data accessed through Edge remains governed by your tenant even in cross-tenant scenarios like contractors, partners, or mergers.

When configured, Edge automatically receives MAM policies after user enrollment and enforces protections consistently across supported features, while preserving a native browser experience for end users.

## What this article covers

- How Entra Conditional Access, Intune App Protection, and Edge for Business enable MAM protections on Windows
- Supported scenarios and known limitations for Edge MAM, including cross-tenant devices
- Configuration steps for Conditional Access, App Protection policies, and user enrollment

### Prerequisites

#### Licensing

- Microsoft Intune
- Microsoft Entra ID P1 or P2 (for Conditional Access)

#### Supported platforms

- Windows 10/11
- Microsoft Edge for Business version 147 or later

### How Entra, Intune, and Edge for Business deliver protections

![Screenshot how entra, intune, edge work together ](media/microsoft-edge-cross-tenant-support-using-intune-mam/img0.png)

Microsoft Edge uses **Microsoft Entra Conditional Access** to require app protection when users access corporate resources. This requirement triggers **Intune App Protection (MAM)** enrollment for the Edge **work profile,** without enrolling the device.

**Intune App Protection Policies** define which data protections apply, and **Edge enforces those protections directly in the browser,** scoped only to organizational data. This enables secure access on unmanaged or cross-tenant Windows devices while leaving personal browsing unaffected.

### Supported Scenarios and Known Limitations

| Limitation | Impact |
| --- | --- |
| Same-tenant managed devices | Devices managed by the **same tenant** aren't supported with the Conditional Access configuration described in this article. Users can't access Conditional Access–protected data in this configuration. |
| Endpoint DLP enabled on device | If **device level Endpoint DLP** is enabled, Intune App Protection (MAM) policies cannot be applied to Edge work profiles on that device unless a policy is set to bypass this limitation. Otherwise, profile switching will not be available, and the added profile must be removed. |
| Microsoft Defender for Cloud Apps DLP policy | Beginning with Microsoft Edge version 149, when a Microsoft Defender for Cloud Apps (MDCA) Data Loss Prevention policy and an Intune App Protection (MAM) policy both apply, the MDCA DLP policy takes precedence. Microsoft Entra Conditional Access continues to apply, but the MDCA policy is enforced instead of the MAM app protection policy. Because both policy sources are controlled by the same tenant in this configuration, administrators can modify the MDCA policy to achieve the desired behavior. |

#### How to verify whether Endpoint DLP is enabled on a device

1. Open Microsoft Edge
2. Navigate to `edge://edge-dlp-internals`
3. On the Feature Status page, check the **Provider Name** field

If the **Provider State** is set to **Available** and the provider is **Endpoint DLP**, device-level Endpoint DLP is enabled.

**Example:**

| Provider Name | Provider State |
| --- | --- |
| Endpoint DLP | Available |

The device-level Endpoint DLP block can be bypassed using the policy `MAMWithDeviceDLPEnabled`. This policy must be configured by the tenant managing the device. If using Edge version 148 or later, this policy is configurable via Intune. If using Edge version 147, you can use group policy or the registry to set the policy.

### Configuration Steps

#### Step 1: Conditional Access Policy Requiring APP

In the Entra admin center (entra.microsoft.com):

1. Go to **Conditional Access → Create new policy**

    ![Screenshot that shows the authentication dialog.](media/microsoft-edge-cross-tenant-support-using-intune-mam/01.png)
2. Create a Conditional Access policy that requires app protection for Edge access:

    | Settings Policy Field | Value |
    | --- | --- |
    | Users or agents (Preview) | Target users or groups |
    | Target resourcers | Office 365 (or other protected resources) |
    | Conditions -&gt; Client apps | Browser |
    | Conditions -&gt; Device platforms | Windows |
    | Grant | Require App Protection policy |

**Not supported**

- “Require compliant device” (users will be blocked from MAM enrollment)

### Step 2: Configure an App Protection Policy

In the Intune admin center:

1. Go to **Apps → Protection → Create → Windows**

[![Screenshot that shows Microsoft Intune Apps &gt; Protection page listing deployed app protection policies across platforms.](media/microsoft-edge-cross-tenant-support-using-intune-mam/02.png)](media/microsoft-edge-cross-tenant-support-using-intune-mam/02.png#lightbox)

1. Create an App Protection policy for Windows. Under Apps, select **Microsoft Edge.**
2. Configure data protection settings as needed [see here.](/en-us/deployedge/microsoft-edge-enabling-dlp-features)
3. Assign the policy to the same user group targeted by the Conditional Access policy created in step 1.
4. Review and create the new policy.

**Reference:** [Secure your corporate data in Intune with Microsoft Edge for Business](/en-us/intune/intune-service/apps/mamedge-overview)

### Step 3: Enrolling a user’s Edge profile in MAM

#### User Steps

1. Open **Microsoft Edge** on the managed device.
2. Navigate to a corporate resource (for example, SharePoint or internal site).
3. Attempt to sign in to the resource using corporate credentials.
4. Encounter a **Conditional Access block.**

![Screenshot that shows the authentication dialog](media/microsoft-edge-cross-tenant-support-using-intune-mam/img10.png)

1. Follow the prompt to **switch Edge profile.**
2. Complete the sign-in flow and accept any prompts.
3. **Important:** Select **Yes** in the dialog prompt.

![Screenshot that shows the SSO and device registration consent prompt](media/microsoft-edge-cross-tenant-support-using-intune-mam/img11.png)

1. After sign-in, Edge will start receiving **MAM policies** automatically.

At this stage, users are enrolled in MAM and Edge for Business can apply app protection policies.

To control how organizational data is handled within the browser — including clipboard access, downloads, and data sharing between apps — you must configure data protection settings in the Edge Management Service and Intune.

[See here](/en-us/deployedge/microsoft-edge-enabling-dlp-features) to define these controls.
