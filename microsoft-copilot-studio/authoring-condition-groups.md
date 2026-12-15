---
source: https://learn.microsoft.com/microsoft-copilot-studio/authoring-condition-groups
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "koS1PJN+UdQ1EQqbxgXlAuZpIv0="
last_modified: Fri, 04 Dec 2026 11:27:25 GMT
learn_updated_at: 2026-10-07T01:04:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-copilot-studio/authoring-condition-groups
sha256: 1840be7a78c0fb00816a5a7f0f62a6f560607a80cb4d0970a704871fdb4d6d86
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Add condition groups - Microsoft Copilot Studio

Note

This article describes features used in agents or agent flows powered by the [standard harness](harnesses-overview#standard-harness).

Condition groups let you author and manage multiple conditions in a single node. Existing [condition behavior](authoring-using-conditions) is unchanged, existing [voice agent](voice-basic-overview) flows continue to work as before, and you can adopt condition groups only where needed. Traditional conditional authoring often required separate condition nodes for each condition. This style of conditional authoring made topic flows harder to review, troubleshoot, and maintain.

Condition groups let you manage conditions for [Message](authoring-send-message) nodes, [Question](authoring-ask-a-question) nodes, or [prompts](prompt-node-workflow) in one place. They support both table view and graph view.

- Manage related conditions in one place
- Reduce branching in topic flows
- Switch between table view and graph view for easier editing and visualization

## Create a condition group

1. Open a topic.
2. Select **Add node** &gt; **Advanced** &gt; **Add a condition group**.

    ![Screenshot of the Advanced menu with Add a condition group option highlighted.](media/authoring-condition-groups/advanced-tab-add-condition-group-option.png)
3. After you add the node, a **Condition group** node appears on the canvas.

    ![Screenshot of a Condition group node on the canvas with edit and more options icons.](media/authoring-condition-groups/condition-group-node-canvas.png)

## Condition group views

Use these steps to switch an existing condition group to **Table view** by updating the condition group ID in the [code editor](authoring-create-edit-topics#edit-topics-by-using-the-code-editor).

### Table view

Displays conditions in a structured table and is optimized for editing multiple conditions. When in **Table view** mode, you can reorder the conditions using drag and drop.

![Screenshot of condition group in table view with Condition, Tools, and Transition columns.](media/authoring-condition-groups/condition-group-table-view-canvas.png)

### Graph view

Select **View** &gt; **Graph** to display a branching layout similar to traditional condition nodes. Changing the view doesn't affect behavior.

![Screenshot of graph view showing a condition group with Enter, Condition, and All other conditions branches.](media/authoring-condition-groups/condition-group-graph-view-condition-node.png)

## Convert existing conditions (manual edit)

![Screenshot of a condition group graph view with three Condition branches for big, small, and medium, plus an All other conditions branch.](media/authoring-condition-groups/condition-group-graph-view-multiple-conditions.png)

1. Open the topic in the code editor.
2. Locate the condition group ID.

    ![Screenshot of the code editor showing a ConditionGroup with the `id` conditionGroup_HnxsWS highlighted.](media/authoring-condition-groups/condition-group-id-code-editor.png)
3. Append `_tv` to the ID, save, and close the code editor.

    ![Screenshot of YAML code editor with condition group ID 'conditionGroup_HnxsWS_tv' highlighted in a pink box.](media/authoring-condition-groups/condition-group-id-code-editor-view.png)

    Condition grouping appears in **Table view** after the change.

    ![Screenshot of a workflow node labeled ConditionGroupSize with add buttons.](media/authoring-condition-groups/condition-group-size-table-view.png)

    ![Screenshot of ConditionGroupSize editor showing condition group node in table view with three Var1 choice conditions.](media/authoring-condition-groups/condition-group-node-table-view.png)
