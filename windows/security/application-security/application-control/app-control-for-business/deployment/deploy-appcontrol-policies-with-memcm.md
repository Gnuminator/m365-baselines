---
source: https://learn.microsoft.com/windows/security/application-security/application-control/app-control-for-business/deployment/deploy-appcontrol-policies-with-memcm
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "fPyF/qMzyo691AJiGEa8q1JUvJk="
last_modified: Sat, 05 Dec 2026 09:01:11 GMT
learn_updated_at: 2024-10-01T13:54:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/security/application-security/application-control/app-control-for-business/deployment/deploy-appcontrol-policies-with-memcm
sha256: 20fd71e2093642ddb92d792ccfd320abf1a08a478ac2a8fddb68a16ef2ebce79
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Deploy App Control for Business policies with Configuration Manager

Note

Some capabilities of App Control for Business are only available on specific Windows versions. Learn more about [App Control feature availability](../feature-availability).

You can use Microsoft Configuration Manager to configure App Control for Business on client machines.

## Use Configuration Manager's built-in policies

Configuration Manager includes native support for App Control, which allows you to configure Windows 10 and Windows 11 client computers with a policy that will only allow:

- Windows components
- Microsoft Store apps
- Apps installed by Configuration Manager (Configuration Manager self-configured as a managed installer)
- (Optional) Reputable apps as defined by the Intelligent Security Graph (ISG)
- (Optional) Apps and executables already installed in admin-definable folder locations that Configuration Manager will allow through a one-time scan during policy creation on managed endpoints.

Configuration Manager doesn't remove policies once deployed. To stop enforcement, you should switch the policy to audit mode, which will produce the same effect. If you want to disable App Control for Business altogether (including audit mode), you can deploy a script to delete the policy file from disk, and either trigger a reboot or wait for the next reboot.

### Create an App Control Policy in Configuration Manager

1. Select **Asset and Compliance** &gt; **Endpoint Protection** &gt; **App Control for Business** &gt; **Create Application Control Policy**

    ![Create an App Control policy in Configuration Manager.](../images/memcm/memcm-create-appcontrol-policy.jpg)
2. Enter the name of the policy &gt; **Next**
3. Enable **Enforce a restart of devices so that this policy can be enforced for all processes**
4. Select the mode that you want the policy to run (Enforcement enabled / Audit Only)
5. Select **Next**

    ![Create an enforced App Control policy in Configuration Manager.](../images/memcm/memcm-create-appcontrol-policy-2.jpg)
6. Select **Add** to begin creating rules for trusted software

    ![Create an App Control path rule in Configuration Manager.](../images/memcm/memcm-create-appcontrol-rule.jpg)
7. Select **File** or **Folder** to create a path rule &gt; **Browse**

    ![Select a file or folder to create a path rule.](../images/memcm/memcm-create-appcontrol-rule-2.jpg)
8. Select the executable or folder for your path rule &gt; **OK**

    ![Select the executable file or folder.](../images/memcm/memcm-create-appcontrol-rule-3.jpg)
9. Select **OK** to add the rule to the table of trusted files or folder
10. Select **Next** to navigate to the summary page &gt; **Close**

    ![Confirm the App Control path rule in Configuration Manager.](../images/memcm/memcm-confirm-appcontrol-rule.jpg)

### Deploy the App Control policy in Configuration Manager

1. Right-click the newly created policy &gt; **Deploy Application Control Policy**

    ![Deploy App Control via Configuration Manager.](../images/memcm/memcm-deploy-appcontrol.jpg)
2. Select **Browse**

    ![Select Browse.](../images/memcm/memcm-deploy-appcontrol-2.jpg)
3. Select the Device Collection you created earlier &gt; **OK**

    ![Select the device collection.](../images/memcm/memcm-deploy-appcontrol-3.jpg)
4. Change the schedule &gt; **OK**

    ![Change the App Control deployment schedule.](../images/memcm/memcm-deploy-appcontrol-4.jpg)

For more information on using Configuration Manager's native App Control policies, see [App Control for Business management with Configuration Manager](/en-us/mem/configmgr/protect/deploy-use/use-device-guard-with-configuration-manager).

Download the entire [App Control in Configuration Manager lab paper](https://download.microsoft.com/download/c/f/d/cfd6227c-8ec4-442d-8c50-825550d412f6/WDAC-Deploy-WDAC-using-MEMCM.pdf).

## Deploy custom App Control policies using Packages/Programs or Task Sequences

Using Configuration Manager's built-in policies can be a helpful starting point, but customers may find the circle-of-trust options available in Configuration Manager too limiting. To define your own circle-of-trust, you can use Configuration Manager to deploy custom App Control policies using [script-based deployment](deploy-appcontrol-policies-with-script) via Software Distribution Packages and Programs or Operating System Deployment Task Sequences.
