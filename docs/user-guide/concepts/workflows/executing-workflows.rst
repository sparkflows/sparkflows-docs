Executing Workflows
===================

You can run a workflow in three ways:

#. From the Sparkflows page in your browser.
#. From the command line with spark-submit.
#. On a schedule, with the Sparkflows scheduler or a scheduler of your choice.

Running a Workflow from the Browser
-----------------------------------

#. Open the **Workflows** page of your project.
#. Click **Run** next to the workflow. The **Execute Workflow** page opens.
#. Check the settings on the **Configuration** tab and click **Execute**.

   .. figure:: ../../../_assets/tutorials/quickstart/ExecuteWorkflow/Execute2.png
      :alt: The Execute Workflow page before the run, with the Configuration tab open
      :width: 100%

Executing Workflows with Spark-Submit
--------------------------------------
 
Workflows are saved as JSON files. You can run a workflow file on the cluster with spark-submit::
  
    spark-submit    --class    fire.execute.WorkflowExecuteFromFile    --master yarn    --deploy-mode client    --executor-memory 1G    --num-executors 1    --executor-cores 1       fire-core-1.4.2-jar-with-dependencies.jar       --postback-url http://<machine>:8080/messageFromSparkJob        --job-id 1         --workflow-file      kmeans.wf


In the above:

+--------------------+--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Parameter          | Details                                                                                                                                                                                                |
+====================+========================================================================================================================================================================================================+
| fire-core jar file | It is the fire-core jar file required code for executing the workflow. The fire-core jar file is in the fire-lib directory of the sparkflows install                                                   |
+--------------------+--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| postback-url       | http://<machine>:8080/messageFromSparkJob is the postback URL for fire UI. <machine> should be the machine name on which Sparkflows is running. 8080 should be the port on which Sparkflows is running |
+--------------------+--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| job-id             | 1 is the job id. It can be of any value for now                                                                                                                                                        |
+--------------------+--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| workflow-file      | kmeans.wf is the json workflow file containing the kmeans workflow in this case.                                                                                                                       |
+--------------------+--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+


To pass extra variables to the workflow, add these options to spark-submit::
 
    --var name1=value1   --var name2=value2    --var name3=value3
 
In the workflow, use these variables as ``$name1`` and ``$name2``. Nodes replace ``$name`` with the value you passed.
 
To run the workflow in debug mode, add::

    --debug true
    

Workflow JSON
-------------

Sparkflows saves each workflow as JSON text.

To see it, open the **Workflows** page, click the three dots next to the workflow and pick **View JSON**. The **View JSON Workflow** page shows the JSON. The **Text** tab shows the raw text and **Copy** copies it.

.. figure:: ../../../_assets/user-guide/workflow/Executing-Workflow/ViewJSON.png
   :alt: The View JSON Workflow page showing the JSON of a workflow
   :width: 100%


Scheduling a Workflow
---------------------

Because a workflow can run with spark-submit, you can use any scheduler you like. You can also schedule it in Sparkflows:

#. On the **Workflows** page, click the three dots next to the workflow and pick **Schedule**.

   .. figure:: ../../../_assets/user-guide/workflow/Executing-Workflow/Schedule1.png
      :alt: The menu of a workflow with Clone, Edit JSON, Export to JSON, Lock Workflow, Schedule, View Executions and View JSON
      :width: 40%

#. The **Schedule Workflow** window opens with the project and workflow already picked. On the **General** tab, set the **Start Date**, the **End Date** and the **Frequency**, such as **Daily** at a given hour and minute.

   .. figure:: ../../../_assets/user-guide/scheduler/Scheduling-Workflows/Schedulewindow.png
      :alt: The General tab of the Schedule Workflow window with Daily frequency picked
      :width: 65%

#. On the **Email** tab, type the addresses that get an email when the run succeeds or fails. The **Parameters** and **Retry** tabs have more options.

   .. figure:: ../../../_assets/user-guide/workflow/Executing-Workflow/Schedule3.png
      :alt: The Email tab of the Schedule Workflow window with Email on Success and Email on Failure
      :width: 65%

#. Click **Submit** to save the schedule.

For more about schedules, see :doc:`../../scheduler/scheduling-workflows`.

Debugging Workflows
-------------------
 
To find problems in a workflow, turn on the **Debug** switch next to **Execute** on the **Execute Workflow** page before you run it.

Running in debug mode does a few things:

#. Performs a count() after executing each processor. This makes it easier to debug and understand the pipeline. This turns off lazy execution, so each step runs right away.
#. Displays the number of records processed at each stage.
#. Displays more information for each SQL, etc., which are being executed.
