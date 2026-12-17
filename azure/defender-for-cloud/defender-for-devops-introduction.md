---
source: https://learn.microsoft.com/azure/defender-for-cloud/defender-for-devops-introduction
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "kxb0N6Ubqoffdd611/g3G52kcqg="
last_modified: Fri, 04 Dec 2026 03:29:12 GMT
learn_updated_at: 2026-09-16T22:36:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/azure/defender-for-cloud/defender-for-devops-introduction
sha256: 0898133877de4be89c5c5fc2f1469522af6592cde73aa411e24c9daaf36d0713
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft Defender for Cloud DevOps Security Benefits - Microsoft Defender for Cloud

Microsoft Defender for Cloud enables comprehensive visibility, posture management, and threat protection across multicloud environments, including Azure, Amazon Web Services (AWS), Google Cloud Platform (GCP), and on-premises resources.

DevOps security in Defender for Cloud uses a central console to help security teams protect applications and resources from code to cloud across multi-pipeline environments, including Azure DevOps, GitHub, and GitLab. DevOps security recommendations can be correlated with other contextual cloud security insights to prioritize remediation in code. Key DevOps security capabilities include:

- **Unified visibility into DevOps security posture**: Security administrators have full visibility into DevOps inventory and the security posture of preproduction application code across multi-pipeline and multicloud environments. They can see findings from code, secrets, and open-source dependency vulnerability scans. They can also [assess the security configurations of their DevOps environment](concept-devops-posture-management-overview).
- **Strengthen cloud resource configurations throughout the development lifecycle**: You can secure Infrastructure as Code (IaC) templates and container images to minimize cloud misconfigurations reaching production environments, allowing security administrators to focus on critical evolving threats.
- **Prioritize remediation of critical issues in code**: Apply comprehensive code-to-cloud contextual insights within Defender for Cloud. Security admins help developers prioritize critical code fixes with pull request annotations and assign developer ownership by triggering custom workflows that feed directly into the tools developers use.

These features help unify, strengthen, and manage multi-pipeline DevOps resources.

## Manage your DevOps environments in Defender for Cloud

DevOps security in Defender for Cloud lets you manage your connected environments. It provides your security teams with a high-level overview of issues discovered in those environments through the [DevOps security console](https://portal.azure.com/#view/Microsoft_Azure_Security/SecurityMenuBlade/%7E/DevOpsSecurity).

[![Screenshot of the top of the DevOps security page that shows all of your onboarded environments and their metrics.](media/defender-for-devops-introduction/devops-security-overview-2.png)](media/defender-for-devops-introduction/devops-metrics.png#lightbox)

Here, you can add [Azure DevOps](quickstart-onboard-devops), [GitHub](quickstart-onboard-github), and [GitLab](quickstart-onboard-gitlab) environments, customize the [DevOps workbook](custom-dashboards-azure-workbooks#use-the-devops-security-workbook) to show your desired metrics, [configure pull request annotations](enable-pull-request-annotations), view our guides, and give feedback.

### Understand your DevOps security

| Page section | Description |
| --- | --- |
| ![Screenshot of the scan finding metrics sections of the page.](media/defender-for-devops-introduction/security-overview.png) | Total number of DevOps security scan findings (code, secrets, dependency, infrastructure-as-code) grouped by severity level and by finding type. |
| ![Screenshot of the DevOps environment posture management recommendation card.](media/defender-for-devops-introduction/posture-management.png) | Provides visibility into the number of DevOps environment posture management recommendations highlighting high severity findings and number of affected resources. |
| ![Screenshot of DevOps advanced security coverage per source code management system onboarded.](media/defender-for-devops-introduction/advanced-security.png) | Provides visibility into the number of DevOps resources with advanced security capabilities out of the total number of resources onboarded by environment. |

### Review your findings

The DevOps inventory table lets you review onboarded DevOps resources and their related security information.

[![Screenshot that shows the DevOps inventory table on the DevOps security overview page.](media/defender-for-devops-introduction/inventory-grid.png)](media/defender-for-devops-introduction/bottom-of-page.png#lightbox)

In this section, you see:

- **Name** - Lists onboarded DevOps resources from Azure DevOps, GitHub, and GitLab. Select a resource to view its health page.
- **DevOps environment** - Describes the DevOps environment for the resource (Azure DevOps, GitHub, GitLab). Use this column to sort by environment if multiple environments are onboarded.
- **Advanced security status** - Indicates whether advanced security features are enabled for the DevOps resource.

    - `On` - Advanced security is enabled.
    - `Off` - Advanced security isn't enabled.
    - `Partially enabled` - Certain advanced security features aren't enabled (for example, code scanning is off)
    - `N/A` - Defender for Cloud doesn't have information about enablement.

        Note

        This information is currently available only for Azure DevOps and GitHub repositories.
- **Pull request annotation status** - Indicates whether PR annotations are enabled for the repository.

    - `On` - PR annotations are enabled.
    - `Off` - PR annotations aren't enabled.
    - `N/A` - Defender for Cloud doesn't have information about enablement.

        Note

        This information is currently available only for Azure DevOps repositories.
- **Findings** - Indicates the total number of codes, secrets, dependency, and infrastructure-as-code findings identified in the DevOps resource.

You can view this table as a flat view at the DevOps resource level (repositories for Azure DevOps and GitHub, projects for GitLab) or in a grouping view showing organizations, projects, and groups hierarchy. You can also filter the table by subscription, resource type, finding type, or severity.
