---
source: https://learn.microsoft.com/copilot/manage/copilot-tuning-set-up-cli
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "tbBBSHVmJ8o/QtvFlLjQOKNo3AY="
last_modified: Fri, 04 Dec 2026 04:21:28 GMT
learn_updated_at: 2026-12-03T06:53:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/copilot/manage/copilot-tuning-set-up-cli
sha256: fad1cb939e67cb831e3329573e4def19de4051b2c112021c79db383ddd7f9db0
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Install and set up the Frontier Tuning CLI (Frontier)

The Frontier Tuning CLI (`frontier-tuning`) is the command-line tool for building and operating tuning environments. Use it to provision a tuning environment, define skills and evaluation criteria, and upload samples. You can also run prompts and start evaluation and tuning jobs. The CLI uses Microsoft 365 sign-in.

You can also ask Copilot, with the [Frontier Tuning plugin for GitHub Copilot](copilot-tuning-github-copilot-plugin), to carry out the setup steps using natural language. The plugin and other coding agents can use the CLI to perform operations against the service. Before you install, review the access and software requirements in Prerequisites.

Review the proposed installation before approving it. Complete interactive sign-in yourself, including account selection and accepting or declining the terms.

Important

Features, limits, and availability can change, and some capabilities are enabled per tenant or per environment.

## Prerequisites

- **Access to Frontier Tuning.** Your organization must be a Frontier Public tenant, and your account must be authorized to use the service. For administrative requirements, see the [Frontier Tuning admin guide](copilot-tuning-admin-guide).
- **A supported operating system.** Use Windows, macOS, Linux, or Windows Subsystem for Linux (WSL).
- **Python 3.10 or later.** The installers set up Python for you when needed. Automatic setup on Windows requires winget.
- **An interactive terminal.** Use an interactive terminal for Microsoft 365 sign-in.
- **Package-feed access.** If your organization routes Python package installation through an internal feed, configure access before you install.

You don't need administrator rights to install the CLI.

## Install the CLI

Choose the installer for your operating system.

# [Windows](#tab/windows)
Note

On Windows on Arm devices, use x64 Python. Native Arm64 Python isn't supported by the Windows installer.

To install the CLI on Windows, follow these steps:

1. Open PowerShell and install the CLI:

    ```powershell
    irm https://aka.ms/ft-cli/ps1 | iex
    ```
2. Wait for the installation to finish. The installer checks the downloaded package's checksum.
3. Open a new terminal so that the updated `PATH` takes effect, or use the direct command path that the installer prints.

The Windows installer creates a private, per-user Python environment under `%LOCALAPPDATA%\frontier-tuning\v1\env`. It adds only the CLI commands to your user `PATH` and doesn't change your existing Python packages. If a compatible Python version isn't available, the installer can install Python for the current user through winget, without administrator access.

# [macOS, Linux, or WSL](#tab/unix)
To install the CLI on macOS, Linux, or WSL, follow these steps:

1. Open a terminal and install the CLI:

    ```bash
    curl -fsSL https://aka.ms/ft-cli/sh | bash
    ```
2. Open a new terminal so that the updated `PATH` takes effect, or use the direct command path that the installer prints.

The installer reuses a compatible Python that supports virtual environments, or downloads a private Python runtime for the CLI. It doesn't require `sudo` or change your system Python. By default, the CLI is stored under `~/.local/share/frontier-tuning`, with commands linked in `~/.local/bin`. Automatic Python setup requires internet access and `curl`.

---

Confirm that the CLI is installed by checking its version:

```console
frontier-tuning --version
```

## Sign in and confirm access

Use your organization's Microsoft 365 account to sign in and check access:

1. In an interactive terminal, sign in with your organization's Microsoft 365 account:

    ```console
    frontier-tuning auth login
    ```

    The first sign-in for each installed CLI version shows the Frontier Tuning preview notice. It asks you to acknowledge the [Microsoft 365 supplementary terms](/en-us/legal/microsoft-365/supplemental-terms) before sign-in starts.
2. Confirm that your account can access Frontier Tuning:

    ```console
    frontier-tuning auth check
    ```
3. If access is denied, follow the guidance that the check command displays. An administrator might need to grant consent or access.

Use these commands to manage sign-in:

| Command | Use it to |
| --- | --- |
| `frontier-tuning auth login --interactive` | Sign in again or choose a different account. |
| `frontier-tuning auth whoami` | Show the signed-in identity that every command uses. |
| `frontier-tuning auth refresh` | Refresh your authentication. |
| `frontier-tuning auth logout` | Sign out and clear saved CLI credentials. |
| `frontier-tuning auth probe` | Verify sign-in and access to the selected tuning environment. |

Tip

Sign in from a terminal before you use the CLI from an agent host such as the GitHub Copilot app. Agent hosts run commands without an interactive terminal, so they can reuse an existing sign-in but can't show a sign-in prompt.

For unattended automation, you can accept the preview terms with `--accept-preview-terms` or by setting `FRONTIER_TUNING_ACCEPT_PREVIEW_TERMS=true`. Accepting the terms doesn't provide credentials, grant consent, or bypass Microsoft Entra Conditional Access. Confirm that your organization's sign-in policy supports the scenario. Managed-device policies might block device-code sign-in.

## Select the tuning environment that commands use

When you create a tuning environment with `frontier-tuning environments create`, the CLI automatically saves the environment's ID as your default. To check which tuning environment is selected, run:

```console
frontier-tuning config show
```

To run a command against a different tuning environment, pass its ID with `-e` (or `--env-id`):

```console
frontier-tuning -e <env-id> skills list
```

Add `-o json` to any command for machine-readable output, and use `--help` on any command to see its options.

## Keep the CLI up to date

Automatic updates are on by default. The CLI checks for a newer release at most every two hours and installs it after the next command finishes.

| Task | Command |
| --- | --- |
| Check whether a newer version exists, without installing it | `frontier-tuning update --check` |
| Update now | `frontier-tuning update` |
| Turn off automatic updates | `frontier-tuning config set auto_update false`, or set `FRONTIER_TUNING_AUTO_UPDATE=false` |

On Windows, an update's exit code 0 means that the update was scheduled, not that it finished. Read the `status.json` file at the path the command prints. Wait for `"state": "succeeded"` before you run the CLI again. On macOS and Linux, updates complete before the command returns.

## Use the CLI on a managed network

- **Internal package feed.** Both installers honor pip configuration and the `FRONTIER_TUNING_PIP_INDEX_URL` setting, so you can route installation through an approved internal feed. Feed authentication failures stop the installation rather than opening a hidden credential prompt.
- **Corporate proxy.** The CLI trusts the certificates in your operating system's certificate store, including your proxy's certificates. It uses `HTTPS_PROXY`, `HTTP_PROXY`, or the operating system's proxy settings. To verify against the CLI's bundled certificate list instead, set `FRONTIER_TUNING_SYSTEM_TRUST=0`.
- **Custom request headers.** Use the `--header` option only when your service administrator supplies headers to use.

## Use the CLI with a coding agent

Microsoft publishes guidance for coding agents that can read Markdown and run the CLI. The guidance includes a `SKILL.md` entry point and playbooks for onboarding, creation, preparation, evaluation, and tuning. The guidance doesn't install tools or grant permissions. It tells the agent to ask before changing resources or starting service jobs. For a packaged experience in GitHub Copilot, see [Use the Frontier Tuning plugin for GitHub Copilot](copilot-tuning-github-copilot-plugin).

## Troubleshoot installation and sign-in

| Problem | What to do |
| --- | --- |
| The command isn't found after installation. | Open a new terminal to pick up the updated `PATH`, or use the direct command path that the installer printed. |
| Installation fails with a package-feed access error. | Configure access to your package feed, and then retry. On Windows, a dependency-resolution failure leaves an existing CLI installation in place. |
| Windows reports `WinError 32` (a locked executable). | Close any running Frontier Tuning CLI processes, and then retry the installer. |
| `auth check` reports that access is denied. | Follow the displayed guidance. An admin might need to grant consent, include you in the Copilot Frontier audience, or assign a license. |
| You need to use a different account. | Run `frontier-tuning auth login --interactive` in a terminal. On Windows, the account picker might appear behind the terminal window. |

When you contact support, never include access tokens or credential-cache files. For CLI commands and options, see the [Frontier Tuning CLI quick reference](copilot-tuning-command-reference).
