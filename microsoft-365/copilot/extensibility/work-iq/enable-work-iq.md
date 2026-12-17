---
source: https://learn.microsoft.com/microsoft-365/copilot/extensibility/work-iq/enable-work-iq
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "i28GF5tozBimSt4+P5A+j49O2Jo="
last_modified: Fri, 04 Dec 2026 02:30:22 GMT
learn_updated_at: 2026-06-25T13:33:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/work-iq/enable-work-iq
sha256: 0d294e48ee8f6f4de15f0dc2e4447aae6db6e0c0c7f987492291edb23449b412
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Enable your tenant for Work IQ

Work IQ is a workplace intelligence layer that delivers a semantic understanding of everything happening across your business. It enables developers to build agents, applications, and workflows that securely reason over Microsoft 365 and connected business systems, with grounded, permission-aware context applied automatically. This approach eliminates the need to build custom retrieval pipelines, orchestration logic, or compliance enforcement for workplace intelligence.

This guide covers enabling Work IQ in your tenant.

## Prerequisites

- A usage-based billing plan set up in Copilot Studio with an Azure subscription and resource group assigned. For more information about Work IQ billing, see [Understand usage-based billing and cost management for Copilot Credits](/en-us/microsoft-365/copilot/usage-based-billing-overview-copilot-credits).
- The user assigned to the billing plan
- A user with Global Administrator role for the one-time Work IQ setup

## Enable Work IQ API in your organization

>
> ⏱️ ~5 minutes, one-time per organization.

This section creates the Work IQ service principal in your organization, which provisions the Work IQ resource so your applications can request tokens for it. You (or your organization's Global Administrator) can use the Microsoft Entra admin center or the Azure CLI to complete the following steps.

# [Admin center](#tab/entra-admin)
1. Go to [Graph Explorer](https://developer.microsoft.com/graph/graph-explorer) and sign in with an admin account.
2. Set the method to **POST** and the URL to `https://graph.microsoft.com/v1.0/servicePrincipals`. Graph Explorer surfaces relevant scopes based on the URL and method, so enter the URL before consenting in the next step.
3. Select **Modify permissions** and consent to `Application.ReadWrite.All`. This step is a one-time admin action and grants the scope **only for your own Graph Explorer session**. It doesn't change organization-wide permissions.
4. Enter the following in the **Request body**.

    ```json
    {
      "appId": "fdcc1f02-fc51-4226-8753-f668596af7f7"
    }
    ```
5. Select **Run query**. A **201 Created** response confirms success. A conflict error means the service principal already exists.

# [Azure CLI](#tab/azure-cli)
Create the Work IQ service principal in your organization by running the following command.

```azurecli
az ad sp create --id fdcc1f02-fc51-4226-8753-f668596af7f7
```

---

Your tenant is now ready to test. To test your configuration by using the provided sample code, see the [A2A quickstart](a2a/quickstart) guide.
