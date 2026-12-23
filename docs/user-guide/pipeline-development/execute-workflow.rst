Execute Workflow
================

The **Execute Workflow** node lets one workflow start another workflow. You can use it to link workflows so they run one after the other.

Overview
--------

The **Execute Workflow** node asks Sparkflows to run the workflow you pick. That workflow must be in the same project. It runs as the user who ran the first workflow. You can also pass parameters to it.

Add the Node
------------

#. Create a new workflow or open an existing one.

#. In the node list on the left, search for **Execute Workflow**. You find it under **Data-Preparation** > **Control-Structures**.

#. Drag the node onto the canvas and double-click it to open its settings.

#. Fill in the settings:

   .. list-table::
      :widths: 10 20
      :header-rows: 1

      * - Field
        - What to enter
      * - Workflow
        - Pick the workflow to run.
      * - IsEnabled
        - Keep it at **true** to run the selected workflow. Set it to **false** to skip it.
      * - Parameter Name and Parameter Value
        - Click **+** to add a row for each workflow parameter you want to pass, then type its name and value.

   .. figure:: ../../_assets/user-guide/wfe_node/execute-workflow-node.png
      :alt: Execute Workflow node settings with the Workflow picker set to Housing-Analysis, IsEnabled set to true and one empty parameter row
      :width: 100%

Run the Workflow
----------------

When the node is set up, save and run the workflow.

Then open the workflow's execution page. The workflow you picked in the **Execute Workflow** node runs too, and you can see its results in its own tab. If you passed parameters, the results show the values you passed.

.. note:: Make the **Execute Workflow** node the last node in the workflow.
