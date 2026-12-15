---
source: https://learn.microsoft.com/entra/architecture/auth-ssh
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "EDwWUTsCw1FkVqkY08JmNo+LEAE="
last_modified: Sat, 05 Dec 2026 09:49:46 GMT
learn_updated_at: 2026-02-26T06:11:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/architecture/auth-ssh
sha256: 3c000b53569ad1aa5622f524001212b2b4f40c688e52425af4f4e51f12015990
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# SSH authentication with Microsoft Entra ID - Microsoft Entra

Secure Shell (SSH) is a network protocol that provides encryption for operating network services securely over an unsecured network. It's commonly used in systems like Unix and Linux. SSH replaces the Telnet protocol, which doesn't provide encryption in an unsecured network.

Microsoft Entra ID provides a virtual machine (VM) extension for Linux-based systems that run on Azure. It also provides a client extension that integrates with the [Azure CLI](/en-us/cli/azure/) and the OpenSSH client.

You can use SSH authentication with Active Directory when you're:

- Working with Linux-based VMs that require remote command-line sign-in.
- Running remote commands in Linux-based systems.
- Securely transferring files in an unsecured network.

## Components of the system

The following diagram shows the process of SSH authentication with Microsoft Entra ID:

![Diagram of Microsoft Entra ID with the SSH protocol.](media/authentication-patterns/ssh-auth.png)

The system includes the following components:

- **User:** The user starts the Azure CLI and the SSH client to set up a connection with the Linux VMs. The user also provides credentials for authentication.
- **Azure CLI:** The user interacts with the Azure CLI to start a session with Microsoft Entra ID, request short-lived OpenSSH user certificates from Microsoft Entra ID, and start the SSH session.
- **Web browser:** The user opens a browser to authenticate the Azure CLI session. The browser communicates with the identity provider (Microsoft Entra ID) to securely authenticate and authorize the user.
- **OpenSSH client:** The Azure CLI (or the user) uses the OpenSSH client to start a connection to the Linux VM.
- **Microsoft Entra ID:** Microsoft Entra authenticates the identity of the user and issues short-lived OpenSSH user certificates to the Azure CLI client.
- **Linux VM:** The Linux VM accepts the OpenSSH user certificate and provides a successful connection.
