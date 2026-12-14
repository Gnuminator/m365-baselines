---
source: https://learn.microsoft.com/defender-xdr/investigate-respond-container-threats
read_on: 2026-12-14
checked_on: 2026-12-14
etag: "xPb+Xj+AU91Q0yKJ0u1A8cf4fNk="
last_modified: Sat, 05 Dec 2026 09:23:53 GMT
learn_updated_at: 2026-12-05T08:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-xdr/investigate-respond-container-threats
sha256: e33ee43c3aaac5376fd402e389287a5dd813aa22a8c70f1b520d6bc9582d7543
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Investigate and respond to container threats in the Microsoft Defender portal - Microsoft Defender XDR

Important

Some information in this article relates to a prereleased product, which may be substantially modified before it's commercially released. Microsoft makes no warranties expressed or implied, with respect to the information provided here

The Microsoft Defender portal helps security teams investigate and respond to container threats in near real-time. It combines cloud-native response actions, investigation logs, and attack path analysis in one place.

Organizations use containers and Kubernetes on platforms like Azure Kubernetes Service (AKS), Google Kubernetes Engine (GKE), and Amazon Elastic Kubernetes Service (EKS). As adoption grows, the attack surface expands. Threat actors can target containers for malicious purposes.

Security operations center (SOC) analysts can track container threats with near real-time alerts. They can respond by isolating or terminating container pods in a single click.

Analysts can also hunt for related activities in the incident graph to find the full scope of an attack. Attack paths in the incident graph help security teams spot vulnerable paths and prevent breaches. Threat analytics reports cover active container threats and provide steps for response and prevention.

## Prerequisites

Users on AKS, EKS, and GKE platforms need the following licenses to use cloud response actions, investigation logs, and attack paths in the Microsoft Defender portal:

| Required license | Actions |
| --- | --- |
| [Microsoft Defender for Containers](/en-us/azure/defender-for-cloud/defender-for-containers-introduction) | View container-related alerts View container-related data for investigation in advanced hunting Isolate pod Terminate pod Restrict pod access |
| [Microsoft Defender for Cloud Security Posture Management](/en-us/azure/defender-for-cloud/concept-cloud-security-posture-management) | View attack paths in the incident graph |
| [Microsoft Security Copilot](/en-us/copilot/security/microsoft-security-copilot) | View and apply guided responses to investigate and remediate container threats |

Cloud response actions in the Microsoft Defender portal require the following Microsoft Defender for Containers components:

- Defender sensor
- Kubernetes API access

For more information, see [Configure Microsoft Defender for Containers components](/en-us/azure/defender-for-cloud/defender-for-containers-enable).

### Network policy requirement

The **isolate pod** and **restrict pod access** response actions support Kubernetes cluster version 1.27 and later. The following network plugins are also required:

| Network plugin | Minimum version required |
| --- | --- |
| Azure-NPM | 1.5.34 |
| Calico | 3.24.1 |
| Cilium | 1.13.1 |
| AWS-node | 1.15.1 |

The **isolate pod** and **restrict pod access** response actions require a network policy enforcer for your Kubernetes cluster. The following documentation provides specific steps on how to install and check network policies depending on your platform:

- Azure Kubernetes Service: [Secure traffic between pods by using network policies in AKS](/en-us/azure/aks/use-network-policies)
- Google Kubernetes Engine: [Control communication between Pods and Services using network policies](https://cloud.google.com/kubernetes-engine/docs/how-to/network-policy)
- Amazon Kubernetes Engine: [Limit pod traffic with Kubernetes network policies](https://docs.aws.amazon.com/eks/latest/userguide/cni-network-policy.html)

To verify your network plugins are supported, access your platform's Cloud Shell and run the network plugin check command. For detailed steps, see Troubleshoot issues later in this article.

The **terminate pod** response action functions regardless of the presence of a network policy.

## Required permissions

To use response actions, you need these Microsoft Defender for Cloud permissions in Microsoft Defender unified RBAC:

| Permission name | Level |
| --- | --- |
| Alerts | Manage |
| Response | Manage |

For more information on these permissions, see [Permissions in Microsoft Defender unified role-based access control (RBAC)](custom-permissions-details).

## Investigate container threats

To investigate container threats in the Microsoft Defender portal:

1. Select **Investigation & response &gt; Incidents and alerts** in the left-hand navigation menu to open the incident or alert queues.
2. In the queue, select **Filter** and choose **Microsoft Defender for Cloud &gt; Microsoft Defender for Containers** under Service source. [![Incident queue filtered to show container-related incidents.](media/investigate-respond-container-threats/incident-queue-small.png)](media/investigate-respond-container-threats/incident-queue.png#lightbox)
3. In the incident graph, select the pod/service/cluster entity you need to investigate. Select **Kubernetes service details**, **Kubernetes pod details**, **Kubernetes cluster details**, or **Container registry details** to view relevant information about the service, pod, or registry.

[Threat analytics](threat-analytics) reports help analysts learn about active threat actors targeting containers, new attack methods, and common container threats. These reports use threat intelligence from Microsoft security researchers.

To access these reports, go to **Threat intelligence &gt; Threat analytics**. You can also open a report from the incident page. Select **View threat analytics report** under **Related threats** on the incident side pane.

[![Highlighting how to view threat analytics reports from the incident page.](media/investigate-respond-container-threats/view-threat-analytics-small.png)](media/investigate-respond-container-threats/view-threat-analytics.png#lightbox)

Each report includes steps for mitigation, recovery, and prevention. SOC teams can use this information to defend their environment from container attacks. Here's an example of a report about a container attack.

[![Sample page of a container attack threat analytics report.](media/investigate-respond-container-threats/threat-analytics-sample-small.png)](media/investigate-respond-container-threats/threat-analytics-sample.png#lightbox)

## Respond to container threats

You can **isolate**, **restrict access to**, or **terminate** a pod once you determine that a pod is compromised or malicious. In the incident graph, select the pod then go to **Actions** to view the available response actions. You can also find these response actions on the entity side pane.

[![Highlighting the cloud response actions in an incident.](media/investigate-respond-container-threats/container-actions.png)](media/investigate-respond-container-threats/container-actions.png#lightbox)

You can release a pod from isolation with the **release from isolation** action once your investigation is complete. This option appears on the side pane for isolated pods.

You can view all response actions in the [Action center](m365d-action-center). Select a response action to see details such as the affected entity, the time of the action, and any comments. For isolated pods, the **release from isolation** action is also available in the Action center details pane.

[![Sample of cloud response actions listed in the Action center.](media/investigate-respond-container-threats/action-center-sample-small.png)](media/investigate-respond-container-threats/action-center-sample.png#lightbox)

## Hunt for container-related activities

Use the **Go hunt** action in the incident graph to find the full scope of a container attack. This action shows all process events and activities linked to the incident.

[![Highlighting the go hunt action in the incident graph.](media/investigate-respond-container-threats/azure-go-hunt-small.png)](media/investigate-respond-container-threats/azure-go-hunt.png#lightbox)

On the [Advanced hunting](advanced-hunting-overview) page, search for container activities using the **CloudProcessEvents** and **CloudAuditEvents** tables.

The [CloudProcessEvents](advanced-hunting-cloudprocessevents-table) table lists process events from multi-cloud platforms like Azure Kubernetes Service, Amazon Elastic Kubernetes Service, and Google Kubernetes Engine.

The [CloudAuditEvents](advanced-hunting-cloudauditevents-table) table lists cloud audit events from platforms that Microsoft Defender for Cloud protects. It also includes Kubeaudit logs with details about Kubernetes events.

## Troubleshoot issues

The following troubleshooting guidance addresses issues that you might encounter when investigating and responding to container threats.

### The isolate pod or restrict pod access response action is not available

If the isolate pod or restrict pod access action is grayed out, verify that you have the necessary permissions to perform the selected action. Refer to Required permissions for response actions to validate that you have the correct permissions.

See [Permissions in Microsoft Defender unified role-based access control (RBAC)](custom-permissions-details) for more information.

### The isolate pod or restrict pod access action failed

If the isolate pod or restrict pod access action fails, perform the following checks:

1. Check the Kubernetes cluster version. The isolate pod and restrict pod access actions support Kubernetes clusters from version 1.27 and later.
2. Check that you are using the required network plugins and that it matches the minimum versions supported. To check your plugins, access the Cloud Shell in your platform and run the command to check your network plugins.
3. Ensure the target pod is in a valid or active state.

Learn how to access the Cloud Shell and check your network plugins by following these steps based on your platform:

*On Microsoft Azure*

1. Sign in to the Azure portal then navigate to your cluster.
2. Above the **Essential** information, select **Connect** button and follow the instructions.
3. The Cloud Shell opens at the bottom of your browser. In the command line interface, run the following command to check your network plugins:

>
> kubectl get pods --all-namespaces -o json | jq -r '.items[].metadata.labels["k8s-app"]' | uniq | grep -E 'azure-npm|calico-node|cilium|aws-node' | head -n 1

The results should mention any of the specified plugins in the network policy requirement. An empty line means that the supported plugin is not installed.

*On Google Cloud Platform*

1. Navigate your cluster in Google Cloud Portal.
2. Select **Connect** above the name of the cluster. In the small window that appears, copy the following command and run it in your local terminal.

>
> kubectl get pods --all-namespaces -o json | jq -r '.items[].metadata.labels["k8s-app"]' | uniq | grep -E 'azure-npm|calico-node|cilium|aws-node' | head -n 1
3. You can also choose **Run in Cloud Shell** to run a shell session that opens at the bottom of your browser. You can copy the command in the interface to check your network plugins.

The results should mention any of the specified plugins in the network policy requirement. An empty line means that the supported plugin is not installed.

*On Amazon Web Services*

1. Navigate to your cluster in AWS Cloud Portal.
2. Select **CloudShell** on the top-right corner. A Cloud Shell session opens at the bottom of your browser, which provides a command-line interface to manage your AWS resources.
3. Connect to your cluster by running the following command:

>
> aws eks --region &lt;cluster region&gt; update-kubeconfig --name &lt;cluster name&gt;\*\*

    Note

    Ensure that the aws-node is deleted or disabled for the Calico and Cilium plugins.

### The terminate pod action failed

You need to confirm that the target pod's state is active or valid. To check if the pod is active, run the following command in the Cloud Shell:

>
> kubectl get pod &lt;pod-name&gt;
