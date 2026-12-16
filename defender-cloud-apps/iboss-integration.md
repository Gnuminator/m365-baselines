---
source: https://learn.microsoft.com/defender-cloud-apps/iboss-integration
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "Ty+6AI5VSJdOAZyAMwIs6B/kfdQ="
last_modified: Mon, 14 Dec 2026 13:37:59 GMT
learn_updated_at: 2026-12-14T08:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-cloud-apps/iboss-integration
sha256: f358853765b40b97e742b0c5bb9ffd9e9ba9e716b068bb5ac8a4869197e182a4
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Integrate with iboss - Microsoft Defender for Cloud Apps

If you work with both Defender for Cloud Apps and iboss, you can integrate the two products to enhance your security cloud discovery experience. iboss is a standalone secure cloud gateway that monitors your organization's traffic and enables you to set policies that block transactions. Together, Defender for Cloud Apps and iboss provide the following capabilities:

- Seamless deployment of cloud discovery - Use iboss to proxy your traffic and send it to Defender for Cloud Apps. Proxying traffic through iboss eliminates the need for installation of log collectors on your network endpoints to enable cloud discovery.
- iboss's block capabilities are automatically applied on apps you set as unsanctioned in Defender for Cloud Apps.
- Enhance your iboss admin portal with the Defender for Cloud Apps risk assessment of the top 100 cloud apps in your organization, which can be viewed directly in the iboss admin portal.

## Prerequisites

Before you begin, make sure you have the following licenses:

- A valid license for Microsoft Defender for Cloud Apps
- A valid license for iboss secure cloud gateway (release 9.1.100.0 or later)

## Deploy the iboss integration

To deploy the iboss integration with Defender for Cloud Apps, complete the following steps:

1. In the [Microsoft Defender Portal](https://security.microsoft.com/), do the following integration steps:

    1. Select **Settings**. Then choose **Cloud Apps**.
    2. Under **Cloud Discovery**, select **Automatic log upload**. Then select **+Add data source**.
    3. In the **Add data source** page, enter the following settings:

        - Name = iboss
        - Source = iboss Secure Cloud Gateway
        - Receiver type = Syslog - UDP

        ![Screenshot of the Add data source page with iboss Secure Cloud Gateway selected and Syslog UDP receiver type configured.](media/iboss-integration.png)
    4. Select **View sample of expected log file**. Then select **Download sample log** to view a sample discovery log, and make sure it matches your logs.
2. Investigate cloud apps discovered on your network. For more information and investigation steps, see [Working with cloud discovery](working-with-cloud-discovery-data).
3. Any app that you set as unsanctioned in Defender for Cloud Apps will be pinged by iboss once every ten minutes, and then automatically blocked by iboss. For more information about unsanctioning apps, see [Sanctioning/unsanctioning an app](governance-discovery#sanctioningunsanctioning-an-app).
4. To configure iboss to send traffic logs to Microsoft Defender for Cloud Apps, contact iboss support.
