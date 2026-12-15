---
source: https://learn.microsoft.com/azure/sentinel/isv/platform-solution-quality-guidance
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "PQqI13/sUcVc1H9wM5BPd6JXGgc="
last_modified: Mon, 14 Dec 2026 13:37:06 GMT
learn_updated_at: 2026-12-05T08:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/azure/sentinel/isv/platform-solution-quality-guidance
sha256: cd5296fdfe611aaed7dedd7e37187047683dc952473921e2da3bebafc53037a3
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft Sentinel platform solution quality guidelines

Use these guidelines to build platform solutions that rely on Microsoft Sentinel data lake, graph, notebook jobs, Model Context Protocol (MCP) tools, and Microsoft Security Copilot integrations.

## Use Microsoft Sentinel data lake and graph intentionally

Platform solutions use the Microsoft Sentinel data lake to maximize long-term data coverage. Define which scenarios require data lake tables, graph access, or both, and document those dependencies in your solution description.

When you design data access:

- Use only required tables and graph entities for each scenario.
- Document retention and freshness assumptions for each required data source.
- Validate query cost and runtime for large datasets before publishing.

## Build Security Copilot and MCP experiences securely

For Security Copilot and MCP-based experiences, reduce authentication burden while maintaining least privilege.

- **Use Security Copilot plugins first** when a plugin already supports your scenario. For Microsoft plugins, Security Copilot handles authentication. See [Security Copilot plugins overview](/en-us/copilot/security/plugin-overview).
- **Use delegated auth when supported** to avoid storing client secrets and passwords. See [API plugins documentation for Security Copilot](/en-us/copilot/security/plugin-api).
- **Use secret-based auth only when needed** and store secrets by using a secure store such as [Azure Key Vault](/en-us/azure/key-vault/general/overview).
- **Scope permissions to minimum access** and require multifactor authentication for identities that install or run agents.

## Create notebook jobs for deterministic data processing

[Notebook jobs](/en-us/azure/sentinel/datalake/notebook-jobs) transform data and support advanced machine learning workflows. Notebook output can be written to custom data lake tables and used by Copilot and MCP experiences.

When you build notebook jobs, use these best practices:

- Author notebook jobs by using the [Visual Studio Code Sentinel extension](/en-us/azure/sentinel/datalake/notebooks-overview).
- Review [example notebooks](../datalake/notebook-examples) to speed up design and implementation.
- Add workspace autodetection logic when your solution might run in multiple workspaces.
- Use the System tables workspace when your solution needs a dependable write target.
- Document all notebook dependencies, schedules, and expected outputs.

## Define platform prerequisites and permissions

Before customers install your platform solution, provide a clear prerequisites section that includes:

- Required roles and permissions. For more information, see [Roles and permissions in the Microsoft Sentinel platform](/en-us/azure/sentinel/roles).
- Data lake or graph dependencies required for each feature.
- Any external services, identities, or API endpoints your solution requires.

## Maintain platform solutions after publishing

After publication, maintain and update your platform solution regularly:

- Plan for service or feature deprecations at least six months before end-of-life milestones.
- Keep the solution description page accurate and fix broken links quickly.
- Address GitHub CodeQL alerts in a timely manner.
