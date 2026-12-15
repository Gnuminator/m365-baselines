---
source: https://learn.microsoft.com/windows/client-management/client-tools/windows-version-search
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "exAoqqqqoRzIuxTNNxO5ozlWvjs="
last_modified: Fri, 04 Dec 2026 12:22:26 GMT
learn_updated_at: 2026-08-24T14:44:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/client-management/client-tools/windows-version-search
sha256: 48160e1a202cf51e1d3ec3e8c07a37894b2ed8122fee0aab05875162eae955c9
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# What version of Windows am I running?

The [Long-Term Servicing Channel](/en-us/windows/deployment/update/waas-overview#servicing-channels) (LTSC, formerly LTSB) build of Windows doesn't contain many in-box applications, such as Microsoft Edge, Microsoft Store, Cortana (you do have some limited search capabilities), Microsoft Mail, Calendar, OneNote, Weather, News, Sports, Money, Photos, Camera, Music, and Clock. It's important to remember that the LTSC model is primarily for specialized devices.

In the [General Availability Channel](/en-us/windows/deployment/update/waas-overview#servicing-channels), you can set feature updates as soon as Microsoft releases them. This servicing model is ideal for pilot deployments and to test Windows feature updates and for users like developers who need to work with the latest features immediately. Once you've tested the latest release, you can choose when to roll it out broadly in your deployment.

To determine if your device is enrolled in the Long-Term Servicing Channel or the General Availability Channel, you need to know what version of Windows you're running. There are a few ways to figure this out. Each method provides a different set of details, so it's useful to learn about all of them.

## System Properties

Select **Start** &gt; **Settings** &gt; **System**, then select **About**. You then see **Edition**, **Version**, and **OS Build** information.

## Using Keyword Search

You can type the following in the search bar and press **ENTER** to see version details for your device.

- **"winver"**:

    ![screenshot of the About Windows display text.](images/winver.png)
- **"msinfo"** or **"msinfo32"** to open **System Information**:

    ![screenshot of the System Information display text.](images/msinfo32.png)

Tip

You can also use `winver` or `msinfo32` commands at the command prompt.

## Using Command Prompt or PowerShell

- At the PowerShell or Command Prompt, type `systeminfo | findstr /B /C:"OS Name" /B /C:"OS Version"` and then press **ENTER**

    ![screenshot of system information display text.](images/refcmd.png)
- At the PowerShell or Command Prompt, type `slmgr /dlv`, and then press ENTER. The /dlv command displays the detailed licensing information. Notice the output displays "EnterpriseS" as seen in the following image:

    ![screenshot of software licensing manager.](images/slmgr-dlv.png)
