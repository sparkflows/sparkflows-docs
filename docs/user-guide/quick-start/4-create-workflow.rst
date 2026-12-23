Step 4 : Create Workflow
========================

A workflow is a chain of steps, called nodes. It reads your data, changes it, and shows or saves the result. In this step you build a small workflow that reads the Housing dataset, keeps the houses that cost more than 60,000, and shows the first rows.

Open the Workflows page
-----------------------

#. Open your project.
#. Click **Workflows** in the left sidebar. The page lists the workflows of the project.

.. figure:: ../../_assets/tutorials/quickstart/Create-Workflows/CreateWorkflow-1.png
   :alt: The Workflows page of a project, with the Create Workflows button and a Run button on each workflow
   :width: 100%

Create an empty workflow
------------------------

#. Click **Create Workflows**.
#. The **Create Workflows / Tools** window opens. Pick the kind of workflow:

   * **Spark Workflows**: process and analyze data with Spark.
   * **PySpark Workflows**: Spark workflows that run Python code.
   * **Polars Workflows / Tools**: fast workflows for data that fits on one machine. Agents can also use them as tools.
   * **Create Workflows From Template**: start from a ready-made workflow.

   In this example, we pick **Spark Workflows**.

   .. figure:: ../../_assets/tutorials/quickstart/Create-Workflows/CreateWorkflow-2.png
      :alt: The Create Workflows / Tools window with Spark, PySpark, Polars and template options
      :width: 65%

#. The workflow editor opens. At the top, type a **Name**, such as *Housing-Analysis*, and pick a **Category**, such as *Real estate*. Categories help you group your workflows.

Add and connect nodes
---------------------

#. Click **Add Nodes** to open the list of nodes. The **All Nodes** tab has every node, grouped by type. The **Datasets** tab has the datasets of your project. To find a node by name, type in **Search Nodes**.
#. Drag the **Housing** dataset from the **Datasets** tab onto the canvas.
#. Drag a **Row Filter** node and a **Print First N Rows** node onto the canvas.
#. Connect the nodes. Drag from the small grey square on the right side of a node to the next node. A line appears between them.

   .. figure:: ../../_assets/tutorials/quickstart/Create-Workflows/CreateWorkflow-3.png
      :alt: The workflow editor with the Housing, Row Filter and Print First N Rows nodes connected
      :width: 100%

#. Double-click a node to open its settings. For **Row Filter**, type the rows to keep in **Conditional Expression**, such as ``price > 60000``. The **INPUT** list on the left shows the columns you can use. Click **Save** in the window to keep the settings.

   .. figure:: ../../_assets/tutorials/quickstart/Create-Workflows/CreateWorkflow-4.png
      :alt: The Row Filter settings window with the condition price > 60000
      :width: 100%

Save the workflow
-----------------

Click **Save** at the top of the editor. Each time you save, Sparkflows saves a new version of the workflow.

Next, run the workflow in :doc:`5-execute-workflow`.
