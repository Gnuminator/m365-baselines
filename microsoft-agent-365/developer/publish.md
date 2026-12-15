---
source: https://learn.microsoft.com/microsoft-agent-365/developer/publish
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "PfBpwhhL9ZpTGi8Pe9jNZQFqqL8="
last_modified: Fri, 04 Dec 2026 06:38:29 GMT
learn_updated_at: 2026-07-08T19:06:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-agent-365/developer/publish
sha256: d89d08d2abe830fc912a714e01a3f6c770e3e9e2bc6d255c26126f352089e23c
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Publish Agent to Microsoft Admin Center

Use the [`a365 publish`](reference/cli/publish) command to package your agent, and then upload the package to the Microsoft 365 admin center. After publishing, you can create agent instances within your organization and govern the agent.

## Prerequisites

Before you begin, make sure you have the following items.

### Required accounts and permissions

- **Microsoft 365 tenant** with one of the following roles (required for the Admin Center upload step):

    - Global Administrator

### Required tools

- **A365 CLI** installed ([Agent 365 CLI](agent-365-cli))

### Required setup steps

Before publishing, complete these steps:

1. **Create agent blueprint** - Follow the [setup step](registration) to create your agent blueprint.
2. **Test agent locally** - Verify your agent works correctly by using Agents Playground (see [Test agents locally](testing)).
3. **Prepare configuration files** - Ensure `a365.config.json` and `a365.generated.config.json` are up to date.

## Publish command

Run the [`a365 publish` command](reference/cli/publish):

```powershell
a365 publish
```

Note

Running `a365 publish -h` shows all the options that this command supports.

**What this command does:**

1. **Update manifest** - Updates `manifest.json` with your agent blueprint ID.
2. **Create package** - Packages `manifest.json` and icons into `manifest.zip`.
3. **Print instructions** - Displays step-by-step instructions for uploading via the Microsoft 365 admin center.

Note

The `a365 publish` command works for both agents and AI teammates. For agents provisioned by using `--agent-name` (config-free), make sure `a365.generated.config.json` exists in your working directory before running `a365 publish`, as the command reads the blueprint ID from this file.

## Upload to admin center

After `a365 publish` finishes, follow the printed instructions to upload your agent:

1. Go to the [Microsoft 365 admin center](https://admin.microsoft.com).
2. Navigate to **Agents** &gt; **All agents**.
3. Select **Upload custom agent**.
4. Upload the `manifest.zip` file from the `manifest` folder in your project.

For more information, see [Upload agents to the Microsoft 365 admin center](/en-us/copilot/microsoft-365/agent-essentials/agent-lifecycle/agent-upload-agents).

### Verify successful publishing

Use the following checklist to verify your agent published successfully:

✅ CLI publish succeeds ✅ `manifest` folder created with `manifest.json` and `manifest.zip` ✅ Agent appears in Microsoft admin center

#### CLI output

You see these output messages when the publish command succeeds:

✅ `Manifest updated successfully` ✅ `manifest.zip created successfully` ✅ Step-by-step upload instructions printed

If the command fails, review the error messages and ensure that you completed blueprint setup.

**Possible errors**:

| Error | Step to resolve |
| --- | --- |
| `Agent blueprint ID not found` | Run [`a365 setup`](reference/cli/setup) to complete blueprint setup. |
| `Permissions missing` | Re-run setup with the [`a365 setup permissions` command](reference/cli/setup#setup-permissions). |

Follow these steps when publishing fails.

#### Manifest files

You can test the following files in the `manifest` folder by using the [Test-Path](/en-us/powershell/module/microsoft.powershell.management/test-path) PowerShell command.

```powershell
# Check manifest folder and contents exists
Test-Path <deploymentProjectPath>/manifest/
Test-Path <deploymentProjectPath>/manifest/manifest.json
Test-Path <deploymentProjectPath>/manifest/manifest.zip
# All should return: True
```

Note

If you don't see these files, try running the [`a365 publish` command](reference/cli/publish) again.

#### Agent appears in admin center

Note

After uploading, it can take **5-10 minutes** for your agent to appear in admin center and Teams. This delay is normal.

Confirm that the agent is present by using these steps:

1. Go to [Microsoft 365 admin center](https://admin.microsoft.com).
2. Navigate to **Agents** &gt; **All agents**.
3. Your agent appears in the list.

The following table shows what details you can find:

| Field | What to Check |
| --- | --- |
| **Name** | Your agent name (from `manifest.json`) |
| **Version** | Version number (for example, 1.0.0) |
| **Publisher** | Your organization name |
| **Availability** | Available/All Users |

### See also

- [Setup agent blueprint](registration#troubleshooting)
- [Agent doesn't appear in Teams](create-instance#agent-doesnt-appear-in-teams)

### Next steps

After you publish your agent, create an instance so you can configure and use it in your tenant.

## Troubleshooting

Common problems when publishing agents to the Microsoft 365 admin center.

Tip

[Agent 365 Troubleshooting Guide](troubleshooting) contains high-level troubleshooting recommendations, best practices, and links to troubleshooting content for each part of the Agent 365 development lifecycle.

### Publish command fails

**Symptoms:**

- Error during `a365 publish`
- `manifest.zip` isn't created

**Root causes:**

- Setup isn't complete
- Manifest validation errors
- Insufficient permissions

**Solution:**

1. Verify that the setup is complete.

    ```powershell
    Get-Content a365.generated.config.json | ConvertFrom-Json | Select-Object agentBlueprintId
    ```
2. Run the [publish command](reference/cli/publish) and follow the prompts.

### Upload fails in admin center

**Symptoms:**

- Error when uploading `manifest.zip` in the Microsoft 365 admin center
- Agent doesn't appear after upload

**Root causes:**

- Insufficient permissions in the admin center
- Invalid or outdated `manifest.zip`

**Solution:**

1. Ensure you have the Global Administrator role.
2. Run `a365 publish` again to generate a fresh `manifest.zip`.
3. Try uploading again following the upload steps.

For more help, see [Upload agents to the Microsoft 365 admin center](/en-us/copilot/microsoft-365/agent-essentials/agent-lifecycle/agent-upload-agents).
