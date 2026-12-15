---
source: https://learn.microsoft.com/windows/security/application-security/application-control/app-control-for-business/appidtagging/debugging-operational-guide-appid-tagging-policies
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "Ig8PvQCmqNsPzKtGLXxop+s8xD8="
last_modified: Sat, 05 Dec 2026 09:00:55 GMT
learn_updated_at: 2024-10-01T13:54:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/security/application-security/application-control/app-control-for-business/appidtagging/debugging-operational-guide-appid-tagging-policies
sha256: ca28f6a1262e691e69cc79c31c543a289ae8a567331ba2b5d78fe8a8d9004ab5
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Testing and Debugging AppId Tagging Policies

Note

Some capabilities of App Control for Business are only available on specific Windows versions. Learn more about [App Control feature availability](../feature-availability).

After deployment of the App Control AppId Tagging policy, App Control will log a 3099 policy deployed event in the [Event Viewer logs](../operations/event-id-explanations). You first should ensure that the policy has been successfully deployed onto the system by verifying the presence of the 3099 event.

## Verifying Tags on Running Processes

After verifying the policy has been deployed, the next step is to verify that the application processes you expect to pass the AppId Tagging policy have your tag set. Note that processes running at the time of policy deployment will need to be restarted since App Control for Business can only tag processes created after the policy has been deployed.

1. Download and Install the Windows Debugger

    [Microsoft's WinDbg Preview application](https://www.microsoft.com/store/productId/9PGJGD53TN86) can be downloaded from the Store and used to verify tags on running processes.
2. Get the Process ID (PID) of the process under validation

    Using Task Manager, or an equivalent process monitoring tool, locate the PID of the process you wish to inspect. In the example below, we've located the PID for the running process for Microsoft Edge to be 2260. The PID will be used in the next step.

    ![Using Task Manager to locate the process ID - PID.](../images/appid-pid-task-mgr.png)
3. Use WinDbg to inspect the process

    After opening WinDbg. select File followed by `Attach to Process`, and select the process with the PID identified in the step prior. Finally, select `Attach` to connect to the process.

    ![Attach to the process using WinDbg.](../images/appid-pid-windbg.png)

    Lastly, in the textbox, type `!token` and then press the Enter key to dump the security attributes on the process, including the *POLICYAPPID://* followed by the key you set in the policy, and its corresponding value in the Value[0] field.

    ![Dump the security attributes on the process using WinDbg.](../images/appid-pid-windbg-token.png)
