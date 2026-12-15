---
source: https://learn.microsoft.com/sharepoint/manage-security-groups
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "PCGkKFgQQWA+IkAFqsOcUfwRE4o="
last_modified: Fri, 04 Dec 2026 07:56:35 GMT
learn_updated_at: 2026-07-01T18:12:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/sharepoint/manage-security-groups
sha256: e46cb84d33e72adfcc651ce538684e823e179533a2e05341b0e84248e14ca71c
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Allow only members in specific security groups to share SharePoint and OneDrive files and folders externally - SharePoint in Microsoft 365

As a [SharePoint Administrator](/en-us/sharepoint/sharepoint-admin-role) or [other administrator](/en-us/microsoft-365/admin/add-users/about-admin-roles) in Microsoft 365, you can restrict external sharing of SharePoint and OneDrive content so that only users in specific security groups can share externally. The users in these security groups must be allowed to invite guests in the [Microsoft Entra guest invite settings](/en-us/azure/active-directory/external-identities/external-collaboration-settings-configure).

1. Go to [**Sharing** in the SharePoint admin center](https://go.microsoft.com/fwlink/?linkid=2185222), and sign in with an account that has [admin permissions](sharepoint-admin-role) for your organization.
2. Under **External sharing**, expand **More external sharing settings**.
3. Select **Allow only users in specific security groups to share externally**, and then select **Manage security groups**.

    ![Manage security groups](sharepointonline/media/manage-security-groups.png)
4. In the **Add a security group** box, search for and select the security groups you want to use (up to 12).
5. Next to the security group name, from the **Can share with** dropdown, select either:

    - **Authenticated guests only** (default)
    - **Anyone**
6. Select **Save**.

By selecting **Anyone**, users in that security group can share links to files and folders externally that don't require users to authenticate by using the **Anyone link** in the **Share** dialog box. Forwarded **Anyone links** work internally or externally, but you can't track who has access to shared items or who has accessed shared items. Users in this group can also share to authenticated guests. This option is best for friction-free sharing, provided files and folders in SharePoint and OneDrive aren't considered sensitive.

By selecting **Authenticated guests only**, sharing externally is limited to those guests who authenticate. This option is best for sharing sensitive or proprietary information because it requires guests to verify their identity before they can access the file or folder.
