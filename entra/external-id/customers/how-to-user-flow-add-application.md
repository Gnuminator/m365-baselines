---
source: https://learn.microsoft.com/entra/external-id/customers/how-to-user-flow-add-application
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "RICQPlx/FmAfI0rFE6Iksf2GdiU="
last_modified: Tue, 08 Dec 2026 09:56:07 GMT
learn_updated_at: 2026-12-08T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/external-id/customers/how-to-user-flow-add-application
sha256: 13db6695697393e20d2e1f55f1398b693bd7e3552bb48301d6697c66799ef4c5
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Add an application to a user flow - Microsoft Entra External ID

**Applies to**: ![Green circle with a white check mark symbol that indicates the following content applies to external tenants.](../media/common/applies-to-yes.png) External tenants ([learn more](/en-us/entra/external-id/tenant-configurations))

A user flow defines the authentication methods a customer can use to sign in to your application and the information they need to provide during sign-up. After you [create a user flow](how-to-user-flow-sign-up-sign-in-customers), you can associate it with one or more of the applications registered in your external tenant.

Because you might want the same sign-in experience for all of your apps, you can add multiple apps to the same user flow. But only one sign-in experience is needed for an application, so you can add each application to just one user flow.

## Prerequisites

- **A sign-up and sign-in user flow**: Before you begin, [create the user flow](how-to-user-flow-sign-up-sign-in-customers) that you want to associate with your application.
- **Application registration**: In your external tenant, [register your application](/en-us/entra/identity-platform/quickstart-register-app).

## Add the application to the user flow

If you already registered your application in your external tenant, you can add it to the new user flow. This step activates the sign-up and sign-in experience for users who visit your application. An application can have only one user flow, but a user flow can be used by multiple applications.

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com).
2. Browse to **Entra ID** &gt; **External Identities** &gt; **User flows**.
3. From the list, select your user flow.
4. In the left menu, under **Use**, select **Applications**.
5. Select **Add application**.

    ![Screenshot showing selecting an application for the user flow.](media/how-to-user-flow-add-application/assign-user-flow.png)
6. Select the application from the list. Or use the search box to find the application, and then select it.
7. Choose **Select**.

## Extension app

You might find an app named **b2c-extensions-app** in the application list. This app is created automatically inside the new directory, and it contains all extension attributes for your external tenant. If you want to collect information beyond the built-in attributes, you can create [custom user attributes](how-to-define-custom-attributes) and add them to your sign-up user flow. Custom attributes are also known as directory extension attributes, as they extend the user profile information stored in your customer directory. All extension attributes for your external tenant are stored in the **b2c-extensions-app**. Do not delete this app. You can learn more about this app [here](/en-us/azure/active-directory-b2c/extensions-app).
