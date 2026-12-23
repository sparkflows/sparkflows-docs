Execute Pipeline
==================

You can run a pipeline from the pipeline list or from the pipeline page. When an Airflow server is set up, Sparkflows sends the pipeline to Airflow, which runs it. When Airflow is not set up, the pipeline runs the same way a workflow does.

Open the Pipeline List
----------------------

#. Open your project and click **Pipelines** in the left menu.

   The **Pipelines** tab lists all the pipelines in the project.

   .. figure:: ../../_assets/user-guide/fire-concepts/pipeline/pipeline-tab.png
      :alt: Pipelines tab of a project with two pipelines and the Run, view, edit and delete buttons in each row
      :width: 100%

Run the Pipeline
----------------

#. Click **Run** in the row of the pipeline you want to run. You can also open the pipeline and click **Execute**.

   The **Execute Pipeline** page opens. It shows the pipeline's progress, the **Node Queue** with each workflow in the pipeline, and the **Configuration** and **Result** tabs.

   .. figure:: ../../_assets/user-guide/pipeline-execute-new.png
      :alt: Execute Pipeline page with the overall progress, the node queue, the core configuration and the Execute button
      :width: 100%

#. Add any **Pipeline Parameters** and **Notification Settings** you need in the **Configuration** tab.

#. Click **Execute**.

   While the pipeline runs, the **Node Queue** shows the status of each workflow. Open the **Result** tab to see the results.

View the Pipeline Runs
----------------------

#. Go back to **Pipelines** and open the **Executions** tab.

   This tab lists the pipeline runs. Use the search box to find a run by name, ID or the user who ran it. Choose **My Executions** or **All Executions** to see only your runs or everyone's runs.

   .. figure:: ../../_assets/user-guide/pipeline/pipeline-execution-new.png
      :alt: Executions tab of the Pipelines page with the search box, the All Executions filter and the refresh button
      :width: 100%
