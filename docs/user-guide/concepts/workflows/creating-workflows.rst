Creating Workflows
------------------

A workflow is a chain of nodes. Each node does one job, such as reading a dataset, filtering rows or training a model. You build a workflow in the workflow editor by adding nodes and connecting them. Then you save it and run it.

Step 1 : Create a New Workflow
==============================

#. Open your project and click **Workflows** in the left sidebar.
#. Click **Create Workflows**.
#. In the **Create Workflows / Tools** window, pick the kind of workflow, such as **Spark Workflows** or **PySpark Workflows**.

   .. figure:: ../../../_assets/tutorials/quickstart/Create-Workflows/CreateWorkflow-2.png
      :alt: The Create Workflows / Tools window with Spark, PySpark, Polars and template options
      :width: 65%

#. The workflow editor opens. Type a **Name** and pick a **Category** at the top.

Step 2 : Add Nodes to the Workflow
==================================

* The left side of the editor lists the nodes. The **All Nodes** tab has every node, grouped by type. The **Datasets** tab has the datasets of your project.
* To find a node by name, type in **Search Nodes**.
* Click a node or drag it to add it to the canvas.
* Double-click a node on the canvas to open its settings.

  .. figure:: ../../../_assets/tutorials/quickstart/Create-Workflows/CreateWorkflow-3.png
     :alt: The workflow editor with the Housing, Row Filter and Print First N Rows nodes connected
     :width: 100%

Step 3 : Connect and Remove Edges
=================================

* To connect two nodes, drag from the small grey square on the right side of a node to the next node. A line, called an edge, appears between them.
* To remove an edge, click the number on the edge and click **Delete**.

  .. figure:: ../../../_assets/user-guide/workflow/Creating-Workflow/DeleteEdge.png
     :alt: The Delete option shown after clicking the number on an edge
     :width: 60%

Step 4 : Save the Workflow
==========================

* Click **Save** at the top of the editor.
* To keep the old version as it is and save your changes as a new one, click the arrow next to **Save** and pick **Save New Version**.
* **Validate** in the same list checks the workflow for errors.
* To add a description, click **Add Parameters**. The same window is used to add parameters. See :doc:`passing-parameters-to-workflows`.

  .. figure:: ../../../_assets/user-guide/workflow/Creating-Workflow/SaveWF.png
     :alt: The Save button with its list open, showing Save New Version and Validate
     :width: 60%

Step 5 : View Workflows
=======================

* Click **Workflows** in the left sidebar of the project. The page lists all the workflows of the project.

  .. figure:: ../../../_assets/tutorials/quickstart/Create-Workflows/CreateWorkflow-1.png
     :alt: The Workflows page of a project with the list of workflows
     :width: 100%
