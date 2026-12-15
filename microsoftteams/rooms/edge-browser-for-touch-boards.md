---
source: https://learn.microsoft.com/microsoftteams/rooms/edge-browser-for-touch-boards
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "91ZXjUEwrQlpr2fXvKwdk15+bjo="
last_modified: Wed, 09 Dec 2026 13:21:12 GMT
learn_updated_at: 2026-12-09T12:47:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/rooms/edge-browser-for-touch-boards
sha256: c2aab3235dbeef9bb3f792acae4f69541d2ccb1ebace2c78cca5ce64edc5be48
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Edge browser on Teams Rooms touch boards - Microsoft Teams

Teams Rooms touch board devices, such as Surface Hub 3, support a built-in Microsoft Edge browser running in private browsing mode. This feature allows users in meeting rooms to securely access websites directly from the room system’s touch display, whether during a meeting or outside of one. Additionally, when a user shares the Edge browser window during a meeting (using the room system’s Share menu), a toggle is available to enable or disable sharing of the browser’s audio into the meeting. With the Edge browser enabled and configured, users in the room can tap the **Edge** icon on the Teams Rooms touch board device to launch a private browsing session. During meetings, users can use the **Share** tray to share the Edge browser content with meeting participants.

Note

Edge browser on Teams Rooms devices is restricted from accessing the room’s camera and microphone directly through the browser. This limitation is in place to prevent conflicts with the Teams Rooms application, which manages AV hardware for meetings and collaboration.

Check out our video to learn more about using the Edge browser on Microsoft Teams Rooms touch board devices:

## Step 1: Confirm requirements

1. Supported devices: A certified Teams Rooms on Windows touch board device.
2. Teams Rooms Pro license assigned to resource account signed in to the device.
3. Teams Rooms on Windows application version 5.4 or later installed on the device.

## Step 2: Configure Edge browser settings

### Configure a single device

1. Sign in to the [Teams Pro Management Portal](enrolling-mtrp-managed-service) and select the Teams Rooms on Windows touch board device you want to configure.
2. Go to the **Settings** tab and then find the **Device** settings section.
3. Adjust Edge browser settings:

- **Edge browser (on/off)**: Enable or disable the Edge browser feature on the Teams Rooms device. Turn this setting on to allow the Edge browser to be used on that device (the browser icon will appear on the device’s home screen when enabled). It’s disabled by default.
- **Edge browser start page**: Specify the webpage to open automatically when the browser launches. Only one browser tab can be specified by adding a single URL. This setting isn't available in GCC environments.

Note

Previously this setting allowed multiple tabs to be launched as start pages using a comma separated URL list. This feature is no longer available and restricted to a single start page.

- **Edge browser inactivity timeout**: This setting defines how long the browser can stay idle (with no user interaction) before it automatically closes itself. Enter a value from 0 to 100 minutes. (A value of 0 minutes means the session has no automatic timeout and will remain open until manually closed.) 10-minute is the default.

1. Apply the changes. To learn more, see [Managing Microsoft Teams Rooms on Windows devices](/en-us/microsoftteams/rooms/pro-portal-settings#changing-settings).

### Configure multiple devices

To apply Edge browser settings across multiple devices at once, use **Device Settings Jobs** in the portal. This method allows you to create and deploy configuration profiles to groups of Teams Rooms devices. To learn more, see [Managing Microsoft Teams Rooms on Windows devices](/en-us/microsoftteams/rooms/pro-portal-settings#device-settings-jobs-for-bulk-changes).

## Step 3: Review Microsoft 365 sign-in requirements

When using the Edge browser on a touch board, end users may wish to login to their Microsoft 365 account to access files or collaborate on a document. It requires the end user to authenticate using their personal credentials that are subject to your organization’s conditional access policies.

Depending on your organization’s conditional access design, users may be blocked due to the design of InPrivate mode in Microsoft Edge that prevents conditional access from getting device **or** user context information as part of the sign-in. This means that conditional access controls that grant access based on device compliance status or user account app protection policies may not work with the kiosk mode Edge browser provided as part of Teams Rooms on Windows. In this case, the conditional access administrator may need to create a policy excluding sign-in attempts from Teams Rooms Touch Board devices. It can be accomplished in several ways including [Compliant Network (via Global Secure Access)](/en-us/entra/global-secure-access/how-to-compliant-network) or [trusted network location](/en-us/entra/identity/conditional-access/concept-assignment-network).
