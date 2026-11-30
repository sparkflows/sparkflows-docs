Deployments Page
================

Open a project and go to **Agents > Deployments**.

.. figure:: ../../../_assets/agentic-ai-guide/deploy/deployments-page.png
   :alt: The Deployments page
   :width: 90%

   The Deployments page

* **Summary cards** show how many deployments are live, how many run in each
  environment, calls in the last day (and failures), and anything needing
  attention.
* **The list** below shows every deployment. Click a row to open its details.
* The page refreshes every 10 seconds.

The details panel has five tabs:

* **Overview** - address, health, version switching, the start command and a
  ready-made example call.
* **Runs**, **History**, **API keys** and **Alerts** - see
  :doc:`manage-deployments`.

Deployment statuses
-------------------

.. list-table::
   :header-rows: 1
   :widths: 28 72

   * - Status
     - Meaning
   * - **Waiting for runtime**
     - Self-managed, not yet started. Run the command shown.
   * - **Runtime key not accepted**
     - A runtime is running with a key Fire does not accept, usually an old
       command. Restart it with the command shown now.
   * - **Deploying**
     - Fire started the runtime and is waiting for its first report. After 10
       minutes without one (not Self-managed), it is marked **Failed**.
   * - **Live**
     - Reporting in and taking calls.
   * - **Live, idle**
     - Cloud Run scaled it to zero because nobody called. Normal; the next call
       wakes it.
   * - **Live, lost contact**
     - No report for 90+ seconds. It is down or cannot reach Fire.
   * - **Stopped**
     - Out of service. Deploy it again, or delete it.
   * - **Failed**
     - It could not start. See **Last error** in the details panel.
