Scheduling Pipeline
===================

A schedule runs a pipeline for you at set times, for example every hour or once a day. Use it for jobs that must run again and again, such as loading data, building machine learning models or starting Airflow jobs.

You can set the time in two ways:

* Pick a frequency, such as **Hourly** or **Daily**, and choose the time.
* Type a cron expression.

To schedule a workflow instead of a pipeline, see :doc:`scheduling-workflows`.

Schedule a pipeline
-------------------

#. Open your project and click **Pipelines** in the left sidebar.
#. In the row of the pipeline, click the three dots in the **Actions** column and choose **Schedule**.
#. The **Pipelines Scheduled** page opens. Click **Schedule a Pipeline**.
#. Fill in the **Schedule Pipeline** window and click **Submit**.

.. figure:: ../../_assets/user-guide/scheduler/SCHEDULE_PIPELINE.png
   :alt: The Schedule Pipeline window with Hourly picked as the frequency and the expected next execution time shown
   :width: 65%

For the same steps with more pictures, see :doc:`../pipeline-development/schedule-pipeline`.

Fields in the Schedule Pipeline window
--------------------------------------

At the top of the window:

* **Project**: the project that has the pipeline.
* **Pipeline**: the pipeline to run.

On the **General** tab:

* **Choose lib Jars**: extra jar files to add to the run.
* **Start Date**: the schedule starts after this date and time. For example, you can run a job every hour, starting three days from now.
* **End Date**: the schedule stops after this date and time. For example, you can run a job every hour and stop three days from now.
* **Frequency**: how often the pipeline runs.

  * **Minute**: every few minutes. Read the note about this choice under **Notes** below.
  * **Hourly**: every hour, at the minute you pick.
  * **Daily**: every day, at the hour and minute you pick.
  * **Weekly**: once a week, on the day and at the time you pick.
  * **Monthly**: once a month, on the day and at the time you pick.
  * **Cron Expression**: your own cron expression. For example, ``0 0/15 * * * ? *`` runs the pipeline every 15 minutes.

* **Time Zone**: the time zone of the times you pick.
* **Expected Next Execution Time**: when the next run will start. It changes as you change the frequency and the time.

On the **Email** tab:

* **Email on Success**: who gets an email when a run ends without errors.
* **Email on Failure**: who gets an email when a run fails.

On the **Parameters** tab:

* **Program Parameters**: values to pass to the pipeline. Click the plus button to add one.

See schedules and runs
----------------------

* To see the pipeline schedules of the project, open the **Pipelines** page and click the **Schedules** tab. If there are none yet, it says **No scheduled pipelines found**.
* To see the runs and their status, click the **Executions** tab on the same page.

Run pipelines in Airflow
------------------------

Sparkflows can send pipelines to Apache Airflow. An administrator must first turn on Airflow under **Administration** > **Configurations**, in the **Airflow** card.

When Airflow is on:

* Sparkflows makes an Airflow DAG script from the pipeline and sends it to Airflow.
* The **Airflow DAGs** tab on the **Pipelines** page lists these DAGs. From there you can open the DAG script that Sparkflows made.
* To run a pipeline right away, click **Run** in its row. The run page shows each step as Sparkflows sends the job to Airflow.
* The server logs show every call between Sparkflows and Airflow.
* In the Airflow web page you can see the DAGs and check that they run at the times in your schedule.

Notes
-----

* You can use the scheduler to start Airflow pipelines.
* Schedules stay in place when Sparkflows is deployed again. They start running again once the application restarts.
* The scheduler keeps starting workflows even when the compute cluster cannot be reached.
* The scheduler keeps starting Airflow pipelines even when the Airflow cluster cannot be reached.
* The scheduler starts each run on time, whether the last run passed or failed.
* If many pipelines are waiting to run, they wait in a queue. Each one starts when the ones before it finish.
* **Minute** counts from the start of each hour. For example, if it is 5:00 and you pick every 25 minutes, the job runs at 5:00, 5:25, 5:50, then 6:00, 6:25 and 6:50. To run every 25 minutes without starting over each hour (5:00, 5:25, 5:50, 6:15, 6:40), use a cron expression.
* Each time a pipeline starts, Sparkflows checks if the pipeline changed since its DAG script was made. If it did, Sparkflows makes a new DAG script and sends it to Airflow, so Airflow always runs the latest pipeline.
* Cron Maker can help you write a cron expression: http://www.cronmaker.com/

Troubleshooting
---------------

1. The pipeline does not run on time in Airflow
+++++++++++++++++++++++++++++++++++++++++++++++

**What happens**

This can have a few causes:

* The background thread that starts the runs is stuck.
* The websocket does not get events on time.
* Requests to run the Airflow DAG are not sent on time.

**What to do**

Check the machine that runs Sparkflows:

* Make sure it has at least 8 cores and 16 GB of RAM.
* Check if other programs on the same machine use a lot of memory or CPU. For example:

  * An agent that passes traffic between a load balancer and the installed service.
  * A program, such as Envoy, that scans the deployed application and its logs.

* Make sure the DAGs are not stuck in a queue in Airflow.
* Make sure Airflow has enough memory and CPU cores.

2. The job seems to run at the wrong time
+++++++++++++++++++++++++++++++++++++++++

**What happens**

The pipeline schedule shows that the job runs at minute 15 of each hour, but you set it to run at minute 45.

**What to do**

Check the time zone. Say the job was set up in IST to run at minute 45 of each hour. When you look at it in CDT, it seems to run at minute 15, because 8:45 AM IST is 9:15 PM CDT.

Make sure the cron expression is right for running at minute 45.

3. The pipeline does not start at all
+++++++++++++++++++++++++++++++++++++

**What happens**

You copied a cron expression from a website such as http://www.cronmaker.com/, and the job fails when the pipeline runs.

**What to do**

Make sure the cron expression has no extra spaces or other characters.
