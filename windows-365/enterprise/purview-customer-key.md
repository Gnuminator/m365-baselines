---
source: https://learn.microsoft.com/windows-365/enterprise/purview-customer-key
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "9xJ4MZoVGDXAv1Pr2scCsY+q+j4="
last_modified: Fri, 04 Dec 2026 08:55:04 GMT
learn_updated_at: 2026-03-26T03:31:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-365/enterprise/purview-customer-key
sha256: 5592fdaba07f2bb55bb4e89a4d7b3cda42b974594572bd79a048334a5a8825c2
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Set up Microsoft Purview Customer Key for Windows 365 Cloud PCs

[Microsoft Purview Customer Key](/en-us/purview/customer-key-overview) is a security feature that lets you add an extra layer of compliance to your data within Microsoft 365 services.

When you use Customer Key with Windows 365 Cloud PCs:

- Your Cloud PC disks, snapshots, and images are encrypted at rest with customer-managed keys instead of Microsoft-managed keys.
- These keys are supplied by you and managed using Azure Key Vault.
- Microsoft manages all other keys, supporting a secure and controlled environment.

You can also [set up Customer Key with managed HSM](/en-us/purview/customer-key-managedhsm#set-up-customer-key-with-managed-hsm).

## Set up Customer Keys for your Windows 365 Cloud PCs

1. [Set up Customer Key](/en-us/purview/customer-key-set-up) as explained in the [Microsoft Purview Customer Key documentation](/en-us/purview/customer-key-overview).
2. [Create a data encryption policy for use with multiple workloads for all tenant users](/en-us/purview/customer-key-manage#create-a-dep-for-use-with-multiple-workloads-for-all-tenant-users). This step includes [assigning a multi-workload policy](/en-us/purview/customer-key-manage#assign-multi-workload-policy). After completing this step, it takes 3-4 hours to update your Intune admin center to include the **Configure** button.
3. Sign in to the [Microsoft Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431) &gt; **Tenant administration** &gt; **Cloud PC encryption type** &gt; **Configure**.

    ![Screenshot of configure button.](media/purview-customer-key/configure.png)
4. Under **Configure encryption type**, select **Microsoft Purview Customer Key** &gt; **Encrypt existing Cloud PCs**.

    ![Screenshot of Encrypt existing Cloud PCs button.](media/purview-customer-key/encrypt.png)
5. In the confirmation window, select **Encrypt**. A notification states that encrypting started.

Important

Switching encryption types is a deliberate re-encryption operation, not a background transition. After the key change is applied, the Windows 365 backend automatically re-encrypts each Cloud PC's storage and then restarts the Cloud PC. Users will be disconnected during this restart.

Encryption is limited to 20,000 Cloud PCs at a time. You can repeat these steps to encrypt more Cloud PCs.

Encryption can take a long time based on the number of Cloud PCs and the size of the disks. The **Cloud PC encryption type** page is updated with a notification when the encryption is complete.

## Switch to Microsoft-managed keys

You can switch your Cloud PCs from customer-managed keys back to Microsoft-managed (platform-managed) keys at any time.

1. Sign in to the [Microsoft Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431) &gt; **Tenant administration** &gt; **Cloud PC encryption type** &gt; **Configure**.
2. Under **Configure encryption type**, select **Microsoft-managed keys** &gt; **Encrypt existing Cloud PCs**.
3. In the confirmation window, select **Encrypt**. A notification states that encrypting started.

Important

Switching encryption types is a deliberate re-encryption operation, not a background transition. After the key change is applied, the Windows 365 backend automatically re-encrypts each Cloud PC's storage and then restarts the Cloud PC. Users will be disconnected during this restart.

Re-encryption is limited to 20,000 Cloud PCs at a time. You can repeat these steps to re-encrypt more Cloud PCs.

Re-encryption can take a long time based on the number of Cloud PCs and the size of the disks. The **Cloud PC encryption type** page is updated with a notification when the re-encryption is complete.
