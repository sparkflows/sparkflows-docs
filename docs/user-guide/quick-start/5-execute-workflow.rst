Step 5 : Execute Workflow
=========================

Now run the workflow you built in step 4 and look at the results.

Start the run
-------------

#. Open your project and click **Workflows** in the left sidebar.
#. Find your workflow and click **Run** in its row.

.. figure:: ../../_assets/tutorials/quickstart/Create-Workflows/CreateWorkflow-1.png
   :alt: The Workflows page with a Run button in the row of each workflow
   :width: 100%

Check the run settings
----------------------

The run page opens with the status **READY**. On the **Configuration** tab you can see the workflow ID and name. If your workflow has parameters, set their values under **Workflow Parameters**. If it has none, there is nothing to change.

.. figure:: ../../_assets/tutorials/quickstart/ExecuteWorkflow/Execute2.png
   :alt: The run page of the Housing-Analysis workflow with the status READY and the Configuration tab open
   :width: 100%

Run it
------

#. Click **Execute**.
#. Sparkflows runs the nodes one by one. **Node Queue** on the left shows each node as it finishes, and the bar at the top shows how far the run has got.
#. When the status says **COMPLETED**, the **Results** tab shows the output of the nodes. Here, the table lists the houses that cost more than 60,000. To save a table to a file, click **Download** above it.
#. To see everything that happened during the run, open the **Logs** tab.

.. figure:: ../../_assets/tutorials/quickstart/ExecuteWorkflow/Execute3.png
   :alt: The run page after the run, with the status COMPLETED and the result table on the Results tab
   :width: 100%

Next, show your results in a report in :doc:`6-build-report`.
