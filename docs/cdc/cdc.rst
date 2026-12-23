Change Data Capture (CDC)
=========================

Change data capture (CDC) lets a workflow read only the rows that are new or changed since its last run. It does not read the whole table again every time, so runs are faster and the source system has less work to do.

In Sparkflows, the node that reads the changes is called a **change feed**. After every successful run, the feed remembers where it stopped. This saved point is called the **bookmark**, and the next run starts from it.

.. _cdc-turn-on:

Turn on CDC
-----------

An administrator needs to turn on CDC once:

#. Click **Administration** in the top bar.
#. Click **Configurations** in the left menu.
#. Open **Module**, search for **CDC** and switch on **Enable CDC**.
#. Click **Save changes**.

.. figure:: ../_assets/cdc/cdc-enable-module.png
   :alt: The Module settings window filtered to Enable CDC, which is switched on
   :width: 100%

After this, every project has a **CDC** page in its left sidebar, under **Data & Workflows**.

The CDC page
------------

To see the change feeds of a project, open the project and click **CDC** in the left sidebar.

.. figure:: ../_assets/cdc/cdc-page.png
   :alt: The Change data capture page of a project with three change feeds that are up to date
   :width: 100%

The top of the page shows how many rows were picked up in the last 24 hours, how many feeds are up to date, when the next scheduled run is, and how many rows the latest runs read.

Below that, each change feed has its own card. Feeds that need your attention, such as late or failed ones, are shown first.

.. figure:: ../_assets/cdc/cdc-feed-card.png
   :alt: A change feed card with its method, bookmark, last saved run, and the History and Run now buttons
   :width: 60%

A card shows:

* where the data comes from and which connection is used
* the workflow that reads the changes
* the **Method**, which is how the feed finds the changes
* the **Bookmark**, which is where the next run starts
* when the feed last saved data, and how many rows it read

Click **History** to see all the runs of the feed, or **Run now** to run it right away. The **...** button has more options, such as adding a schedule.

New to CDC? Click **How change data capture works** at the top of the page. It explains the setup, the nodes and the words used on the page.

What happens in a run
---------------------

Every run of a change feed goes like this:

#. The feed reads its bookmark.
#. It asks the source only for the rows that changed after the bookmark.
#. The next nodes in the workflow save these rows, like in any other workflow.
#. When the run succeeds, the bookmark moves forward.

How a feed finds the changes
----------------------------

A feed can find the changes in different ways. The node you use and its settings decide which way is used.

.. list-table::
   :header-rows: 1
   :widths: 20 60 20

   * - Method
     - How it works
     - Sees deleted rows
   * - Change column
     - Reads the rows whose date or time column, for example ``updated_at``, is later than in the last run.
     - No
   * - Increasing key
     - Reads the rows whose id is bigger than the biggest id read so far. Only new rows are picked up.
     - No
   * - Delta token
     - SAP keeps track of the changes and gives the feed a token. The next run sends the token back and gets everything that changed since then.
     - Yes
   * - Table version
     - Reads the changes made in the newer versions of a Delta table. The table must keep a change data feed.
     - Yes
   * - Modified time
     - Reads the files that were added or changed since the last run.
     - No

These nodes can work as change feeds:

* Read SAP OData, Read SAP Table, Read SAP SuccessFactors and Read SAP Business One
* Read Business Central
* Read NetSuite Incremental
* Read Delta Sharing
* Read SharePoint
* Auto Increment and DB Incremental Ingestion, for database tables over a JDBC connection

.. _cdc-create-feed:

Create a change feed
--------------------

The quickest way is to start from a template. A template is a ready-made workflow for one kind of source.

#. On the **CDC** page, click **New change feed**.
#. On the left, pick the system you read from, for example **Databases**.
#. Pick a template. The right side shows what the workflow will do.
#. Fill in the form. For a database table, choose the connection, then type the database or schema, the table and the key column. Many sources also ask for a start date and time. The first run then reads only the rows changed after it. Leave it empty to read all the rows.
#. Click **Create and run first load**. To save the workflow without running it, click **Create workflow** instead.

.. figure:: ../_assets/cdc/cdc-new-feed.png
   :alt: The New change feed window with the Databases templates and the form of the new rows by key template
   :width: 100%

Sparkflows saves the workflow in your project and starts the first run. The feed shows up on the **CDC** page once this run is done.

.. note:: A Polars feed with a **State Folder** set keeps its bookmark in that folder. Such a feed is not listed on the **CDC** page.

You can also build the workflow yourself. Add one of the nodes listed above to a workflow, fill in its settings, and add a node that saves the rows. The **Node guide** in **How change data capture works** lists the settings each node needs.

To keep your data up to date, add a schedule from the feed's **...** menu, for example every 15 minutes.

Save the changes
----------------

The node after the change feed decides where the rows go:

* **Save Parquet** with the save mode **Append** adds the rows of every run to a folder.
* **Apply Changes** updates a target table using a key. It can keep the table current, keep it current and mark the deleted rows, or keep every version of each row as history. Use it after a Polars feed.

.. _cdc-feed-page:

The feed's page
---------------

Click **History** on a feed card to open the feed's page.

.. figure:: ../_assets/cdc/cdc-feed-details.png
   :alt: The page of a change feed with its read path, from the source to the bookmark, and its run totals
   :width: 100%

**Read path** shows what one run does: where the data comes from, which node reads the changes, where the rows are saved, and the bookmark. Below it, you can see how many runs have finished, when the feed last saved data, how many rows the last run read and when the feed runs next.

The **Bookmark** box shows the bookmark now and before the last run.

.. figure:: ../_assets/cdc/cdc-feed-bookmark.png
   :alt: The Bookmark box of a change feed, with the bookmark now and before the last run
   :width: 45%

**Runs** lists every run, newest first. For each run you can see where it started and stopped reading, and how many rows it read. Click **Download** to save the list.

.. figure:: ../_assets/cdc/cdc-feed-runs.png
   :alt: The Runs list of a change feed, with a first run from the start and a later run that read one changed row
   :width: 100%

Feed status
-----------

.. list-table::
   :header-rows: 1
   :widths: 25 75

   * - Status
     - What it means
   * - Up to date
     - The last run finished without problems.
   * - Late
     - A scheduled run did not finish in time. A schedule that pauses at night or on weekends is not late while it is paused.
   * - Interrupted
     - A run stopped before it could save. The feed does not run again until it is released.
   * - Node removed
     - The workflow or its node no longer exists. You can remove the entry.
   * - Workflow in trash
     - The workflow is in the trash. If you restore it, it carries on from the bookmark.

To read everything again from the beginning, use **Start over**. It removes the bookmark, so the next run works like a first run.
