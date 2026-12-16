---
source: https://learn.microsoft.com/exchange/management/procedures-related-to-deployment
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "WjaSswvXteg+y7ky7D66nLzNPa8="
last_modified: Thu, 10 Dec 2026 01:10:43 GMT
learn_updated_at: 2026-12-09T21:29:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/exchange/management/procedures-related-to-deployment
sha256: 81398ad95acc031b24a1b7c8bc79f4840897b3a0e13543950a9c4efb7533a3ce
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Procedures related to deployment

***Applies to:** Exchange Server 2013*

This section contains the procedures that you can use as a reference when the Exchange Server 2013 Management Pack. For procedures related to post-deployment operation, see [Procedures related to post-deployment operation](procedures-related-to-post-deployment-operation).

## Verify agent deployment status

Before you import the Exchange Server 2013 Management Pack, verify that the SCOM agents on your Exchange servers are operational, and the operating system health is being reported correctly in SCOM.

Your user account needs to be a member of the Operations Manager Administrators role to perform this procedure.

1. Sign in your SCOM server and open the SCOM console.
2. Select **Monitoring** and then select on **Windows Computers**.
3. Make sure that all of your Exchange servers show **Healthy**.

    ![Healthy agents in SCOM console.](../exchangeserver2013/management/images/dn195909.7d1ff0bb-419e-40dc-babf-5fa2fb7229a8%28exchg.150%29.png)

## Verify agent proxy configuration

Before you import the Exchange Server 2013 Management Pack, verify that the agent proxy is enabled for discovery in SCOM. Otherwise, the agents on your Exchange servers won't report Exchange health status. You need to verify this configuration for all of your Exchange Servers.

Your user account needs to be a member of the Operations Manager Administrators role to perform this procedure.

1. Sign in your SCOM server and open the SCOM console.
2. In the Operations console, select **Administration**.
3. Select **Agent Managed**. , right-click your Exchange server, and then select **Properties**.
4. On the **Security** tab, verify that the **Allow this agent to act as a proxy and discover managed objects on other computers** check box is selected.
5. Select **OK**.

## Verify agent security configuration

Due to the security model under which Exchange 2013 has been tested, running the SCOM agent on your Exchange servers under any account other than **LocalSystem** isn't supported. If you run the agent under any account other than LocalSystem, the synthetic transactions fail to run. You may also experience other issues.

Your user account needs to be a member of the Server Management role group to perform this procedure.

1. Sign in your Exchange server.
2. Select **Start** &gt; **Administrative Tools** &gt; **Services**.
3. Scroll down the list of services to find the **System Center Management** service.
4. Verify that the **Log On As** column shows **Local System**.
5. If the **Log on As** column shows anything else, change the service log on to Local System.

    1. Right select on **System Center Management** service and select **Properties**.
    2. Select the **Log On** tab.
    3. Select **Local System account** option.
    4. Select **OK**.
