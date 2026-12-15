---
source: https://learn.microsoft.com/windows/security/application-security/application-isolation/windows-sandbox/windows-sandbox-faq
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "Xln2d3ULRN+5p5MC2GgzfzvfxK0="
last_modified: Fri, 04 Dec 2026 03:32:58 GMT
learn_updated_at: 2025-09-24T20:37:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/security/application-security/application-isolation/windows-sandbox/windows-sandbox-faq
sha256: 0ba132adf8c66833f33323ba4db077c9d1677481fafe3207ab3a2a04cbd6b6f4
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Windows Sandbox frequently asked questions (FAQ)

Windows Sandbox (WSB) provides a lightweight desktop environment to safely run applications in isolation. This Frequently Asked Questions (FAQ) article is intended to help you learn more about Windows Sandbox.

## Concepts

### Who can use WSB?

WSB can be used in various scenarios by anyone without any technical skills. Here are some ways in which you can use WSB:

- **Clean environment for software testing**: Test or debug your applications in WSB's clean environment to identify and resolve bugs or compatibility issues.
- **Secure web browsing**: Use WSB for secure web browsing, especially when accessing unfamiliar or potentially dangerous websites without putting your system at risk of malware infection.
- **Running Untrusted Applications**: Mitigate security risks by running untrusted applications or files, such as email attachments in WSB.
- **Test software features risk-free**: Easily test out software without the need for installing or uninstalling on your host machine.
- **Maintaining multiple dev environments**: Streamline your development process by utilizing WSB to maintain multiple sandboxes for different development environments.
- **Privacy Protection**: Users concerned about online privacy can use Windows Sandbox for activities like social media browsing or online shopping to prevent tracking cookies and other privacy-invading techniques.

### What's the difference between a Hyper-V virtual machine (VM) and Windows Sandbox?

1. **Lightweight and Temporary**:
    - Windows Sandbox: It's a lightweight, disposable environment that runs within your existing Windows installation. You can quickly launch it, test applications, and discard it without affecting your main system.
    - Hyper-V VMs: Hyper-V VMs are more heavyweight. They require dedicated resources (CPU, memory, disk space) and take longer to set up.
2. **Security Isolation**:
    - Windows Sandbox: Provides a secure, isolated environment for testing untrusted software. Any changes made within the sandbox are discarded when you close it.
    - Hyper-V VMs: While VMs also offer isolation, they persistently store changes unless you revert them manually.
3. **Resource Efficiency**:
    - Windows Sandbox: More resource efficient than a full VM. It adjusts memory usage according to the demand. It also reuses many of the host's read only OS files.
    - Hyper-V VMs: VMs have fixed resource allocations, which can impact overall system performance.
4. **Ease of Use**:
    - Windows Sandbox: Simple to use—just open it, test your software, and close it. No complex setup or management.
    - Hyper-V VMs: Require more configuration, including setting up virtual switches, network adapters, and managing VM snapshots.

### What applications aren't supported inside a Windows Sandbox?

Inbox apps (for example, Store, Notepad) and Optional features turned on via 'Turn Windows Features On or Off' aren't supported. While Store apps can be installed, you can't download them directly from the Store since the Store app isn't available in the Sandbox. However, if you have an `.appx` package, you can still install those apps.

## Usage

### Why can I not change certain settings using a config file?

You can't make changes to properties if they're controlled by Group Policy. Contact your IT Administrator for more details.

### How do I open multiple Sandbox instances?

Today, Windows Sandbox only allows users to launch one Sandbox instance at a time.

### Installing the latest version of Windows Sandbox fails. How do I fix this?

Ensure that your device has access to the Internet, Windows Update, and Microsoft Store. Beginning from Windows 11 24H2, the old Windows Sandbox app attempts to download the latest version from the Store. If the upgrade fails on the first attempt, subsequent attempts continue in the background. Meanwhile, the app can still be used. Additionally, the update is queued in the "Updates & Downloads" section of the Microsoft Store app for users who wish to manually install.

### How do I know which version of Windows Sandbox am I running?

Run `Get-AppxPackage -Name WindowsSandbox | Select-Object Version` in a PowerShell prompt. If the version is empty, you're running an older version of Windows Sandbox. If it returns a version number, you're running the newer version. Alternatively, you can run `wsb --version`. If `wsb` is not available, you're running an older version of Windows Sandbox. The new version of Windows Sandbox also appears in Windows Settings under **System** &gt; **System components**.

### How do I save the Sandbox state?

Windows Sandbox is temporary; closing it deletes all software, files, and state.

### How can I open Windows Sandbox with a different OS version?

Windows Sandbox only allows you to use the same build as your host OS. This allows us to keep Windows Sandbox 'lightweight'.

### How do I uninstall Windows Sandbox?

To remove Windows Sandbox, and all its components, navigate to **Settings &gt; System &gt; Optional features**, then select **More Windows features**, scroll down and unselect Windows Sandbox, then select OK.

## Feedback

### Where can I provide feedback?

You can file a bug in Feedback Hub by:

1. Open the Feedback Hub app.
2. Select **Report a problem** or **Suggest a feature**.
3. Fill in the **Summarize your feedback** and **Explain in more details** boxes with a detailed description of the issue or suggestion. A useful feedback item includes:
    - Short and descriptive issue title.
    - Windows version and build number, which can be gathered from a command prompt using the `cmd.exe --version` command.
    - Device information (including CPU type, memory, disk etc.)
    - Detailed repro steps. What steps do we need to take to reproduce the issue? Provide as much detail as you can. Provide error message text where possible or screenshots of errors if text can't be captured.
    - Behavior you were expecting.
4. Select an appropriate category and subcategory by using the dropdown menus. There's a dedicated option in Feedback Hub to file **Windows Sandbox** bugs and feedback. It's located under **Security and Privacy** category.
5. Select **Next**.
6. If you are able to reproduce the issue, please collect traces as follows: Select the Recreate my problem tile, then select Start capture, reproduce the issue, and then select **Stop capture**.
7. Attach any relevant screenshots or files for the problem, then select **Submit**.

Alternatively, you can also use the [Windows Sandbox GitHub repository](https://github.com/microsoft/Windows-Sandbox) to:

- **Search existing issues** to see if there are any associated with a problem that you're having. In the search bar, you can remove "is:open" to include resolved issues in your search. Consider commenting or giving a thumbs up to any open issues that you would like to express your interest in moving forward as a priority.
- **File a new issue**: If you have found a problem with WSB or WSB documentation and there doesn't appear to be an existing issue, you can select the green **New issue** button and then choose **WSB - Bug Report**. Provide a title for the issue, your Windows build number, whether you're running inbox or undocked Windows Sandbox, any other software versions involved, the repro steps, expected behavior, actual behavior, and diagnostic logs if available and appropriate.
- **File a feature request** by selecting the green **New issue** button and then select **Feature request**, then answer the questions describing your request.
