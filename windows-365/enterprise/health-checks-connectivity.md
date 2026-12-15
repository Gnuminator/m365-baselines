---
source: https://learn.microsoft.com/windows-365/enterprise/health-checks-connectivity
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "ZB7v0PXV6Knykm7KK+6xpz6h4/g="
last_modified: Sat, 12 Dec 2026 14:06:28 GMT
learn_updated_at: 2026-12-12T12:41:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-365/enterprise/health-checks-connectivity
sha256: 13a9f7275cbd5c9d8104a714cf435e89f2c9ba43b283d21abc2c0ed37f529d7c
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Connectivity health checks in Windows 365

Connectivity health checks are run on individual Cloud PCs and give information on the state of the Cloud PC's connection. These checks run constantly by the Windows 365 service in the backend. When any of these checks fail, the end user won’t be able to connect to their Cloud PC.

You can review any failed connectivity checks and use the **Troubleshoot this connection** button to troubleshoot.

## View Cloud PC connectivity status

1. Sign in to the [Microsoft Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431) &gt; **Devices** &gt; **All Cloud PCs**.
2. Select a Cloud PC in the list &gt; **Overview** &gt; **Performance**.

If the Cloud PC is connected, the status shows as **Available**.

If there's a problem with the Cloud PC's connection due to malfunctioning components, the status shows as **Unavailable**.

Note

Windows 365 Flex (Shared mode) introduces additional connectivity and availability states for enhanced admin visibility into Cloud PC status.

- When a user signs in, the Cloud PC transitions to an **In use** state.
- Upon user sign-out, the device enters an **Unavailable (Servicing)** state, representing the automatic reset window.

These states help admins track the transition between active use and reset, and to understand when a Cloud PC is temporarily unavailable before returning to the available pool.

## Troubleshoot this connection

You only have the option to select **Troubleshoot this connection** if the Cloud PC connectivity status is **Unavailable**. The **Troubleshoot** action will:

- Check that the device is ready to connect.
- Check that the appropriate services are working properly.
- Try to resolve any issues that are detected.

During an inspection, end users can't connect to the device. An inspection might take several minutes, and the device might restart.

End users can also use **Inspect connection** for the same functionality. To learn how end users can perform this action, see [device actions in Windows App](/en-us/windows-app/device-actions).

## Connectivity errors

When a connectivity check fails, one of the following messages is shown. To see more details, review the status pane.

- **DomainJoin**: This Cloud PC isn't joined to a domain.
- **DomainReachable**: This Cloud PC can't connect to the domain. Review your Azure Virtual Network checks.
- **DomainTrust**: The domain doesn't trust this Cloud PC. Make sure the local device password matches the device password in the domain.
- **SxSStackListener**: The side-by-side stack installed on the Cloud PC is malfunctioning or blocked.
- **Unknown**: This Cloud PC might not be running or the network isn't connected to the public Internet.
- **UrlsAccesibleCheck**: This Cloud PC is blocking traffic to [these URLs](requirements).

If any of these issues persist, contact Microsoft support.

Connectivity errors can occur even when all connectivity health checks successfully passed.

## User connectivity history report

The user connectivity history report shows when a user started a connection and when the connection finished. There are different ways a connection can start/finish and these connections are logged as activities in the report.

### View Connectivity history report

1. Sign in to the [Microsoft Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431) &gt; **Devices** &gt; **All Cloud PCs**.
2. Select a Cloud PC in the list &gt; **Overview** &gt; **Performance** &gt; **View report** under **Connectivity status**.

### Activities

The report shows of the following activities:

| Activity | Description |
| --- | --- |
| Connection started | The user successfully connected to their Cloud PC. |
| Connection finished | The user signs out of their Cloud PC or finishes their work session. If the connection fails because of an unexpected network connectivity error, it's listed as a **Connection finished** with a **Failure** status. |
| Connectivity check | If the connection fails because of a failed connectivity check, the failed check is listed. |

Select any activity to get more information about the event.

The connectivity history report provides visibility to other activities within a one hour period of a connectivity error or failed check. As an example, if a user attempts to connect to their Cloud PC, and isn't able to, the health checks and successful sign-in activity within 1 hour prior/after of the error shows as well. This information allows an admin to evaluate an error, possible cause, and if/when the system became healthy again.

## Investigate with Windows 365 Admin Assistant (preview)

You can use [Windows 365 Admin Assistant](https://go.microsoft.com/fwlink/?LinkId=2382618) in the Microsoft Intune admin center to help interpret available connectivity health signals and connection history. Specify the affected Cloud PC, the reported symptoms, and the time when the issue occurred. The Assistant can help identify patterns, explain possible causes, and recommend further checks.

For example, you can ask:

- Investigate the failed connectivity checks and connection events around the reported failure for [Cloud PC ID].
- [user UPN] can't connect, but the Cloud PC's connectivity checks passed. What should I investigate next?

Windows 365 Admin Assistant provides guidance but doesn't run the **Troubleshoot this connection** action or perform repairs. That action checks whether the Cloud PC is ready to connect and attempts to resolve detected issues. It can interrupt access and might restart the device. Follow the instructions in **Troubleshoot this connection** when using that action.
