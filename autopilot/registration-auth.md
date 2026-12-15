---
source: https://learn.microsoft.com/autopilot/registration-auth
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "8kARXt4KR6F/kwh7b1WCHx7AfLM="
last_modified: Fri, 04 Dec 2026 21:39:00 GMT
learn_updated_at: 2026-05-19T12:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/autopilot/registration-auth
sha256: 7e261596be3528d282c503793f204eb3192f937bf3ee2d1fc4bcdecf0da2b775
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Windows Autopilot customer consent

This article describes how a cloud service provider (CSP) partner (direct bill, indirect provider, or indirect reseller) or an OEM can get customer authorization to register Windows Autopilot devices on the customer's behalf.

## CSP authorization

CSP partners can get customer authorization to register Windows Autopilot devices on the customer's behalf per the following restrictions:

| **Method** | **Description** |
| --- | --- |
| **Direct CSP** | Gets direct authorization from the customer to register devices. |
| **Indirect CSP Provider** | Gets implicit permission to register devices through the relationship their CSP Reseller partner has with the customer. Indirect CSP Providers register devices through Microsoft Partner Center. |
| **Indirect CSP Reseller** | Gets direct authorization from the customer to register devices. At the same time, their indirect CSP Provider partner also gets authorization, which means that either the Indirect Provider or the Indirect Reseller can register devices for the customer. However, the Indirect CSP Reseller must register devices through the Microsoft Partner Center UI (manually uploading CSV file). The Indirect CSP Provider can register devices using the Microsoft Partner Center APIs. |

### Steps

For a CSP to register Windows Autopilot devices for a customer, the customer must first grant that CSP partner permission using the following process:

1. CSP sends link to customer requesting authorization/consent to register/manage devices on their behalf. To do so:

    1. CSP logs into Microsoft Partner Center.
    2. Select **Dashboard** on the top menu.
    3. Select **Customer** on the side menu.
    4. Select the **Request a reseller relationship** link:

        [![Request a reseller relationship.](images/csp1.png)](images/csp1.png#lightbox)
    5. Select the checkbox indicating if delegated admin rights are desired:

        [![Delegated rights.](images/csp2.png)](images/csp2.png#lightbox)

        Note

        Depending on the partner, they might request Delegated Admin Permissions (DAP) when requesting this consent. If possible, it's better to use the newer DAP-free process (shown in this document). If not, their DAP status can be easily removed from the [Microsoft 365 admin center](https://admin.microsoft.com/). For more information, see [Obtain permissions to manage a customer's service or subscription](/en-us/partner-center/customers_revoke_admin_privileges).
    6. Send the template in the previous step to the customer via email.
2. Customer with Microsoft 365 admin center Global Administrator privileges selects the link in email. The link takes them to the following [Microsoft 365 admin center](https://admin.microsoft.com/) page:

    [![Screenshot of Accept agreement and authorize partner page - delegated admin rights.](images/csp3a.png)](images/csp3a.png#lightbox)

    The above image is what the customer sees if they requested delegated admin rights (DAP). The page says what Admin roles are being requested. If the customer didn't request delegated admin rights, they would see the following page:

    [![Screenshot of Accept agreement and authorize partner page.](images/csp3b.png)](images/csp3b.png#lightbox)

    A user without Global Administrator privileges who selects the link sees a message similar to the following message:

    [![Screenshot of permission page.](images/csp4.png)](images/csp4.png#lightbox)
3. Customer selects the **Yes** checkbox, followed by the **Accept** button. Authorization happens instantaneously.
4. To check that the authorization request is complete, the CSP can check the **Customers** list in their Microsoft Partner Center account. If the customer is in the list, the request is complete. For example:

    [![Customers.](images/csp5.png)](images/csp5.png#lightbox)

Important

The [Microsoft Entra Global Administrator](/en-us/entra/identity/role-based-access-control/privileged-roles-permissions) role is a highly privileged role that should only be used when another role can't be used. This feature requires the Global Administrator role. For other features, Microsoft recommends using roles with the fewest permissions.

## OEM authorization

OEM authorization is only available for those OEMs who are eligible to use OEM Direct API for Windows Autopilot registration and deregistration.

OEMs who are eligible of using Direct API solution have a unique link to provide to their respective customers, which the OEM can request from Microsoft via the **msoemops support** alias. Contact the organization's account manager to obtain this support alias.

1. OEM emails link to their customer.
2. Customer signs into the [Microsoft 365 admin center](https://admin.microsoft.com/) using a cloud-native account (for example, [domain].onmicrosoft.com) with Global Administrator privileges.
3. Customer selects the link in the email, which takes them directly to the following page:

    [![Screenshot of Accept partner invitation page.](images/csp6.png)](images/csp6.png#lightbox)

    A user without Global Administrator privileges who selects the link sees a message similar to the following message:

    [![Screenshot of MSfB permission required page.](images/csp7.png)](images/csp7.png#lightbox)
4. Customer selects the **Yes** checkbox, followed by the **Accept** button, and they're done. Authorization happens instantaneously.

    Note

    Once this process is completed, it isn't currently possible for an administrator to remove an OEM. To remove an OEM or revoke their permissions, send a request to msoemops@microsoft.com
5. The OEM can use the Validate Device Submission Data API to verify the consent is completed.

    Note

    - This API is discussed in the [API Whitepaper, p. 14ff](https://devicepartner.microsoft.com/assets/detail/windows-autopilot-integration-with-oem-api-design-whitepaper-docx). This link is only accessible by Microsoft Device Partners. As discussed in this article, it's a best practice recommendation for OEM partners to run the API check to confirm customer consent is received before attempting to register devices. This check can help avoid errors in the registration process.
    - During the OEM authorization registration process, no delegated admin permissions are granted to the OEM.

## Summary

At this stage of the process, Microsoft is no longer involved. The consent exchange happens directly between the OEM and the customer. It all also happens instantaneously - as quickly as buttons are selected.
