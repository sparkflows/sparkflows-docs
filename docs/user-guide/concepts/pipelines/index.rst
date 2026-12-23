Pipeline
========

A pipeline runs workflows in the order you set.

Pipeline List
-------------

Open a project and click **Pipelines** in the left menu. The **Pipelines** tab lists the pipelines in the project.

   .. figure:: ../../../_assets/user-guide/fire-concepts/pipeline/pipeline-tab.png
      :alt: Pipelines tab of a project with two pipelines and the Run, view, edit and delete buttons in each row
      :width: 100%

Creating a Pipeline
--------------------

Each project can have pipelines. Click **Create** on the **Pipelines** tab to open the pipeline editor.

Below is an example pipeline with three workflows.

   .. figure:: ../../../_assets/user-guide/pipeline/create-pipeline-new.png
      :alt: Pipeline editor with three Workflow nodes on the canvas
      :width: 100%

Each workflow in a pipeline is a **Workflow** node. Double-click a node to open its settings. Pick the workflow to run in **Workflow**, and choose when it runs in **Trigger Rule**. You can also add **Spark Conf**, **Notes** and **Parameters**.

   .. figure:: ../../../_assets/user-guide/pipeline/pipeline-workflow-node.png
      :alt: Workflow node settings with the Workflow, Spark Conf, Trigger Rule, Notes and Parameters fields
      :width: 100%

Executing a Pipeline
--------------------

You run a pipeline much like a workflow. When an Airflow server is set up, Sparkflows sends the pipeline run to Airflow.

On the **Pipelines** tab, click **Run** in the row of the pipeline. The **Execute Pipeline** page opens.

   .. figure:: ../../../_assets/user-guide/pipeline-execute-new.png
      :alt: Execute Pipeline page with the overall progress, the node queue, the core configuration and the Execute button
      :width: 100%

Click **Execute** to start the run.

Pipeline Execution
------------------

After you run a pipeline, you can find the run on the **Executions** tab of the **Pipelines** page.

   .. figure:: ../../../_assets/user-guide/pipeline/pipeline-execution-new.png
      :alt: Executions tab of the Pipelines page with the search box, the All Executions filter and the refresh button
      :width: 100%
