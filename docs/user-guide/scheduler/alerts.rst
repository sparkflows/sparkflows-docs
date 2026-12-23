Notifications and Alerts
========================

Big data jobs can run for hours, so it helps to get an email when a job ends. Sparkflows can send an email when a workflow run succeeds or fails.

Emails when you run a workflow
------------------------------

#. On the **Workflows** page, click **Run** in the row of the workflow.
#. On the **Configuration** tab of the run page, scroll down to **Notification Settings**.
#. Type an email address in **Email on Success**, **Email on Failure** or both. Each address shows up as a tag under the box.
#. Click **Execute**.

.. figure:: ../../_assets/user-guide/email_wf3.PNG
   :alt: The Notification Settings section of the run page with one address for success and one for failure
   :width: 80%

Emails for scheduled runs
-------------------------

When you schedule a workflow, open the **Email** tab of the **Schedule Workflow** window and fill in **Email on Success** and **Email on Failure**. Each run of the schedule then sends these emails. See :doc:`scheduling-workflows`.

.. figure:: ../../_assets/user-guide/email_wf4.PNG
   :alt: The Email tab of the Schedule Workflow window with one address for success and one for failure
   :width: 65%

Set up the mail server
----------------------

Sparkflows needs a mail (SMTP) server to send these emails. An administrator sets it up under **Administration** > **Configurations**, in the **Alert** card. The card shows settings such as **Mail From**, **Mail SMTP Host** and **Mail SMTP Port**.

.. figure:: ../../_assets/user-guide/email_config.PNG
   :alt: The Alert card on the Configurations page with the sender address, SMTP host and SMTP port
   :width: 40%
