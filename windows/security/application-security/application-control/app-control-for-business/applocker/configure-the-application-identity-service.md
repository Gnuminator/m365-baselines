---
source: https://learn.microsoft.com/windows/security/application-security/application-control/app-control-for-business/applocker/configure-the-application-identity-service
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "S85yI1O+Lk3spOggTadwYzdbnso="
last_modified: Fri, 04 Dec 2026 03:28:00 GMT
learn_updated_at: 2025-02-24T23:46:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/security/application-security/application-control/app-control-for-business/applocker/configure-the-application-identity-service
sha256: 0f4e9b52df646eeb404a8ea5d2efd69d27a4f298e87c65ec8807355871423745
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure the Application Identity service

This article for IT professionals shows how to configure the Application Identity service to start automatically or manually.

The Application Identity service determines and verifies the identity of an app. Stopping this service prevents AppLocker policies from being enforced.

Important

When using Group Policy, you must configure the Application Identity service to start automatically in at least one Group Policy Object (GPO) that applies AppLocker rules. This is because AppLocker uses this service to verify the attributes of a file.

## To start the Application Identity service automatically using Group Policy

1. On the **Start** screen, type **gpmc.msc** to open the Group Policy Management Console (GPMC).
2. Locate the GPO to edit, right-click the GPO, and then select **Edit**.
3. In the console tree under **Computer Configuration\Windows Settings\Security Settings**, select **System Services**.
4. In the details pane, double-click **Application Identity**.
5. In **Application Identity Properties**, configure the service to start automatically.

Membership in the local **Administrators** group, or equivalent, is the minimum access required to complete this procedure.

## To start the Application Identity service manually

1. Right-click the taskbar, and select **Task Manager**.
2. Select the **Services** tab, right-click **AppIDSvc**, and then select **Start Service**.
3. Verify that the status for the Application Identity service is **Running**.

Starting with Windows 10, the Application Identity service is now a protected process. As a result, you can no longer manually set the service **Startup type** to **Automatic** by using the Services snap-in. Try either of these methods instead:

- Open an elevated command prompt or PowerShell session and type:

    ```powershell
    sc.exe config appidsvc start=auto
    ```
- Create a security template that configures appidsvc to be automatic start, and apply it using secedit.exe or LGPO.exe.

Note

The Startup type of the Application Identity service cannot be set to Manual using sc.exe. Therefore, we recommend to perform a system backup before changing it.
