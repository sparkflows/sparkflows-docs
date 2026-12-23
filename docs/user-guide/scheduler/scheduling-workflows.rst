Scheduling Workflows
====================

Sparkflows has a built-in scheduler. It runs a workflow for you at set times, for example every hour or once a day.

Open the Schedule Workflow window
---------------------------------

#. Open your project and click **Workflows** in the left sidebar.
#. In the row of the workflow, click the three dots in the **Actions** column.
#. Click **Schedule**.

.. figure:: ../../_assets/user-guide/scheduler/Scheduling-Workflows/Schedule.png
   :alt: The Workflows page with the three-dot menu of the Housing-Analysis workflow open and Schedule in the list
   :width: 80%

Set the schedule
----------------

The **Schedule Workflow** window opens with the project and the workflow filled in.

#. On the **General** tab, pick how often the workflow runs under **Frequency**. Then set the time. For example, pick **Daily** and choose the **Hour** and **Minute**.
#. The times use the **Time Zone** shown next to them. **Expected Next Execution Time** shows when the first run will start.
#. If you want, set a **Start Date** and an **End Date**. The workflow runs only between these dates.
#. Fill in the other tabs if you need them. They are described below.
#. Click **Submit**.

The workflow now runs on its own at the times you set.

.. figure:: ../../_assets/user-guide/scheduler/Scheduling-Workflows/Schedulewindow.png
   :alt: The Schedule Workflow window with Daily picked as the frequency and the expected next execution time shown
   :width: 65%

What you can set
----------------

On the **General** tab:

* **JVM Conf**: Java settings for the run, such as memory sizes like ``-Xms4G -Xmx6G``. You can leave it empty.
* **Connection**: a connection to run the workflow with. You can leave it empty.
* **Choose lib Jars**: extra jar files to add to the run.
* **Start Date** and **End Date**: the schedule runs only between these two dates.
* **Frequency**: **Minute**, **Hourly**, **Daily**, **Weekly**, **Monthly** or **Cron Expression**. Each choice shows the fields it needs, such as **Hour** and **Minute**. With **Cron Expression** you type your own expression, such as ``0 0 0 * * ?`` to run at midnight every day.

On the **Email** tab:

* **Email on Success** and **Email on Failure**: who gets an email when a run ends without errors or fails. See :doc:`alerts`.

On the **Parameters** tab:

* **Program Parameters**: values to pass to the workflow. Click the plus button to add one.

On the **Retry** tab:

* **Max Retries**: how many times to run the workflow again if it fails, from 0 to 10. The default is 0. A failed run starts again after 5 minutes.

See your schedules
------------------

Open the **Workflows** page and click the **Schedules** tab. It lists the workflow schedules of the project. If there are none yet, it says **No scheduled workflows**.

Edit a schedule
---------------

On the **Schedules** tab, click the edit icon of the schedule, change the values and save.

See the results of scheduled runs
---------------------------------

Every scheduled run shows up on the **Executions** tab of the **Workflows** page. There you can see the status of each run, and the **Launched** column shows how it was started. Open a run to see its results and logs.

.. figure:: ../../_assets/user-guide/scheduler/Scheduling-Workflows/ExecutionPage.png
   :alt: The Executions tab of the Workflows page with a completed run and a failed run
   :width: 100%

Delete a schedule
-----------------

On the **Schedules** tab, click the delete icon next to the schedule.
