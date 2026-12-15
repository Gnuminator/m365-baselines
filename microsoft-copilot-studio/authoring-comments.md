---
source: https://learn.microsoft.com/microsoft-copilot-studio/authoring-comments
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "6oDvz1hWILdhoaFDaOkuGE23EGs="
last_modified: Fri, 04 Dec 2026 11:27:30 GMT
learn_updated_at: 2026-08-19T19:03:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-copilot-studio/authoring-comments
sha256: 9425fd13834d9c80983bd1f154a8be24af6e2c4a6a42f044f0f5174ef2bc413a
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Create and reply to comments in topics - Microsoft Copilot Studio

Note

This article describes features used in agents or agent flows powered by the [standard harness](harnesses-overview#standard-harness).

Comments are notes that are associated with items in your agent. Use comments to help your team collaborate on the agent design and provide feedback, or provide additional information on implementation details of your agent.

In Copilot Studio, you can attach comments to topics and to individual nodes within topics. The comments are stored in a Dataverse table in the default solution.

Replying to a comment creates a comment thread. In a thread, you can discuss a specific issue and prevent confusion from other unrelated comments. You can delete a thread when it's no longer relevant, or mark it as resolved.

Note

- Comments aren't exported when you [export an agent](authoring-solutions-import-export).
- You can't @mention other agent makers in a comment.
- New comments in a topic become visible to [makers who are editing the same topic](admin-share-bots#collaborate-on-agents) when they refresh the page. The topic doesn't need to be saved for new comments to show.

## Manage comments

The **Comments** pane lets you create new comment threads, resolve or delete comment threads, and add or delete individual comments. To open the pane for a topic, select **Comments** on the top menu bar.

Comment threads can be created at both the topic level and for individual nodes within the topic.

Both types of comment threads are shown in the **Comments** pane. Topic-level topics are displayed first, in the order they were created. Node-level topics are displayed in the order of where the node appears in the topic.

Selecting a node-level comment thread moves the authoring canvas to the associated node and highlight it.

Selecting a topic-level comment thread moves the authoring canvas to the last selected node.

### Create a topic-level comment thread

To create a new topic-level comment thread, open the **Comments** pane and select **New**.

Enter your comment and select **Post comment** at the bottom of the comment entry field. You can also press **Ctrl+Enter** to post the comment.

### Create a node-level comment thread

To create a new node-level comment thread, select the three dots (**…**) of the node, and then select **New comment**.

Enter your comment and select the **Post comment** icon. You can also press **Ctrl+Enter** to post the comment.

A comment icon appears next to a node that has comments. You can select the icon to open the **Comments** pane and go to the first comment for that node.

### Edit, delete, and resolve comment threads

Select the three dots (**…**) at the top of a comment thread to edit its initial comment, delete the entire thread, or resolve the entire thread.

- Editing a comment in a thread doesn't affect other comments in the thread.
- Deleting a thread removes it completely. You can't restore deleted comments or threads.
- Resolving a thread marks it with the label **Resolved**. To reopen a resolved thread, select the **Reopen** icon ![](media/authoring-comments/icon-reopen-20px.png) at the top of the thread. Reopening a thread lets you add more comments.

### Edit and delete individual comments

To edit or delete a comment, select the three dots (**…**) at the top of the comment, next to your name.

You can only edit or delete comments that you created.

Deleting a comment removes it completely from its thread. You can't restore deleted comments.
