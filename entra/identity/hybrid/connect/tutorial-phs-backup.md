---
source: https://learn.microsoft.com/entra/identity/hybrid/connect/tutorial-phs-backup
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "7j2/hpmcusn1xfQWq0JHE62dzrI="
last_modified: Sat, 05 Dec 2026 09:54:21 GMT
learn_updated_at: 2026-02-26T18:16:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/hybrid/connect/tutorial-phs-backup
sha256: 25796fecc7e8b7ec7d07c34c6fdd92106c86f8097ed319dabde7a9e7289f09a9
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Tutorial:  Set up password hash sync as backup for AD FS in Microsoft Entra Connect - Microsoft Entra ID

This tutorial walks you through the steps to set up password hash sync as a backup and failover for Azure Directory Federation Services (AD FS) in Microsoft Entra Connect. The tutorial also demonstrates how to set password hash sync as the primary authentication method if AD FS fails or becomes unavailable.

Note

Although these steps usually are taken in an emergency or outage situation, we recommend that you test these steps and verify your procedures before an outage occurs.

## Prerequisites

This tutorial builds on [Tutorial: Use federation for hybrid identity in a single Active Directory forest](tutorial-federation). Completing the tutorial is a prerequisite to completing the steps in this tutorial.

Note

If you don't have access to a Microsoft Entra Connect server or the server doesn't have internet access, you can contact [Microsoft Support](https://support.microsoft.com/contactus/) to assist with the changes to Microsoft Entra ID.

## Enable password hash sync in Microsoft Entra Connect

In [Tutorial: Use federation for hybrid identity in a single Active Directory forest](tutorial-federation), you created a Microsoft Entra Connect environment that's using federation.

Your first step in setting up your backup for federation is to turn on password hash sync and set Microsoft Entra Connect to sync the hashes:

1. Double-click the Microsoft Entra Connect icon that was created on the desktop during installation.
2. Select **Configure**.
3. In **Additional tasks**, select **Customize synchronization options**, and then select **Next**.

    ![Screenshot that shows the Additional tasks pane, with Customize synchronization options selected.](media/tutorial-phs-backup/backup2.png)
4. Enter the username and password for the [Hybrid Identity Administrator account you created](tutorial-federation#create-a-hybrid-identity-administrator-account-in-azure-ad) in the tutorial to set up federation.
5. In **Connect your directories**, select **Next**.
6. In **Domain and OU filtering**, select **Next**.
7. In **Optional features**, select **Password hash synchronization**, and then select **Next**.

    ![Screenshot that shows the Optional features pane, with Password hash synchronization selected.](media/tutorial-phs-backup/backup1.png)
8. In **Ready to configure**, select **Configure**.
9. When configuration is finished, select **Exit**.

That's it! You're done. Password hash sync will now occur, and it can be used as a backup if AD FS becomes unavailable.

## Switch to password hash sync

Important

- Before you switch to password hash sync, create a backup of your AD FS environment. You can create a backup by using the [AD FS Rapid Restore Tool](/en-us/windows-server/identity/ad-fs/operations/ad-fs-rapid-restore-tool#how-to-use-the-tool).
- It takes some time for the password hashes to sync to Microsoft Entra ID. It might be up to three hours before the sync finishes and you can start authenticating by using the password hashes.

Next, switch over to password hash synchronization. Before you start, consider in which conditions you should make the switch. Don't make the switch for temporary reasons, like a network outage, a minor AD FS problem, or a problem that affects a subset of your users.

If you decide to make the switch because fixing the problem will take too long, complete these steps:

1. In Microsoft Entra Connect, select **Configure**.
2. Select **Change user sign-in**, and then select **Next**.
3. Enter the username and password for the [Hybrid Identity Administrator account you created](tutorial-federation#create-a-hybrid-identity-administrator-account-in-azure-ad) in the tutorial to set up federation.
4. In **User sign-in**, select **Password hash synchronization**, and then select the **Do not convert user accounts** checkbox.
5. Leave the default **Enable single sign-on** selected and select **Next**.
6. In **Enable single sign-on**, select **Next**.
7. In **Ready to configure**, select **Configure**.
8. When configuration is finished, select **Exit**.

Users can now use their passwords to sign in to Azure and Azure services.

## Sign in with a user account to test sync

1. In a new web browser window, go to https://myapps.microsoft.com.
2. Sign in with a user account that was created in your new tenant.

    For the username, use the format `user@domain.onmicrosoft.com`. Use the same password the user uses to sign in to on-premises Active Directory.

    ![Screenshot that shows a successful message when testing the sign-in.](media/tutorial-federation/verify1.png)

## Switch back to federation

Now, switch back to federation:

1. In Microsoft Entra Connect, select **Configure**.
2. Select **Change user sign-in**, and then select **Next**.
3. Enter the username and password for your Hybrid Identity Administrator account.
4. In **User sign-in**, select **Federation with AD FS**, and then select **Next**.
5. In **Domain Administrator credentials**, enter the contoso\Administrator username and password, and then select **Next.**
6. In **AD FS farm**, select **Next**.
7. In **Microsoft Entra domain**, select the domain and select **Next**.
8. In **Ready to configure**, select **Configure**.
9. When configuration is finished, select **Next**.

    ![Screenshot that shows the Configuration complete pane.](media/tutorial-phs-backup/backup4.png)
10. In **Verify federation connectivity**, select **Verify**. You might need to configure DNS records (add A and AAAA records) for verification to finish successfully.

    ![Screenshot that shows the Verify federation connectivity dialog and the Verify button.](media/tutorial-phs-backup/backup5.png)
11. Select **Exit**.

## Reset the AD FS and Azure trust

The final task is to reset the trust between AD FS and Azure:

1. In Microsoft Entra Connect, select **Configure**.
2. Select **Manage federation**, and then select **Next**.
3. Select **Reset Microsoft Entra ID trust**, and then select **Next**.

    ![Screenshot that shows the Manage federation pane, with Reset Microsoft Entra ID selected.](media/tutorial-phs-backup/backup6.png)
4. In **Connect to Microsoft Entra ID**, enter the username and password for your Hybrid Identity Administrator account.
5. In **Connect to AD FS**, enter the contoso\Administrator username and password, and then select **Next.**
6. In **Certificates**, select **Next**.
7. Repeat the steps in Sign in with a user account to test sync.

You've successfully set up a hybrid identity environment that you can use to test and to get familiar with what Azure has to offer.
