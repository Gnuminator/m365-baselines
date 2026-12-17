---
source: https://learn.microsoft.com/azure/security/fundamentals/customer-lockbox-overview
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "USKVr3O7gL08Esl2lgWZUnsTM0g="
last_modified: Thu, 17 Dec 2026 00:56:50 GMT
learn_updated_at: 2026-12-16T23:17:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/azure/security/fundamentals/customer-lockbox-overview
sha256: 9638fc15923b0811d6c7fe641a5730c545d0ef7ee684aa3ac888058ace2837be
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Customer Lockbox for Microsoft Azure

Note

To use this feature, your organization must have an [Azure support plan](https://azure.microsoft.com/support/plans) with a minimum level of **Developer**.

Most operations and support that Microsoft personnel and subprocessors perform don't require access to customer data. In those rare circumstances where Microsoft requires such access, Customer Lockbox for Microsoft Azure provides an interface for your organization to review and approve or reject customer data access requests. Microsoft uses Customer Lockbox when a Microsoft engineer needs to access customer data, whether in response to a customer-initiated support ticket or a problem identified by Microsoft.

This article covers how to enable Customer Lockbox for Microsoft Azure and how requests are initiated, tracked, and stored for later reviews and audits.

## Supported services

The following services are currently supported for Customer Lockbox for Microsoft Azure:

- Azure API Management
- Azure App Service
- Azure AI Search
- Foundry Tools
- Azure Chaos Studio
- Azure Communications Gateway
- Azure Container Registry
- Azure Data Box
- Azure Data Explorer
- Azure Data Factory
- Azure Data Manager for Energy
- Azure Database for MySQL
- Azure Database for MySQL Flexible Server
- Azure Database for PostgreSQL
- Azure Edge Zone Platform Storage
- Azure Energy
- Azure Functions
- Azure HDInsight
- Azure Health Bot
- Azure Intelligent Recommendations
- Azure Information Protection
- Azure Kubernetes Service
- Azure Load Testing (CloudNative Testing)
- Azure Logic Apps
- Azure Monitor (Log Analytics)
- Azure Red Hat OpenShift
- Azure Spring Apps
- Azure SQL Database
- Azure SQL Managed Instance
- Azure Storage
- Azure Subscription Transfers
- Azure Synapse Analytics
- Commerce AI (Intelligent Recommendations)
- DevCenter or DevBox
- ElasticSan
- Kusto (Dashboards)
- Microsoft Azure Attestation
- Microsoft Entra Diagnostics Data
- OpenAI
- Spring Cloud
- Unified Vision Service
- Virtual Machines in Azure
- Microsoft Fabric

## Enable Customer Lockbox for Microsoft Azure

Enable Customer Lockbox for Microsoft Azure from the [Administration module](https://aka.ms/customerlockbox/administration).

Note

To enable Customer Lockbox for Microsoft Azure, you need the [Global Administrator role assigned](/en-us/entra/identity/role-based-access-control/manage-roles-portal).

## Workflow

The following steps outline a typical workflow for a Customer Lockbox for Microsoft Azure request.

1. Someone at an organization has a problem with their Azure workload.
2. After this person troubleshoots the problem but can't fix it, they open a support ticket from the [Azure portal](https://portal.azure.com/signin/index/?feature.settingsportalinstance=mpac). The ticket is assigned to an Azure Customer Support Engineer.
3. An Azure Support Engineer reviews the service request and determines the next steps to resolve the problem.
4. If the support engineer can't troubleshoot the problem by using standard tools and service-generated data, the next step is to request elevated permissions by using a just-in-time (JIT) access service. This request can be from the original support engineer or from a different engineer because the problem is escalated to the Azure DevOps team.
5. After the Azure engineer submits an access request, the just-in-time service evaluates the request, taking into account factors such as:

    - The scope of the resource.
    - Whether the requester is an isolated identity or uses multifactor authentication.
    - Permission levels. Based on the JIT rule, this request might also include an approval from internal Microsoft approvers. For example, the approver might be the customer support lead or the DevOps manager.
6. When the request requires direct access to customer data, a Customer Lockbox request is initiated.

    The request is now in a **Customer Notified** state, waiting for the customer's approval before granting access.
7. One or more approvers at the customer organization for a given Customer Lockbox request are determined as follows:

    - For subscription-scoped requests (requests to access specific resources contained within a subscription), users with the Owner role or the Azure Customer Lockbox Approver for Subscription role on the associated subscription.
    - For tenant-scoped requests (requests to access the Microsoft Entra tenant), users with the Global Administrator role on the tenant.

    Note

    Role assignments must be in place before Customer Lockbox for Microsoft Azure starts to process a request. Customer Lockbox for Microsoft Azure doesn't recognize role assignments made after it starts to process a given request. Because of this requirement, to use PIM-eligible assignments for the Owner role, users must activate the role before the Customer Lockbox request is initiated. For more information about activating PIM-eligible roles, see [Activate Microsoft Entra roles in PIM](/en-us/entra/id-governance/privileged-identity-management/pim-how-to-activate-role) or [Activate Azure resource roles in PIM](/en-us/entra/id-governance/privileged-identity-management/pim-resource-roles-activate-your-roles#activate-a-role).

    **Role assignments scoped to management groups aren't supported in Customer Lockbox for Microsoft Azure at this time.**
8. At the customer organization, designated lockbox approvers ([Owner](../../role-based-access-control/rbac-and-directory-admin-roles#azure-roles), [Microsoft Entra Global Administrator](../../role-based-access-control/rbac-and-directory-admin-roles#microsoft-entra-roles), or Azure Customer Lockbox Approver for Subscription) receive an email from Microsoft to notify them about the pending access request. You can also use the [Azure Lockbox alternate email notifications](customer-lockbox-alternative-email) feature to configure an alternate email address to receive lockbox notifications in scenarios where the Azure account isn't email-enabled or if a service principal is defined as the lockbox approver.

    Example email: [![Screenshot of a Customer Lockbox email notification for a pending Microsoft support access request.](media/customer-lockbox-overview/customer-lockbox-email-notification.png)](media/customer-lockbox-overview/customer-lockbox-email-notification.png#lightbox)
9. The email notification provides a link to the **Customer Lockbox** blade in the Administration module. The designated approver signs in to the Azure portal to view any pending requests that their organization has for Customer Lockbox for Microsoft Azure: [![Screenshot of the Azure portal Customer Lockbox page showing the pending requests list.](media/customer-lockbox-overview/customer-lockbox-landing-page.png)](media/customer-lockbox-overview/customer-lockbox-landing-page.png#lightbox) The request remains in the customer queue for four days. After this time, the access request automatically expires and no access is granted to Microsoft engineers.
10. To get the details of the pending request, the designated approver can select the Customer Lockbox request from **Pending Requests**: [![Screenshot of the Azure portal Customer Lockbox page showing a pending request row selected.](media/customer-lockbox-overview/customer-lockbox-pending-requests.png)](media/customer-lockbox-overview/customer-lockbox-pending-requests.png#lightbox)
11. The designated approver can select the **Service request ID** to view the support ticket request created by the original user. This information provides context for why Microsoft Support is engaged, and the history of the reported problem. For example: [![Screenshot of the Azure portal support ticket page for a pending Customer Lockbox request.](media/customer-lockbox-overview/customer-lockbox-support-ticket.png)](media/customer-lockbox-overview/customer-lockbox-support-ticket.png#lightbox)
12. The designated approver reviews the request and selects **Approve** or **Deny**: [![Screenshot of the Azure portal Customer Lockbox request page with the Approve and Deny actions.](media/customer-lockbox-overview/customer-lockbox-approval.png)](media/customer-lockbox-overview/customer-lockbox-approval.png#lightbox) As a result of the selection:

    - **Approve**: The Microsoft engineer receives access for the duration specified in the request details, which appears in the email notification and in the Azure portal.
    - **Deny**: Customer Lockbox rejects the elevated access request by the Microsoft engineer and takes no further action.

    For auditing purposes, the actions taken in this workflow are logged in Customer Lockbox request logs.

## Auditing logs

The auditing logs for Customer Lockbox for Azure are written to the activity logs for subscription-scoped requests and to the [Microsoft Entra audit log](/en-us/entra/identity/monitoring-health/concept-audit-logs) for tenant-scoped requests.

### Subscription-scoped requests - activity logs

In the Azure portal, Customer Lockbox for Microsoft Azure blade, select **Activity Logs** to view auditing information related to Customer Lockbox requests. You can also view the **Activity Logs** in the subscription details blade for the subscription in question. In both cases, you can filter for specific operations, such as:

- **Deny Lockbox Request**
- **Create Lockbox Request**
- **Approve Lockbox Request**
- **Lockbox Request Expiry**

As an example:

[![Screenshot of the Azure portal activity log entries generated by Customer Lockbox requests.](media/customer-lockbox-overview/customer-lockbox-activitylogs.png)](media/customer-lockbox-overview/customer-lockbox-activitylogs.png#lightbox)

### Tenant-scoped requests - audit log

For tenant-scoped Customer Lockbox requests, the Access Reviews service writes log entries to the [Microsoft Entra audit log](/en-us/entra/identity/monitoring-health/concept-audit-logs). These log entries include activities such as:

- **Create request**
- **Request approved**
- **Request denied**

You can filter for `Service = Access Reviews` and `Activity = one of the above activities`.

As an example:

[![Screenshot of the Microsoft Entra audit log entries generated by Customer Lockbox requests.](media/customer-lockbox-overview/customer-lockbox-entra-audit-logs.png)](media/customer-lockbox-overview/customer-lockbox-entra-audit-logs.png#lightbox)

Note

Existing technical limitations removed the **History** tab in the Azure Lockbox portal. To see Customer Lockbox request history, use the activity log for subscription-scoped requests and the [Microsoft Entra audit log](/en-us/entra/identity/monitoring-health/concept-audit-logs) for tenant-scoped requests.

## Customer Lockbox for Microsoft Azure integration with the Microsoft cloud security benchmark

Microsoft introduced a new baseline control ([PA-8: Determine access process for cloud provider support](/en-us/security/benchmark/azure/mcsb-v2-privileged-access#pa-8-determine-access-process-for-cloud-provider-support)) in the Microsoft cloud security benchmark that covers Customer Lockbox applicability. Use the benchmark to review Customer Lockbox applicability for a service.

## Exclusions

Customer Lockbox doesn't trigger requests in the following scenarios:

- Emergency scenarios that fall outside of standard operating procedures and require urgent action from Microsoft to restore access to online services or to prevent corruption or loss of customer data, or to investigate a security or abuse incident. For example, a major service outage or a security incident demands immediate attention to recover or restore services under unexpected or unpredictable circumstances. These "break glass" events are rare and, in most cases, don't require access to customer data for resolution. The controls and processes governing Microsoft's access to customer data in core online services align with NIST 800-53 and are validated through SOC 2 audits. For more information, see the [Azure security baseline for Customer Lockbox for Microsoft Azure](/en-us/security/benchmark/azure/baselines/customer-lockbox-for-microsoft-azure-security-baseline).
- A Microsoft engineer accesses the Azure platform as part of troubleshooting and is inadvertently exposed to customer data. For example, the Azure Network Team performs troubleshooting that results in a packet capture on a network device. Such scenarios rarely result in access to meaningful quantities of customer data. Further protect your data by using customer-managed keys, which are available for some Azure services. For more information, see [Key management in Azure](key-management).

External legal demands for data also don't trigger Customer Lockbox requests. For details, see the discussion of [government requests for data](https://www.microsoft.com/trust-center/) on the Microsoft Trust Center.
