---
source: https://learn.microsoft.com/deployedge/microsoft-edge-enabling-dlp-features
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "Jt6MiZ+t4aoAPMah/jV72KjsseU="
last_modified: Fri, 04 Dec 2026 10:42:50 GMT
learn_updated_at: 2026-11-17T18:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/deployedge/microsoft-edge-enabling-dlp-features
sha256: c6b61761e8e5616bfd14432fa23a7a217d8fd844124af305a8c5d20786848554
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Data protection features for Microsoft Edge using Intune App Protection (MAM)

This guidance applies to Microsoft 365 E3 customers configuring Edge for Business DLP features through Intune Mobile Application Management (MAM), where the Edge work profile is the trusted boundary. All policies described here (Protected Clipboard, Screen Capture Protection, Watermarking, Protected Downloads, etc) apply profile-wide to every tab signed into the Edge work profile on the targeted device. No per-site or per-app configuration is required; if the MAM policy is applied to the profile, the controls are active across the entire profile.

If you are on Microsoft 365 E5 and want to use Microsoft Purview DLP to define the trust boundary at the per-site / per-app level instead of profile-wide, see [Microsoft Purview DLP.](/en-us/purview/dlp-browser-dlp-learn)

## Protected Clipboard

Protected clipboard restricts copy/paste to the managed profile, allowing users to stay productive while corporate data stays secure. **NOTE:** When the Intune App Protection clipboard policy is set to Org dest, Org source (or Org dest, Any source), Screen Capture Protection activates across the entire Edge work profile automatically. It applies to every tab in the work profile.

### Admin Steps

In **Intune Admin Center (intune.microsoft.com):**

1. Go to **Apps → App Protection Policies → Windows.**
2. Modify the App Protection Policy you’ve configured for users receiving MAM policies.
3. Under **Data Protection**, configure:

- **Option 1:** Allow cut/copy/paste between org destinations and org sources.
- **Option 2:** Allow cut/copy/paste between org destinations and any sources.

### Effect

- **Option 1:** Copy/paste is restricted to the protected Edge for Business work profile.
- **Option 2:** Copy/paste is restricted to the protected Edge for Business work profile, but users can paste data into the browser from unprotected locations.

### Protected Downloads

For Intune app protection policy settings, see [App protection policy settings for Windows: Data transfer](/en-us/intune/app-management/protection/ref-settings-windows#data-transfer).

#### Admin Steps

1. Sign in to the [Microsoft Intune admin center](https://intune.microsoft.com/).
2. Go to **Apps** &gt; **App protection policies**, select **Create policy**, and choose **Windows**.
3. On **Basics**, enter a policy name and an optional description, then select **Next**.
4. On **Apps**, select **Select apps**, choose **Microsoft Edge**, select **Select**, and then select **Next**.
5. On **Data protection**, set **Send org data to** to **Selected apps**, and set **Allowed data destinations** to **OneDrive for Business**. Select **Next**.
6. On **Health checks**, review and configure the settings for your organization's requirements, then select **Next**.
7. On **Assignments**, select the user groups to target, then select **Next**.
8. On **Review + create**, review the policy and select **Create**.

Note

The protected-upload option can appear in Intune before the corresponding Edge experience is available. Setting **Receive data from** to **Selected apps** (including when **OneDrive for Business** is selected), or to **No destination or source**, currently blocks uploads. Only **All sources** allows uploads. An Edge browser experience to support uploads from OneDrive for Business under this policy is planned for early 2027.

#### Effect

When users download files in Edge with this policy configured, the files are redirected to a OneDrive for Business folder in the path **‘My files &gt; Documents &gt; Microsoft Edge &gt; Downloads’**.

This folder is managed by your tenant and enforces organizational compliance.

### Watermarking

#### Admin Steps

In the **Edge Management Service** (admin.microsoft.com → Settings → Microsoft Edge)

1. Create a new **Configuration policy** targeted to the intended users.
2. Ensure **Windows 10+** is selected for platforms and policy type is **Cloud.**
3. No settings need to be added when creating the policy.
4. Under Assignments, select the intended users.

(After the Configuration Policy has been created and saved) In your **Configuration policy,** navigate to **Customization Settings → Security Settings.**

1. Enable **Watermarking** for users who are receiving MAM policies.

#### Effect

- MAM-managed profiles have a watermark throughout the entire profile (Note: users need at least one Intune app protection policy and this watermarking policy for the watermark to be enabled).

### Additional Leak Controls

### Defaults Applied

- **Screenshot Prevention:** Blocks screen captures in protected sessions.
- **Developer Tools Protection:** Restricts access to DevTools when MAM policies are active.

### Admin Note

These controls are enforced when the cut/copy/paste Intune policy is set to any blocking setting (i.e. not “All destinations and sources”).
