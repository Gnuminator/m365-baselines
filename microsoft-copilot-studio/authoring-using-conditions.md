---
source: https://learn.microsoft.com/microsoft-copilot-studio/authoring-using-conditions
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "FX6f25Sik10XyLYLEL7Ik4SORFY="
last_modified: Fri, 04 Dec 2026 04:52:14 GMT
learn_updated_at: 2026-08-19T19:03:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-copilot-studio/authoring-using-conditions
sha256: 9fb9d3084c120102cfcd8bbd9ac5284ceb08076cff714b7b44572206f9d0db9b
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Add conditions to topics - Microsoft Copilot Studio

Note

This article describes features used in agents or agent flows powered by the [standard harness](harnesses-overview#standard-harness).

You can use **Condition** nodes to add branches in your topic, comparing the value of one variable to that of another variable or to a specific value. For example, if the value of `isClubMember` is `True`, then the topic offers a discount; otherwise, the topic presents the standard item price.

Tip

Rename nodes to make them easier to identify. Select the node's name field to update the name directly, or select the three dots (**…**) of the node and select **Rename** from the menu. You can also rename nodes in the [code editor](authoring-create-edit-topics#edit-topics-by-using-the-code-editor).

It's not possible to rename **Trigger** nodes and **Go to step** nodes.

Node names can be up to 500 characters in length.

## Prerequisites

- [Create and edit topics](authoring-create-edit-topics)

## Add a condition

1. Open the desired topic.
2. Select the **Add node** icon ![](media/authoring-condition-node/icon-add-node-20px.png) under the node after which you want to add a condition, and then select **Add a condition**.

    This action adds two branches to your topic. One branch starts with a **Condition** node and defines the conversation path for when the condition is true. The other branch starts with an **All Other Conditions** node and defines the path for when the condition is false.

    ![Screenshot showing a new condition with its Condition branch and the All Other Conditions branch.](media/authoring-condition-node/authoring-condition-node-new-condition.png)

    To build your condition in the **Condition** branch, you must select a variable, a logical operator, and a value.
3. Select **Select a variable** and select the variable to compare.

    The logical operators available depend on the type of the variable you selected. For example, **is equal to** is selected by default, and it's available for all variable types. The operator **is greater than** is available for number types, but not for string types.
4. Select a different operator if needed.
5. Select or enter a value to compare with your variable.

    The value or variable to compare must be of a compatible type, based on the variable and the operator. Some operators, such as **is Blank** or **is not Blank**, don't require you to add a comparison value.

    For simple types, such as text or number, you can type a literal value. Select the **Select variable** icon (**&gt;**) to select a variable or use a Power Fx formula.
6. Select **New condition** if you need to add more criteria to your condition. Select **And** to make the criteria cumulative, or select **Or** to make them exclusive of one another.

    ![Screenshot showing a Condition branch with the Or operator.](media/authoring-condition-node/authoring-condition-node-or-condition.png)

Note

While configuring a condition that compares a string to a different data type, if you encounter a mismatch between the first variable and the comparison value, an error message noting the type comparison and the **Fix type mismatch** button appears. Select the button to have Copilot Studio automatically generate a [Power Fx formula](advanced-power-fx#common-power-fx-formulas) that resolves the mismatch.

## Add more Condition branches

Initially, a condition has two branches: a **Condition** branch for when the condition is true (that is, the *if* statement), and the **All Other Conditions** branch for when it's false (the *else* statement). You can add as many **Condition** branches (for any *else if* statements) as you need. Each condition is evaluated in order. The first branch with a condition that evaluates to true is followed. If all conditions evaluate to false, the **All Other Conditions** branch is followed.

For example, you might have a number variable and want three branches for the following cases:

- *If* the number is less than 10
- *Else if* the number is greater than 50
- *Else*—that is, when the number is between 10 and 50

To add another **Condition** branch, select the **Add node** icon ![](media/authoring-condition-node/icon-add-node-20px.png)*above* your condition, and select **Add a condition**.

[![Screenshot showing a condition with multiple branches with the Add node icon above the condition highlighted.](media/authoring-condition-node/authoring-condition-node-multiple-conditions.png)](media/authoring-condition-node/authoring-condition-node-multiple-conditions.png#lightbox)

Selecting the **Add node** icon ![](media/authoring-condition-node/icon-add-node-20px.png)*below* a condition adds an entire new condition (with a **Condition** node and an **All Other Conditions** node), not a new condition branch.

### Insert a new condition to a group of conditions

You can insert a new condition into a group of conditions.

1. Select the three dots (**…**) of the **Condition** node, and then select **Insert new condition**.

    ![Screenshot highlighting the Insert new condition menu item.](media/authoring-condition-node/authoring-condition-node-insert-new-condition-menu.png)
2. The new condition is inserted to the right of the previously selected condition.

    ![Screenshot displaying the newly inserted condition.](media/authoring-condition-node/authoring-condition-node-insert-new-condition.png)

Note

You can't insert a new condition to the right of an **All Other Conditions** branch. It must remain as the last condition item on the right of the condition branch.

## Organize conditions

For more complex condition structures, you can reorder conditions within the same condition group.

1. Select the three dots (**…**) of the **Condition** node, and then select **Reorder condition**.

    ![Screenshot highlighting the Reorder condition menu item.](media/authoring-condition-node/authoring-condition-node-reorder-condition-menu.png)
2. The **Select destination position** message is displayed. Select the condition node that you want to swap positions with.

    ![Screenshot highlighting the Select destination position notification message.](media/authoring-condition-node/authoring-condition-node-reorder-condition-select-destination.png)
3. The condition node is now in its new position within the group.

    ![Screenshot showing the location of a reordered condition node.](media/authoring-condition-node/authoring-condition-node-reorder-condition-reordered-conditions.png)

Note

- You can't move a condition to the right of an **All Other Conditions** branch. It must remain as the last condition item on the right of the condition branch.
- You can only reorder conditions in the same condition group.

## Use Power Fx to define a condition

The default condition editor is good for most scenarios. If you need more flexibility, use Power Fx in a **Condition** branch.

1. Select the three dots (**…**) of the **Condition** node, and then select **Change to formula**.

    ![Screenshot showing how to switch to the Power Fx condition editor.](media/authoring-condition-node/authoring-condition-node-change-to-formula.png)

    The node switches to the formula editor control. If you defined a condition earlier, the formula behind that condition is shown in the formula editor.
2. To change the formula, select the **Select variable** icon (**&gt;**) to open the Power Fx formula editor. The formula you enter here must return a Boolean (true or false) value.

Learn how to [create expressions using Power Fx](advanced-power-fx).

To switch back to the simple condition editor, select the three dots (**…**) of the **Condition** node, and then select **Reset node**.

## Related information

- [Add condition groups](authoring-condition-groups) — Author and manage multiple conditions in a single node, with table or graph views.
