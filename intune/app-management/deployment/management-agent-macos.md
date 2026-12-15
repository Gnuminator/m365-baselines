---
source: https://learn.microsoft.com/intune/app-management/deployment/management-agent-macos
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "4i+keEJRh1NWHjuyvYfGVcuu2/8="
last_modified: Fri, 04 Dec 2026 06:41:15 GMT
learn_updated_at: 2026-11-12T23:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/intune/app-management/deployment/management-agent-macos
sha256: e30399384670427beb301c4345bdb49606a7d8af122a2d6076440cc7e61fa684
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Understanding Microsoft Intune Management Agent for macOS - Microsoft Intune

## Why is the agent required?

The Microsoft Intune management agent is necessary to be installed on managed macOS devices in order to enable advanced device management capabilities that aren't supported by the native macOS operating system.

## How is the agent installed?

The agent is automatically and silently installed on Intune-managed macOS devices that you assign at least one shell script to in [Microsoft Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431). The agent is installed at `/Library/Intune/Microsoft Intune Agent.app` when applicable and doesn't appear in **Finder** &gt; **Applications** on macOS devices. The agent appears as `IntuneMdmAgent` in **Activity Monitor** when running on macOS devices.

## What does the agent do?

- The agent silently authenticates with Intune services before checking in to receive assigned shell scripts for the macOS device.
- The agent receives assigned shell scripts and runs the scripts based on the configured schedule, retry attempts, notification settings, and other settings set by the admin.
- The agent checks for new or updated scripts with Intune services usually every 8 hours. This check-in process is independent of the MDM check-in.

## How can I manually initiate an agent check-in from a Mac?

On a managed Mac that has the agent installed, open **Company Portal**, select the local device, select **Check status**. This initiates an MDM check-in as well as an agent check-in.

Note

The **Sync** action for devices in Microsoft Intune admin center initiates an MDM check-in and does not force an agent check-in.

## When is the agent removed?

There are several conditions that can cause the agent to be removed from the device such as:

- Shell scripts are no longer assigned to the device.
- The macOS device is no longer managed.
- The agent is in an irrecoverable state for more than 24 hours (device-awake time).

## Why are scripts running even though the Mac is no longer managed?

When a Mac with assigned scripts is no longer managed, the agent isn't removed immediately. The agent detects that the Mac isn't managed at the next agent check-in (usually every 8 hours) and cancels scheduled script-runs. So, any locally stored scripts scheduled to run more frequently than the next scheduled agent check-in will run. When the agent is unable to check in, it retries checking in for up to 24 hours (device-awake time) and then removes itself from the Mac.

## How to turn off usage data sent to Microsoft for shell scripts?

To turn off usage data sent to Microsoft from the Intune management agent, open Company Portal, point to **Menu**, select **Preferences**, and then clear the **allow Microsoft to collect usage data** checkbox. This turns off usage data sent for both the agent and Company Portal.
