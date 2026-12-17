---
source: https://learn.microsoft.com/azure/defender-for-cloud/monitoring-components
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "iCrh7jAbsbvtJ8flxTRw61HdmPo="
last_modified: Mon, 14 Dec 2026 23:47:58 GMT
learn_updated_at: 2026-12-14T23:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/azure/defender-for-cloud/monitoring-components
sha256: 0220dda3779bfac89b54e804dd847ad452c175e199c8a55932e5f5790a766329
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Overview of the extensions that collect data from your workloads - Microsoft Defender for Cloud

Important

All Microsoft Defender for Cloud features will be officially retired in the Azure in China region on October 1, 2026. Due to this upcoming retirement, Azure in China customers are no longer able to onboard new subscriptions to the service. A new subscription is any subscription that was not already onboarded to the Microsoft Defender for Cloud service prior to August 18, 2025, the date of the retirement announcement. For more information on the retirement, see [Microsoft Defender for Cloud Deprecation in Microsoft Azure Operated by 21Vianet Announcement](https://aka.ms/mdcretirementinchina).

Customers should work with their account representatives for Microsoft Azure operated by 21Vianet to assess the impact of this retirement on their own operations.

Defender for Cloud collects data from your Azure virtual machines (VMs), Virtual Machine Scale Sets, IaaS containers, and non-Azure (including on-premises) machines to monitor for security vulnerabilities and threats. Some Defender plans require monitoring components to collect data from your workloads.

Data collection is required to provide visibility into missing updates, misconfigured OS security settings, endpoint protection status, and health and threat protection. Data collection is only needed for compute resources such as VMs, Virtual Machine Scale Sets, IaaS containers, and non-Azure computers.

You can benefit from Microsoft Defender for Cloud even if you don’t provision agents. However, you have limited security and the capabilities listed aren't supported.

Data is collected using:

- [Azure Monitor Agent (AMA)](auto-deploy-azure-monitoring-agent)
- [Microsoft Defender for Endpoint](integration-defender-for-endpoint) (MDE)
- **Security components**, such as the [Azure Policy for Kubernetes](/en-us/azure/governance/policy/concepts/policy-for-kubernetes)

## Why use Defender for Cloud to deploy monitoring components?

Visibility into the security of your workloads depends on the data that the monitoring components collect. The components ensure security coverage for all supported resources.

To save you the process of manually installing extensions, Defender can install required extensions on existing and new machines where automatic provisioning is supported. Defender assigns the appropriate **Deploy if not exists** policy to eligible workloads in the subscription. This policy type ensures the extension is provisioned on existing and future eligible resources of that type.

Tip

Learn more about Azure Policy effects, including **Deploy if not exists**, in [Understand Azure Policy effects](/en-us/azure/governance/policy/concepts/effects).

## What plans use monitoring components?

These plans use monitoring components to collect data:

- Defender for Servers
    - [Azure Arc agent](/en-us/azure/azure-arc/servers/manage-vm-extensions) (For multicloud and on-premises servers)
    - [Microsoft Defender for Endpoint](integration-defender-for-endpoint)
    - Vulnerability assessment
- [Defender for SQL servers on machines](defender-for-sql-on-machines-vulnerability-assessment)
    - [Azure Arc agent](/en-us/azure/azure-arc/servers/manage-vm-extensions) (For multicloud and on-premises servers)
    - Azure Monitor Agent
    - Automatic SQL server discovery and registration
- Defender for Containers
    - [Azure Arc agent](/en-us/azure/azure-arc/servers/manage-vm-extensions) (For multicloud and on-premises servers)
    - [Defender sensor, Azure Policy for Kubernetes, Kubernetes audit log data](defender-for-containers-introduction)

## Availability of extensions

The [Azure Preview Supplemental Terms](https://azure.microsoft.com/support/legal/preview-supplemental-terms/) include additional legal terms that apply to Azure features that are in beta, preview, or otherwise not yet released into general availability.

### Azure Monitor Agent (AMA)

| Aspect | Details |
| --- | --- |
| Release state: | Generally available (GA) |
| Relevant Defender plan: | [Defender for SQL Servers on Machines](defender-for-sql-introduction) |
| Required roles and permissions (subscription-level): | [Owner](/en-us/azure/role-based-access-control/built-in-roles#owner) |
| Supported destinations: | ![](media/icons/yes-icon.png) Azure virtual machines![](media/icons/yes-icon.png) Azure Arc-enabled machines |
| Policy-based: | ![](media/icons/yes-icon.png) Yes |
| Clouds: | ![](media/icons/yes-icon.png) Commercial clouds![](media/icons/no-icon.png) Azure Government, Microsoft Azure operated by 21Vianet |

Learn more about [using the Azure Monitor Agent with Defender for Cloud](auto-deploy-azure-monitoring-agent).

### Microsoft Defender for Endpoint

Important

Following the November 2026 billing policy update, Defender for Servers no longer automatically onboards Windows workstation operating systems, including AVD workstation scenarios. Use the appropriate Defender for Endpoint onboarding method and workstation licensing. Existing onboarded machines remain onboarded; verify that they have the appropriate license. The change applies to Plan 1 and Plan 2. See [supported server operating systems](support-matrix-defender-for-servers#operating-system-eligibility-for-mde-provisioning), [workstation guidance](tutorial-enable-servers-plan#workstation-operating-systems), and the [billing policy update](release-notes#defender-for-servers-changes-to-automatic-provisioning-following-the-new-billing-policy).

Defender for Servers Plan 1 and Plan 2 include MDE Plan 2 capabilities for [servers running supported operating systems](support-matrix-defender-for-servers#operating-system-eligibility-for-mde-provisioning). The table describes Defender provisioning and data access.

| Aspect | Linux | Windows |
| --- | --- | --- |
| Release state: | Generally available (GA) | Generally available (GA) |
| Relevant Defender plan: | [Microsoft Defender for Servers](defender-for-servers-introduction) | [Microsoft Defender for Servers](defender-for-servers-introduction) |
| Required roles and permissions (subscription-level): | - To configure Defender for Endpoint provisioning: [Security Admin](/en-us/azure/role-based-access-control/built-in-roles#security-admin) or [Owner](/en-us/azure/role-based-access-control/built-in-roles#owner) - To view Defender for Endpoint alerts in Defender: [Security reader](/en-us/azure/role-based-access-control/built-in-roles), [Reader](/en-us/azure/role-based-access-control/built-in-roles), **Resource Group Contributor**, **Resource Group Owner**, [Security Admin](/en-us/azure/role-based-access-control/built-in-roles#security-admin), **Subscription owner**, or **Subscription Contributor** | - To configure Defender for Endpoint provisioning: [Security Admin](/en-us/azure/role-based-access-control/built-in-roles#security-admin) or [Owner](/en-us/azure/role-based-access-control/built-in-roles#owner) - To view Defender for Endpoint alerts in Defender: [Security reader](/en-us/azure/role-based-access-control/built-in-roles), [Reader](/en-us/azure/role-based-access-control/built-in-roles), **Resource Group Contributor**, **Resource Group Owner**, [Security Admin](/en-us/azure/role-based-access-control/built-in-roles#security-admin), **Subscription owner**, or **Subscription Contributor** |
| Supported destinations: | ![](media/icons/yes-icon.png) Azure Arc-enabled machines![](media/icons/yes-icon.png) Azure virtual machines | ![](media/icons/yes-icon.png) Azure Arc-enabled servers![](media/icons/yes-icon.png) Azure VMs running supported Windows Server operating systems |
| Defender for Servers automatic provisioning: | Supported Linux server operating systems are listed in the [support matrix](support-matrix-defender-for-servers#operating-system-eligibility-for-mde-provisioning). | [Supported Windows Server operating systems](support-matrix-defender-for-servers#operating-system-eligibility-for-mde-provisioning). For Windows workstations, including AVD, use the [workstation onboarding guidance](tutorial-enable-servers-plan#workstation-operating-systems). |
| Policy-based: | ![](media/icons/no-icon.png) No | ![](media/icons/no-icon.png) No |
| Clouds: | ![](media/icons/yes-icon.png) Commercial clouds![](media/icons/no-icon.png) Azure Government, Microsoft Azure operated by 21Vianet | ![](media/icons/yes-icon.png) Commercial clouds![](media/icons/yes-icon.png) Azure Government, Microsoft Azure operated by 21Vianet |

Learn more about [Microsoft Defender for Endpoint](/en-us/microsoft-365/security/defender-endpoint/microsoft-defender-endpoint).

### Vulnerability assessment

| Aspect | Details |
| --- | --- |
| Release state: | Generally available (GA) |
| Relevant Defender plan: | [Microsoft Defender for Servers](defender-for-servers-introduction) |
| Required roles and permissions (subscription-level): | [Owner](/en-us/azure/role-based-access-control/built-in-roles#owner) |
| Supported destinations: | ![](media/icons/yes-icon.png) Azure virtual machines![](media/icons/yes-icon.png) Azure Arc-enabled machines |
| Policy-based: | ![](media/icons/yes-icon.png) Yes |
| Clouds: | ![](media/icons/yes-icon.png) Commercial clouds![](media/icons/no-icon.png) Azure Government, Microsoft Azure operated by 21Vianet |

### Guest Configuration

| Aspect | Details |
| --- | --- |
| Release state: | Preview |
| Relevant Defender plan: | No plan required |
| Required roles and permissions (subscription-level): | [Owner](/en-us/azure/role-based-access-control/built-in-roles#owner) |
| Supported destinations: | ![](media/icons/yes-icon.png) Azure virtual machines |
| Clouds: | ![](media/icons/yes-icon.png) Commercial clouds![](media/icons/no-icon.png) Azure Government, Microsoft Azure operated by 21Vianet |

Learn more about Azure's [Guest Configuration extension](/en-us/azure/governance/machine-configuration/overview).

### Defender for Containers extensions

This table shows the availability details for the components required by the protections offered by [Microsoft Defender for Containers](defender-for-containers-introduction).

By default, the required extensions are enabled when you enable Defender for Containers from the Azure portal.

| Aspect | Azure Kubernetes Service clusters | Azure Arc-enabled Kubernetes clusters |
| --- | --- | --- |
| Release state: | • Defender sensor: GA • Azure Policy for Kubernetes: Generally available (GA) | • Defender sensor: Preview • Azure Policy for Kubernetes: Preview |
| Relevant Defender plan: | [Microsoft Defender for Containers](defender-for-containers-introduction) | [Microsoft Defender for Containers](defender-for-containers-introduction) |
| Required roles and permissions (subscription-level): | [Owner](/en-us/azure/role-based-access-control/built-in-roles#owner) or [User Access Administrator](/en-us/azure/role-based-access-control/built-in-roles#user-access-administrator) | [Owner](/en-us/azure/role-based-access-control/built-in-roles#owner) or [User Access Administrator](/en-us/azure/role-based-access-control/built-in-roles#user-access-administrator) |
| Supported destinations: | The AKS Defender sensor only supports [AKS clusters that have RBAC enabled](/en-us/azure/aks/concepts-identity#kubernetes-rbac). | [See Kubernetes distributions supported for Arc-enabled Kubernetes](support-matrix-defender-for-containers) |
| Policy-based: | ![](media/icons/yes-icon.png) Yes | ![](media/icons/yes-icon.png) Yes |
| Clouds: | **Defender sensor**:![](media/icons/yes-icon.png) Commercial clouds![](media/icons/no-icon.png) Azure Government, Microsoft Azure operated by 21Vianet **Azure Policy for Kubernetes**:![](media/icons/yes-icon.png) Commercial clouds![](media/icons/yes-icon.png) Azure Government, Microsoft Azure operated by 21Vianet | **Defender sensor**:![](media/icons/yes-icon.png) Commercial clouds![](media/icons/no-icon.png) Azure Government, Microsoft Azure operated by 21Vianet **Azure Policy for Kubernetes**:![](media/icons/yes-icon.png) Commercial clouds![](media/icons/no-icon.png) Azure Government, Microsoft Azure operated by 21Vianet |

Learn more about the [roles used to provision Defender for Containers extensions](permissions#roles-used-to-automatically-configure-agents-and-extensions).

## Troubleshooting

- To identify manual onboarding issues, see [How to troubleshoot Operations Management Suite onboarding issues](https://techcommunity.microsoft.com/t5/system-center-blog/operations-management-suite-onboarding-troubleshooting-steps/ba-p/349464).
