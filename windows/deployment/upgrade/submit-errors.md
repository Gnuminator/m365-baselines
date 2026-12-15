---
source: https://learn.microsoft.com/windows/deployment/upgrade/submit-errors
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "dg86YVFtZTnVjpMo51IJT6e/224="
last_modified: Fri, 04 Dec 2026 09:40:39 GMT
learn_updated_at: 2025-06-04T22:40:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/deployment/upgrade/submit-errors
sha256: 0042b82e4aef8f8c351e3fc0dd93409fd41021957ef4c610da12be2a291b2eb0
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Submit Windows upgrade errors using Feedback Hub

Note

This article is a 100 level article (basic).

See [Resolve Windows upgrade errors](resolve-windows-upgrade-errors) for a full list of articles in this section.

This article describes how to submit problems with a Windows upgrade to Microsoft using the Windows Feedback Hub.

## About the Feedback Hub

The Feedback Hub app allows reporting to Microsoft of any problems encountered while using Windows. It also allows sending suggestions to Microsoft on how to improve the Windows experience. Previously, the Feedback Hub could only be used through the Windows Insider Program. Now anyone can use this tool. The Feedback Hub app can be downloaded from the [Microsoft Store](https://www.microsoft.com/store/p/feedback-hub/9nblggh4r32n?SilentAuth=1&amp;wa=wsignin1.0).

The Feedback Hub requires a [currently supported version of Windows](/en-us/windows/release-health/supported-versions-windows-client). The Feedback Hub can be used to submit information to Microsoft if problems are encountered while upgrading Windows. If upgrading between [currently supported version of Windows](/en-us/windows/release-health/supported-versions-windows-client), the Feedback Hub automatically collects log files. For out of support operating systems before Windows 10 that don't support the Feedback Hub, the log files must be manually collected. The log files can then be attached to the feedback item using a device that is running a [currently supported version of Windows](/en-us/windows/release-health/supported-versions-windows-client) that supports the Feedback Hub.

## Submit feedback

To submit feedback about a failed Windows upgrade, open the [Feedback Hub](feedback-hub://?referrer=resolveUpgradeErrorsPage&amp;tabid=2&amp;contextid=81&amp;newFeedback=true&amp;feedbackType=2&amp;topic=submit-errors.md).

In the Feedback Hub, fill out all of the sections with as much detail as possible:

1. **Enter your feedback**
2. **Choose a category**
3. **Find similar feedback** - this section doesn't have anything to fill out, but it is important to check for similar feedback items. If a similar feedback item is found, select it and then select the **Next** button. This allows Microsoft to see how many people are affected by the same issue.
4. **Add more details**

Recommended information that can be included under the **Add more details** section include:

- When did the failure occur?
    - Were there any reboots?
    - How many times did the system reboot?
- How did the upgrade fail?
    - Were any error codes visible?
    - Did the computer fail to a blue screen?
    - Did the computer automatically rollback or did it hang, requiring the computer to be power cycled before it rolled back?
- What type of security software is installed?
- Is the computer up to date with latest drivers and firmware?
- Are there any external devices connected?

Using the **Attach a screenshot** and **Attach a file** options allows screenshots or files to be included as part of the feedback item. Attachments and screenshots are optional, but can be helpful when diagnosing the upgrade issue. For example, log files can be included as attachments to the feedback item. The location of the Windows upgrade log files is described in the article [Windows Setup log files and event logs](/en-us/windows-hardware/manufacture/desktop/windows-setup-log-files-and-event-logs).

Finally the **Recreate my problem** option can be used to potentially send additional data and logs for Microsoft to evaluate.

Once all the feedback items are completed, select the **Submit** button to send the feedback. Microsoft receives the feedback and begins analyzing the issue. The submitted feedback can be checked on periodically to see what solutions are provided.

## Link to the feedback

After the feedback is submitted, additional information and items can be added to the feedback item. To do so:

1. Open the [Feedback Hub](feedback-hub:).
2. At the top of the Feedback Hub, select **My feedback**.
3. Select the feedback item that was submitted.
4. Select **Share**.
5. Copy and then use the short link that is displayed.

![Share example.](../images/share.jpg)
