---
source: https://learn.microsoft.com/azure/defender-for-cloud/configure-azure-devops-extension
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "7XQAQghrqpAC51nzhVcG5JOAEHs="
last_modified: Fri, 04 Dec 2026 04:48:50 GMT
learn_updated_at: 2026-09-29T22:36:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/azure/defender-for-cloud/configure-azure-devops-extension
sha256: 70911d8cbd8a1117cc8a56ee09aa26bb5aee2294d99aa0fc4ff118421428446f
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure the Microsoft Security DevOps Azure DevOps Extension - Microsoft Defender for Cloud

Microsoft Security DevOps is a command-line application that integrates static analysis into your development lifecycle. It installs, configures, and runs the latest SDL, security, and compliance analyzers by using portable configurations to ensure consistent, deterministic execution in all environments.

Microsoft Security DevOps uses the following open-source tools:

| Name | Language | License |
| --- | --- | --- |
| [AntiMalware](https://www.microsoft.com/windows/comprehensive-security) | Anti-malware protection in Windows from Microsoft Defender for Endpoint. Scans for malware and breaks the build if malicious content is detected. Runs by default on the Windows-latest agent. | Not open source |
| [Bandit](https://github.com/PyCQA/bandit) | Python | [Apache License 2.0](https://github.com/PyCQA/bandit/blob/master/LICENSE) |
| [BinSkim](https://github.com/Microsoft/binskim) | Binary targets: Windows, ELF | [MIT License](https://github.com/microsoft/binskim/blob/main/LICENSE) |
| [Checkov](https://github.com/bridgecrewio/checkov) | Terraform, Terraform plan, CloudFormation, AWS SAM, Kubernetes, Helm charts, Kustomize, Dockerfile, Serverless, Bicep, OpenAPI, ARM | [Apache License 2.0](https://github.com/bridgecrewio/checkov/blob/main/LICENSE) |
| [ESLint](https://github.com/eslint/eslint) | JavaScript | [MIT License](https://github.com/eslint/eslint/blob/main/LICENSE) |
| [IaCFileScanner](iac-template-mapping) | Template mapping tool for Terraform, CloudFormation, ARM templates, and Bicep | Not open source |
| [Template Analyzer](https://github.com/Azure/template-analyzer) | ARM templates, Bicep | [MIT License](https://github.com/Azure/template-analyzer/blob/main/LICENSE.txt) |
| [Terrascan](https://github.com/accurics/terrascan) | Terraform (HCL2), Kubernetes (JSON/YAML), Helm v3, Kustomize, Dockerfiles, CloudFormation | [Apache License 2.0](https://github.com/accurics/terrascan/blob/master/LICENSE) |
| [Trivy](https://github.com/aquasecurity/trivy) | Container images, infrastructure as code (IaC) | [Apache License 2.0](https://github.com/aquasecurity/trivy/blob/main/LICENSE) |

Note

As of September 20, 2023, the secrets scanning (CredScan) tool within the Microsoft Security DevOps (MSDO) Extension for Azure DevOps is deprecated. MSDO secrets scanning is replaced by [GitHub Advanced Security for Azure DevOps](https://azure.microsoft.com/products/devops/github-advanced-security).

## Prerequisites

Before you install the extension, ensure you meet the following prerequisite:

- You need Project Collection Administrator privileges in your Azure DevOps organization to install the extension. If you don't have access, request these privileges from your Azure DevOps administrator.

## Install the extension

To install the Microsoft Security DevOps extension:

1. Sign in to [Azure DevOps](https://dev.azure.com/).
2. Go to **Shopping Bag** &gt; **Manage extensions**.

    ![Screenshot that shows how to navigate to the manage extensions screen.](media/msdo-azure-devops-extension/manage-extensions.png)
3. Select **Shared**.

    Note

    If you already [installed the Microsoft Security DevOps extension](https://marketplace.visualstudio.com/items?itemName=ms-securitydevops.microsoft-security-devops-azdevops), it's listed in the **Installed** tab.
4. Select **Microsoft Security DevOps**.

    ![Screenshot that shows where to select Microsoft Security DevOps.](media/msdo-azure-devops-extension/marketplace-shared.png)
5. Select **Install**.
6. Select the appropriate organization from the dropdown menu.
7. Select **Install**.
8. Select **Proceed to organization**.

## Configure pipelines using YAML

Tip

Optional: Install the SARIF SAST Scans Tab extension if you want SARIF analysis results to appear automatically in the pipeline's **Scans** tab.

To configure a pipeline with YAML:

1. Sign in to [Azure DevOps](https://dev.azure.com/).
2. Select your project.
3. Go to **Pipelines** &gt; **New pipeline**.

    [![Screenshot showing where to locate create pipeline in DevOps.](media/msdo-azure-devops-extension/create-pipeline.png)](media/msdo-azure-devops-extension/create-pipeline.png#lightbox)
4. Select **Azure Repos Git**.

    ![Screenshot that shows you where to navigate to, to select Azure repo git.](media/msdo-azure-devops-extension/repo-git.png)
5. Select the relevant repository.

    ![Screenshot showing where to select your repository.](media/msdo-azure-devops-extension/repository.png)
6. Select **Starter pipeline**.

    ![Screenshot showing where to select starter pipeline.](media/msdo-azure-devops-extension/starter-piepline.png)
7. Paste the following YAML into the pipeline:

    ```yml
    # Starter pipeline
    # Start with a minimal pipeline that you can customize to build and deploy your code.
    # Add steps that build, run tests, deploy, and more:
    # https://aka.ms/yaml
    trigger: none
    pool:
      # ubuntu-latest also supported.
      vmImage: 'windows-latest'
    steps:
    - task: MicrosoftSecurityDevOps@1
      displayName: 'Microsoft Security DevOps'
      # inputs:
        # config: string. Optional. A file path to an MSDO configuration file ('*.gdnconfig'). Vist the MSDO GitHub wiki linked below for additional configuration instructions
        # policy: 'azuredevops' | 'microsoft' | 'none'. Optional. The name of a well-known Microsoft policy to determine the tools/checks to run. If no configuration file or list of tools is provided, the policy may instruct MSDO which tools to run. Default: azuredevops.
        # categories: string. Optional. A comma-separated list of analyzer categories to run. Values: 'code', 'artifacts', 'IaC', 'containers'. Example: 'IaC, containers'. Defaults to all.
        # languages: string. Optional. A comma-separated list of languages to analyze. Example: 'javascript,typescript'. Defaults to all.
        # tools: string. Optional. A comma-separated list of analyzer tools to run. Values: 'bandit', 'binskim', 'checkov', 'eslint', 'templateanalyzer', 'terrascan', 'trivy'. Example 'templateanalyzer, trivy'
        # break: boolean. Optional. If true, will fail this build step if any high severity level results are found. Default: false.
        # publish: boolean. Optional. If true, will publish the output SARIF results file to the chosen pipeline artifact. Default: true.
        # artifactName: string. Optional. The name of the pipeline artifact to publish the SARIF result file to. Default: CodeAnalysisLogs*.
    ```

    Note

    The artifactName 'CodeAnalysisLogs' is required for integration with Defender for Cloud. For additional tool configuration options and environment variables, see the [Microsoft Security DevOps wiki](https://github.com/microsoft/security-devops-action/wiki).
8. Select **Save and run** to commit and run the pipeline.

    Note

    Install the SARIF SAST Scans Tab extension to automatically display SARIF analysis results in the pipeline's **Scans** tab.

## Uploading findings from third-party security tools into Defender for Cloud

Defender for Cloud can ingest SARIF results from other security tools for code-to-cloud visibility. To upload these results, ensure your Azure DevOps repositories are [onboarded to Defender for Cloud](quickstart-onboard-devops). After onboarding, Defender for Cloud continuously monitors the `CodeAnalysisLogs` artifact for SARIF output.

Use the `PublishBuildArtifacts@1` task to publish SARIF files to the `CodeAnalysisLogs` artifact. The following YAML step publishes the SARIF results file as a build artifact so that Defender for Cloud can ingest the findings:

```yml
- task: PublishBuildArtifacts@1
  inputs:
    PathtoPublish: 'results.sarif'
    ArtifactName: 'CodeAnalysisLogs'
```

Defender for Cloud displays these findings under the *Azure DevOps repositories should have code scanning findings resolved* assessment for the affected repository.
