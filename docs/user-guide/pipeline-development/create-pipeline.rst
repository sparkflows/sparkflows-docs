Create Pipeline
===============

A pipeline runs a set of workflows in the order you choose. This page shows how to build one and save it.

Open the Pipelines page
-----------------------

#. Open your project.
#. Click **Pipelines** in the left sidebar.

The **Pipelines** tab lists all pipelines in the project. You can filter them by category with the buttons above the list.

.. figure:: ../../_assets/user-guide/pipeline/create-pipeline/pipelines-tab.png
   :alt: The Pipelines tab of a project, with the Create button and a list of pipelines
   :width: 100%

Start a new pipeline
--------------------

Click **Create**. The pipeline editor opens with an empty canvas. The node list on the left shows the nodes you can use, grouped in folders such as **Workflow**, **Documentation** and **TriggerNextPipeline**.

.. figure:: ../../_assets/user-guide/pipeline/create-pipeline/new-pipeline.png
   :alt: The empty pipeline editor with the Name and Category fields at the top and the node list on the left
   :width: 100%

Add nodes
---------

#. Open the **Workflow** folder in the node list.
#. Drag the **Workflow** node onto the canvas. Add one Workflow node for each workflow you want to run.
#. Double-click a node to open its settings.
#. In **Workflow**, pick the workflow the node should run. You can also change the **Trigger Rule** and add **Notes** or **Parameters**.
#. Click **Save** at the bottom of the settings window.

.. figure:: ../../_assets/user-guide/pipeline/create-pipeline/workflow-node-settings.png
   :alt: The settings of a Workflow node with the Workflow, Spark Conf, Trigger Rule and Notes fields
   :width: 100%

To set the order, drag from the small handle on the right side of a node to the next node. An arrow joins the two nodes. The second node runs after the first one.

.. figure:: ../../_assets/user-guide/pipeline/create-pipeline/add-nodes.png
   :alt: Three Workflow nodes joined by arrows on the pipeline canvas
   :width: 100%

Name the pipeline
-----------------

At the top of the editor, type a **Name** for the pipeline. Then type or pick a **Category** to group it with other pipelines.

.. note:: A pipeline name cannot contain hyphens. Use underscores instead, such as *Docs_Pipeline_Build*.

.. figure:: ../../_assets/user-guide/pipeline/create-pipeline/add-details.png
   :alt: The Name and Category fields filled in at the top of the pipeline editor
   :width: 100%

Save the pipeline
-----------------

Click **Save**. A message tells you the pipeline was saved, and the pipeline now shows in the list on the **Pipelines** tab.

To save a copy as a new version, click the arrow next to **Save** and choose **Save As Version**.

.. figure:: ../../_assets/user-guide/pipeline/create-pipeline/save-pipeline.png
   :alt: The saved pipeline in the editor with its name, category and three connected Workflow nodes
   :width: 100%
