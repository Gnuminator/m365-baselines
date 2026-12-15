---
source: https://learn.microsoft.com/windows/security/application-security/application-isolation/microsoft-execution-containers
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "T5j5YOV1Fwz9TiS/X9tlRjvxgrY="
last_modified: Fri, 04 Dec 2026 05:33:37 GMT
learn_updated_at: 2026-11-17T19:03:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/security/application-security/application-isolation/microsoft-execution-containers
sha256: 96f6263e428581ba8e5ead77d9c8f3625cf275c9fe4e1f4386a295fe7b6f5e97
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft Execution Containers (MXC)

Microsoft Execution Containers (MXC) is an open-source, policy-driven execution technology for running workloads with defined resource permissions. You can use the .NET, TypeScript, or Rust SDK in your app to select a workload, describe what it can access, and run it in a supported containment environment.

Apps, agents, and developer tools often run code that they didn't create or fully control, such as AI-generated commands, third-party tools, and user-provided scripts. Without containment, that code can inherit broad access to files, credentials, network services, and other resources. MXC helps you limit that access to what the task requires.

MXC supports Windows, Linux, and macOS through platform-specific containment backends. A container doesn't necessarily mean a virtual machine or a container image: a workload can run in an operating-system process sandbox, a separate session, or a virtualized environment. Available features and restrictions depend on the MXC release, backend, and host.

These Learn articles explain the concepts and integration workflow. The [MXC documentation on GitHub](https://github.com/microsoft/mxc/tree/main/docs) provides detailed SDK, schema, backend, and implementation guidance.

### Learn more

- [Microsoft Execution Containers concepts and SDK integration](/en-us/windows/apps/develop/mxc/)
- [Enterprise Deployment of Governed Agents on Windows](https://aka.ms/MXConWindows)
- [MXC documentation and source code](https://github.com/microsoft/mxc)
