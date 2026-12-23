Configure Pipeline
==================

Before you can build pipelines, an administrator has to turn on the Pipelines module. To schedule and run pipelines through Apache Airflow, the Airflow settings must be filled in too.

Step 1 : Log in to Sparkflows
-----------------------------

#. Open the Sparkflows web address and log in.

Step 2 : Turn on Pipelines
--------------------------

#. Click **ADMINISTRATION** in the top bar.
#. Click **Configurations** in the left menu.
#. In the search box, type *enablePipeline*. The **Module** group shows up. Click the arrow on it to open it.
#. Find **Enable Pipeline** (``module.enablePipeline``) and switch it on.
#. Click **Save changes**.

   .. figure:: ../../_assets/user-guide/pipeline/enable-pipeline-module.png
      :alt: The Module settings window with Enable Scheduler and Enable Pipeline switched on
      :width: 70%

   Once the module is on, each project shows **Pipelines** in its left sidebar. The Pipelines page has three tabs: **Pipelines**, **Executions** and **Schedules**.

   .. figure:: ../../_assets/user-guide/pipeline/create-pipeline/pipelines-tab.png
      :alt: The Pipelines page of a project with the Pipelines, Executions and Schedules tabs
      :width: 100%

Step 3 : Set up Airflow
-----------------------

#. On the **Configurations** page, search for *airflow* and open the **Airflow** group.
#. Fill in the settings that match your Airflow server:

   .. list-table::
      :widths: 20 25 40
      :header-rows: 1

      * - Setting
        - Key
        - What to enter
      * - Airflow DAG
        - ``airflow.dag``
        - The folder where Airflow reads DAG files. If you use an S3 bucket for DAGs, enter that location.
      * - Airflow Endpoint URL
        - ``airflow.endpointURL``
        - The web address where Airflow runs.
      * - Enable Airflow
        - ``airflow.enabled``
        - Switch it on to send pipelines to Airflow.
      * - Airflow IAM Role
        - ``airflow.IAMRole``
        - The IAM role used to reach the S3 bucket that holds the DAGs.
      * - Airflow DAG max check
        - ``airflow.dag.maxCheck``
        - How many times the scheduler checks that the DAG file is in the Airflow DAG folder.
      * - Airflow DAG Sync delay
        - ``airflow.dag.sync.delay``
        - How many seconds to wait for the DAG to sync.
      * - Airflow username and Airflow password
        - ``airflow.username``, ``airflow.password``
        - The account Sparkflows uses to sign in to Airflow.

#. Click **Save changes**.

   .. figure:: ../../_assets/user-guide/pipeline/airflow-settings.png
      :alt: The Airflow settings window with Airflow DAG, Airflow Endpoint URL and Enable Airflow
      :width: 100%

   After you save, Sparkflows sends pipelines to the Airflow server, which schedules and runs them.

   .. note:: Use full paths for the Airflow folder and the other path settings.

Step 4 : Open the pipeline list
-------------------------------

#. Open a project and click **Pipelines** in the left sidebar. The **Pipelines** tab lists all pipelines in the project. Use the category buttons above the list to show only the pipelines in one category.
