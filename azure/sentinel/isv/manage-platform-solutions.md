---
source: https://learn.microsoft.com/azure/sentinel/isv/manage-platform-solutions
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "gxvDNXq8sihM2PPcqNtZeo9UG84="
last_modified: Mon, 14 Dec 2026 13:23:28 GMT
learn_updated_at: 2026-12-05T08:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/azure/sentinel/isv/manage-platform-solutions
sha256: e7c8886f784d38d610d8a2bc70882427a59796e5ccc9f257db0cb2f8594455a9
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Manage Microsoft Sentinel platform solutions

After you install a Microsoft Sentinel platform solution, you manage its components in different places. This article explains how to configure, update, and uninstall the main types of components.

## Security Copilot agents

### Configure

Manage Security Copilot agents in the [Security Copilot portal](https://securitycopilot.microsoft.com), where you can enable, disable, or schedule them. For an overview of agent types, see [Microsoft Security Copilot agents overview](/en-us/copilot/security/agents-overview).

### Update

Agents update automatically when Microsoft releases a new version in the [Microsoft Security Store](https://security.microsoft.com/securitystore). Make sure your environment stays compatible to avoid breaking changes.

### Uninstall

Uninstalling the solution doesn’t remove the agent from the catalog. Enabled or scheduled agents keep running until you disable them in the portal. This behavior prevents unexpected disruption.

## Notebooks and notebook jobs

### Configure

Use the Microsoft Sentinel Jobs page to enable, disable, schedule, or view notebook jobs. You can also review notebook content and execution history.

### Update

To update notebooks or jobs, go to the [Microsoft Security Store](https://security.microsoft.com/securitystore), find the solution, and install the latest version. This deployment overwrites existing notebooks and jobs that share the same name. Each solution and publisher uses unique names to prevent conflicts.

Important

Installing the updated solution deletes local edits, such as changes made in Visual Studio Code.

### Uninstall

Uninstalling a solution doesn’t stop its notebook jobs. Jobs continue running until you disable them on the Microsoft Sentinel Jobs page.
