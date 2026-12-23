Read New Rows with Auto Increment
=================================

The **Auto Increment** node reads a database table one piece at a time. The first run reads every row. After that, each run reads only the rows whose key column is greater than the largest value the last run read. That largest value is the feed's bookmark, and you can see it on the **CDC** page.

The key column can be:

* a whole number that grows, such as ``order_id`` (type **index**)
* a timestamp, such as ``updated_at`` (type **timestamp**)
* a date, such as ``join_date`` (type **date**)

A row that is changed in place keeps its key, so it is not read again. If you also want the changes, pick a key that gets a new value on every change, such as an ``updated_at`` timestamp.

.. contents::
   :local:
   :depth: 1

The quick way: use a template
-----------------------------

On the **CDC** page, click **New change feed**, pick **Databases** on the left, and then **Database table: new rows by key**. Fill in the connection, the database or schema, the table and the key column. Sparkflows then builds the workflow for you. See :ref:`cdc-create-feed`.

The template builds this workflow. **Read new rows** is an Auto Increment node, **Show new rows** shows the first 10 rows of each run, and **Append to landing files** adds the rows of each run to Parquet files.

.. figure:: ../_assets/cdc/cdc-autoinc-workflow.png
   :alt: A workflow made from a template, with the Read new rows, Show new rows and Append to landing files nodes
   :width: 90%

Build it yourself
-----------------

#. Make sure CDC is turned on. See :ref:`cdc-turn-on`.
#. Create a Spark workflow. In the node list, open **Data-Connectors > Input > Database** and drag **Auto Increment** onto the canvas.
#. Double-click the node. On the **General** tab, pick the **Connection** and enter the **Database Name** and **Table Name**. For some databases, such as PostgreSQL, there is also a **Schema** box.

   .. figure:: ../_assets/cdc/cdc-autoinc-general.png
      :alt: The General tab of the Auto Increment node with a connection, database and table
      :width: 90%

#. On the **InferSchema** tab, click **InferSchema** to load the columns of the table.
#. On the **Properties** tab, fill in the key column:

   * **Key Column Name**: the column that marks how far a run has read.
   * **Key Column Type**: **index**, **timestamp** or **date**.
   * **Key Column Format**: the format of a timestamp or date, such as ``yyyy-MM-dd HH:mm:ss``. Leave it empty for **index**.
   * **On Schema Change**: what to do if the table's columns change. **IgnoreSchemaChanges** does nothing, **FailOnSchemaChange** stops the run, and **AutoHandleSchemaChanges** adds or removes the columns for you.

   .. figure:: ../_assets/tutorials/cdc/cdc-tutorials-autoincrement.png
      :alt: The Properties tab of the Auto Increment node with a timestamp key column
      :width: 90%

#. If you only need some of the rows, enter a SQL condition in **Filter** on the **Performance** tab, such as ``region = 'EMEA'``. Every run then reads only those rows.
#. Click **Save**.
#. Add a node that keeps the new rows. For example, use **Save Parquet** with the save mode **Append**, or use **Delta Merge** to keep a copy of the table up to date.
#. Save the workflow and click **Execute**.

What happens when it runs
-------------------------

* The first run reads every row and keeps the largest key value as the bookmark.
* Your workflow now shows up on the **CDC** page as a change feed, with its bookmark.
* Each later run reads only the rows after the bookmark, and then moves the bookmark forward.
* A run with no new rows finishes normally and keeps the bookmark as it was.

To see each run, click **History** on the feed's card on the **CDC** page. See :ref:`cdc-feed-page`.

To try it step by step, see the tutorials:

* :doc:`/tutorials/cdc/cdc-tutorials-bank-transactions`
* :doc:`/tutorials/cdc/cdc-tutorials-dt-emp`
* :doc:`/tutorials/cdc/cdc-tutorials-id-emp`
