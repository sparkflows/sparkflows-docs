Schedule Pipeline
=================

A schedule runs a pipeline for you at set times, for example every hour or once a day. This page shows how to set one up.

Step 1 : Open the Pipelines page
--------------------------------

Open your project and click **Pipelines** in the left sidebar.

Step 2 : Find the pipeline
--------------------------

Find the pipeline you want to schedule in the list.

Step 3 : Choose Schedule
------------------------

Click the three dots in the **Actions** column of the pipeline and choose **Schedule**.

.. figure:: ../../_assets/user-guide/pipeline/pipeline_scheduled.png
   :alt: The Pipelines page with the three-dot menu of a pipeline open, showing Clone, Schedule and View JSON
   :width: 80%

Step 4 : Start a new schedule
-----------------------------

The **Pipelines Scheduled** page opens. If the pipeline has no schedules yet, it says **No scheduled pipelines found**. Click **Schedule a Pipeline**.

Step 5 : Set up the schedule
----------------------------

The **Schedule Pipeline** window opens with the project and the pipeline filled in.

#. On the **General** tab, pick how often the pipeline runs under **Frequency** and set the time. For example, pick **Hourly** and choose the **Minute**.
#. If you want, set a **Start Date** and an **End Date**.
#. To get emails about the runs, fill in the **Email** tab. To pass values to the pipeline, use the **Parameters** tab.
#. Click **Submit**.

.. figure:: ../../_assets/user-guide/scheduler/SCHEDULE_PIPELINE.png
   :alt: The Schedule Pipeline window with Hourly picked as the frequency and the expected next execution time shown
   :width: 65%

Sparkflows then runs the pipeline on its own at the times you set. **Expected Next Execution Time** in the window shows when the first run will start.

Step 6 : Manage the schedule
----------------------------

The schedule shows up on the **Pipelines Scheduled** page of the pipeline. You can open, edit or delete it there. To see the schedules of all pipelines in the project, open the **Schedules** tab on the **Pipelines** page.

To learn more about each field, see :doc:`../scheduler/scheduling-pipeline`.
