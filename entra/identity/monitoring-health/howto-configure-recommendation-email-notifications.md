---
source: https://learn.microsoft.com/entra/identity/monitoring-health/howto-configure-recommendation-email-notifications
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "RU3+mBrgoESJTHUYFZIRFDFlnCI="
last_modified: Mon, 07 Dec 2026 09:55:39 GMT
learn_updated_at: 2026-12-07T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/monitoring-health/howto-configure-recommendation-email-notifications
sha256: 9388ac327509413b9af2f4a79dcc4f4940b3f2e4bb49695b8727804e871e7bf5
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# How to configure Microsoft Entra recommendation emails - Microsoft Entra ID

Microsoft Entra recommendations are a powerful resource to monitor and maintain the health and security of your tenant. Email notifications are sent to specific tenant administrative roles when a new recommendation is available for your tenant. These emails help administrators stay on top of the latest recommendations so they can take quick action, but you can turn off these emails for the tenant.

Important

Microsoft Entra recommendation emails are currently in PREVIEW. This information relates to a prerelease product that might be substantially modified before release. Microsoft makes no warranties, expressed or implied, with respect to the information provided here.

## Prerequisites

To update the Microsoft Entra recommendation email notification settings for your tenant, you need to have the [Security Administrator](../role-based-access-control/permissions-reference#security-administrator) role.

## What do the recommendation emails contain?

The email notifications provide a basic summary of the specific recommendation with a link to the related area of the Microsoft Entra admin center. The email also includes a link to related documentation so you can learn more about the recommendation and how to resolve it. These emails are enabled by default, aren't promotional or marketing emails, and don't contain any upselling content. These emails are purely informational and designed to help you act quickly when a new recommendation is available.

## Who receives email notifications?

Not all Microsoft Entra recommendations send email notifications. For those recommendations that do send email notifications, the administrative roles that receive the notifications vary. For details, see the [Recommendations overview table](overview-recommendations#recommendations-overview-table).

## How to update your email notification settings

Tenants are opted in to receive Microsoft Entra recommendation emails by default. To turn off these emails, follow these steps:

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Security Administrator](../role-based-access-control/permissions-reference#security-administrator).
2. Browse to **Entra ID** &gt; **Overview** &gt; **Recommendations**.
3. Select **Email settings**.

    [![Screenshot of the recommendations page with the email settings button highlighted.](media/howto-configure-recommendation-email-notifications/recommendation-email-settings.png)](media/howto-configure-recommendation-email-notifications/recommendation-email-settings.png#lightbox)
4. In the **Recommendation email settings** panel that opens, uncheck the **Send email notifications for new recommendations** box and select the **Submit** button.

    [![Screenshot of the email notifications checkbox.](media/howto-configure-recommendation-email-notifications/recommendation-email-settings-checkbox.png)](media/howto-configure-recommendation-email-notifications/recommendation-email-settings-checkbox.png#lightbox)

All email notifications for all Microsoft Entra recommendations are now blocked for the entire tenant and are no longer sent to the tenant's administrative roles.
