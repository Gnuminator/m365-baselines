---
source: https://learn.microsoft.com/entra/global-secure-access/tutorial-microsoft-traffic-source-ip-restoration
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "T/5FLP8c0pgFntTRAJiqB5HXKdg="
last_modified: Sat, 05 Dec 2026 09:50:59 GMT
learn_updated_at: 2026-06-30T22:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/global-secure-access/tutorial-microsoft-traffic-source-ip-restoration
sha256: a2fecbf6bc0c79638e701c9c1f27c2a6ede4dab6be9df5e615ac8c491e9ad81c
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Tutorial: Enable source IP restoration - Global Secure Access

When users connect through a cloud-based proxy or security service edge (SSE) solution, downstream services can see the egress IP address of the cloud proxy instead of the user's original source IP. Without the original source IP, IP-based Conditional Access policies, risk detections, audit logs, and sign-in logs can be less accurate.

Source IP restoration detects and securely communicates the original egress IP address of the end user to Microsoft Entra ID and Microsoft Graph.

In this tutorial, you learn how to:

- Recognize what source IP restoration does and why it matters.
- Enable Global Secure Access signaling for Microsoft Entra ID and Microsoft Graph.
- Verify that Microsoft Entra sign-in logs show the user's actual source IP.

## Key concepts

Source IP restoration helps your organization:

- Continue to enforce IP-based location policies in Microsoft Entra Conditional Access.
- Improve the accuracy of Microsoft Entra ID Protection risk detections.
- Record accurate source IP information in Microsoft Entra sign-in logs and audit logs.

Source IP restoration is enabled by default for new tenants. If you enabled Global Secure Access features in your tenant before June 2025, you might need to explicitly enable source IP restoration.

## Step 1: Enable Global Secure Access signaling for Microsoft Entra ID and Microsoft Graph

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as a Global Secure Access Administrator.
2. Browse to **Global Secure Access** &gt; **Settings** &gt; **Session management** &gt; **Adaptive Access**.
3. Select the toggle to **Enable Conditional Access Signaling for Microsoft Entra ID**.

    [![Screenshot that shows the Enable Conditional Access Signaling for Microsoft Entra ID toggle enabled.](media/tutorial-microsoft-traffic/conditional-access-signaling.png)](media/tutorial-microsoft-traffic/conditional-access-signaling.png#lightbox)

By enabling this setting, Microsoft Entra ID and Microsoft Graph receive the public egress source IP address of the user.

Caution

If your organization has active Conditional Access policies based on IP location checks, and you later disable Global Secure Access signaling, you might unintentionally block targeted end users from accessing resources. If you must disable this feature, first delete any corresponding Conditional Access policies.

## Step 2: Generate a sign-in log

1. On the device with the Global Secure Access client installed and running, open a browser.
2. Go to any application that's integrated with your Microsoft Entra ID tenant.
3. Complete the sign-in.

## Step 3: Verify sign-in log behavior

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a Security Reader.
2. Browse to **Entra ID** &gt; **Users**.
3. Select your test user.
4. Select **Sign-in logs**.
5. Select the sign-in event that you generated in the previous step.
6. Verify that the sign-in log includes the user's actual public egress IP address.

    [![Screenshot of sign-in activity details that show the user IP address and Through Global Secure Access set to Yes.](media/tutorial-microsoft-traffic/source-ip-restoration.png)](media/tutorial-microsoft-traffic/source-ip-restoration.png#lightbox)

Sign-in log data might take some time to appear. This delay is normal because the data undergoes processing before it appears.

## What you learned

In this exercise, you accomplished the following tasks:

- **Enabled Conditional Access signaling for Microsoft Entra ID:** Microsoft Entra ID and Microsoft Graph can receive the user's actual public egress IP.
- **Verified source IP restoration in sign-in logs:** You confirmed that Microsoft Entra sign-in logs reflect source IP information for sessions that use the Microsoft traffic profile.
