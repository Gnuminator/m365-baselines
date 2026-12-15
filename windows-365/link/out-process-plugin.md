---
source: https://learn.microsoft.com/windows-365/link/out-process-plugin
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "lLMLBf6TCgzfYTSS1R9WGj+y1cc="
last_modified: Sat, 05 Dec 2026 08:16:34 GMT
learn_updated_at: 2026-11-17T18:25:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-365/link/out-process-plugin
sha256: 6fd528a65e22e1c9255035f669cd347c6c8617f9469e18b83ec5c6107ea1fe90
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Out-of-process plugin

## Introduction

### What is a Remote Desktop plugin?

A Remote Desktop plugin is an extension or add-on that enhances the functionality of Microsoft Remote Desktop (DS) clients, typically in third-party applications. For example, [Teams VDI Plugin](/en-us/microsoftteams/vdi-2) which is designed to optimize the performance of Teams when running in virtualized environments. **For Windows 365 Link, these plugins must comply with a new architecture detailed in this document. If you represent an ISV that needs a Remote Desktop plugin to work with Link, please [complete and submit this form](https://forms.office.com/Pages/ResponsePage.aspx?id=v4j5cvGGr0GRqy180BHbR8k4uuycWh5An6OOS0qWtnNUMVZQMUZEV1M3OEUxUVY2TzJWUkU3SjZRWC4u).**

This feature is in [public preview](../public-preview).

### What is an out-of-process Remote Desktop Plugin?

Traditional DS plugins are loaded into the same process as the DS client. As seen in the following diagram, the `RDPClientProcess.exe` loads the different DS plugin dlls. Once loading is done, the plugin becomes part of the `RDPClientProcess.exe`. ![in process plugin model](media/out-process-plugin/inproc.png)

In the out-of-process model,

1. The DS client process loads the DS plugins out-of-process, that is, as an independent process separate from the DS client and
2. Limit the plugin's access to the wider Windows operating system by enforcing process isolation using [AppContainers](/en-us/windows/win32/secauthz/appcontainer-isolation).

## Out-of-process plugin loading architecture

The following diagram shows a high-level explanation of how the DS clients interact with the DS plugins in an out-of-process model.

![out-of-process plugin model](media/out-process-plugin/outofproc.png)

1. The DS plugins can be thought of as COM servers and DS clients are COM clients.
2. The DS plugins are now independent processes running in App Isolation. The RDPClientProcess.exeloads the plugins using COM's [CoCreateInstance API](/en-us/windows/win32/api/combaseapi/nf-combaseapi-cocreateinstance).
3. The DS plugin authors don't have to change the core business logic present in the dlls. They just need to package the plugin as an MSIX. Thus, plugin authors have to make minimal changes to the DS plugin code.

## Implementation details

There are three parties involved when plugins are used in a DS connection.

1. The DS client (for example, [Windows App](/en-us/windows-app/overview)).
2. The DS plugin.
3. The application for which the plugin is written (for example, [Teams application](https://www.microsoft.com/microsoft-teams/group-chat-software)).

For example, consider a situation, when a user uses Azure Virtual desktop to connect to a virtual desktop and uses Teams application running in the virtual desktop. Here the Azure Virtual Desktop is the DS client (client application), the [Teams VDI plugin](/en-us/microsoftteams/new-teams-vdi-requirements-deploy) is the DS plugin and the Teams is the remote application running in the virtual desktop is the server application.

We have a complete working example [here](https://github.com/microsoft/SampleOutOfProcRdpPlugin/tree/main). In this example, we go into implementation details using an example DS client, DS plugin and a sample application running in the remote virtual machine.

### What do plugin authors have to do?

All DS plugins work through COM communications. The DS plugin is the COM server, and the DS client is the COM client (For more information, see [COM clients and COM servers](/en-us/windows/win32/com/com-clients-and-servers)). Both the COM client (DS client) and COM server (DS Plugin) are in the client machine. There are two main tasks that the plugin authors need to complete-

1. Define the functions of the interfaces declared in [tsvirtualchannels documentation](/en-us/windows/win32/api/tsvirtualchannels/). Plugin authors need not define every single function but only the ones that are in use.
2. Package/distribute the DS plugin as an MSIX. Currently MSIX is the only way of packaging applications which supports App Isolation, COM and Package Identity. There are some important details that need to be kept in mind while packaging the app. These details are addressed using an example [here](https://github.com/microsoft/SampleOutOfProcRdpPlugin/blob/main/SamplePluginMsix/README.md).

### What do the DS clients have to do?

At a high level, it's the DS client's responsibility to

1. Discover and load the DS plugins into memory.
2. Implement client-side interfaces like `IWTSWindowInfoService`.

Once, the DS client process is launched, it should have the code to,

1. Discover the plugins using `AppExtensionCatalog::Open("com.microsoft.rdp.plugin.wtsplugin")`. For more information, see [app extensions documentation](/en-us/uwp/api/windows.applicationmodel.appextensions.appextensioncatalog.open).
2. Get the COM class id of the discovered plugins.
3. Create the plugin factory's COM object using [CoCreateInstance](/en-us/windows/win32/api/combaseapi/nf-combaseapi-cocreateinstance) Create the actual plugin by using the plugin factory's `CreatePluginAPI` (defined in the DS plugin itself).

### What does the DS server application have to do to send/receive data?

The server application can use the [WTSVirtualChannelOpenEx](/en-us/windows/win32/api/wtsapi32/nf-wtsapi32-wtsvirtualchannelopenex) API to open a dynamic virtual channel to the DS plugin running in the client machine by passing the `WTS_CHANNEL_OPTION_DYNAMIC` flag. This API opens a duplex channel between the DS client and server application.

It can then write data to the virtual channel using the [WTSVirtualChannelWrite](/en-us/windows/win32/api/wtsapi32/nf-wtsapi32-wtsvirtualchannelwrite) API and similarly read data from the channel using the [WTSVirtualChannelRead](/en-us/windows/win32/api/wtsapi32/nf-wtsapi32-wtsvirtualchannelread) API. The prerequisites of opening this dynamic virtual channel are:

1. A DS connection must exist between the DS client and server
2. The DS plugin must already be loaded in the client machine

## Technologies that are used/good to know

Since creating and using DS plugins in an out-of-process manner requires the knowledge of several technologies, it's better to have some basic understanding of these before proceeding with the actual DS plugin development and usage.

### [MSIX](/en-us/windows/msix/overview)

MSIX is a modern Windows application packaging format introduced by Microsoft to replace traditional EXE, MSI, and AppX installers.

### [AppContainer](/en-us/windows/msix/msix-container)

A runtime security sandbox that isolates the running application in it from the rest of the system, preventing unauthorized access to resources, sensitive data, and other processes.

### [Package Identity](/en-us/windows/apps/desktop/modernize/package-identity-overview)

A unique identifier assigned to the AppContainer application that allows Windows to enforce security policies, resource access controls, and application isolation. Windows container technology uses this identity as a primary key to identify which application has what resource access.

### [App Isolation](/en-us/windows/win32/secauthz/app-isolation-overview)

1. AppContainers + tools that allow for easy development. Windows provides tools like [Application Capability Profiler](/en-us/windows/win32/secauthz/app-isolation-capability-profiler) which automatically tells the [capabilities of application](/en-us/windows/uwp/packaging/app-capability-declarations) instead of manually finding them by looking at the code.
2. Provides [COM](/en-us/windows/win32/com/component-object-model--com--portal) capabilities within the application which lets application authors declare their COM classes to be consumed by other applications providing seamless interop.

### [App Extensions](/en-us/windows/msix/desktop/extend-overview)

App Extension are similar to plugins which allow developers to extend the functionalities of an existing application.

### [Component Object Model](/en-us/windows/win32/com/component-object-model--com--portal)

Applications can expose interfaces in a platform independent manner without having to expose the "how's" of the functionality. The DS plugins interact with the DS client using this model by exposing interfaces.

### DS channel

A DS channel is a logical communication stream between the DS plugin and the DS server (like Remote Desktop Services Host). It allows custom data to be sent back and forth alongside the regular DS session—separate from screen, keyboard, or mouse data.

### [Dynamic Virtual Channels](/en-us/windows/win32/termserv/dynamic-virtual-channels)

Static (traditional) Virtual Channels allow lossless communication between client and server components over the main DS data connection. Dynamic Virtual Channels are an improved version, but the core functionality is the same.

### [Fast Rundown](/en-us/windows/win32/api/objidl/nn-objidl-ifastrundown)

COM Fast Rundown is a setting in COM server registration (search for `COMGLB_FAST_RUNDOWN` [here](/en-us/windows/win32/api/objidl/nn-objidl-iglobaloptions)) that tells Windows how to handle the lifetime of an out-of-process COM server. Specifically, it can speed up COM shutdown behavior by allowing the COM runtime to aggressively terminate the server when no more clients are connected. It can still take up to 10 seconds.

### [Marshalling/unmarshalling](/en-us/windows/win32/com/inter-object-communication)

A mechanism used for transferring data/COM objects during an out-of-process communication between COM client and the COM server across address spaces, such as between different processes.
