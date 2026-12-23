Bank Transactions (Oracle)
==========================

In this tutorial, you build a workflow that keeps a copy of a bank transactions table up to date. The table is in an Oracle database. Each run reads only the transactions that were added, changed or deleted since the last run, and merges them into a Delta table.

.. contents::
   :local:
   :depth: 1

Before you start
----------------

* CDC must be turned on. See :ref:`cdc-turn-on`.
* Your project needs a connection to the Oracle database.

The source table
----------------

The workflow reads the ``BANK_TRANSACTIONS`` table. Its columns include ``TRANSACTION_ID``, ``AMOUNT``, ``BALANCE_CHANGE``, ``TRANSACTION_DATETIME`` and ``IS_DELETED``.

Whenever a row is added or changed, ``TRANSACTION_DATETIME`` gets the current time. This is how the workflow finds the changes.

.. figure:: ../../_assets/tutorials/cdc/cdc-tutorials-banktrans-table.png
   :alt: The BANK_TRANSACTIONS table with ten transactions
   :width: 70%

Build the workflow
------------------

Create a Spark workflow with these three nodes, connected in this order:

#. **Auto Increment** reads the new and changed rows.
#. **Print First N Rows** shows the rows of each run.
#. **Delta Merge** merges the rows into the Delta table.

.. figure:: ../../_assets/tutorials/cdc/cdc-tutorials-workflow.png
   :alt: A workflow with the Auto Increment, Print First N Rows and Delta Merge nodes
   :width: 70%

Set up Auto Increment
^^^^^^^^^^^^^^^^^^^^^

Double-click the **Auto Increment** node. Its settings are on three tabs.

On the **General** tab:

* **Connection**: your Oracle connection.
* **Database Name**: the schema that has the table, such as ``SPARKFLOWS``.
* **Table Name**: ``BANK_TRANSACTIONS``

On the **InferSchema** tab, click **InferSchema** to load the columns of the table.

On the **Properties** tab:

* **Key Column Name**: ``TRANSACTION_DATETIME``. After each run, the node remembers the latest value it read.
* **Key Column Type**: **timestamp**
* **Key Column Format**: ``YYYY-MM-DD HH24:MI:SS.FF``

Click **Save**.

.. figure:: ../../_assets/tutorials/cdc/cdc-tutorials-autoincrement.png
   :alt: The Properties tab of the Auto Increment node with TRANSACTION_DATETIME as the key column
   :width: 80%

Set up Delta Merge
^^^^^^^^^^^^^^^^^^

Double-click the **Delta Merge** node. The **INPUT** list on the left shows the columns that come in. On the **General** tab, fill in these fields:

* **TargetPath**: the folder of the Delta table that keeps the copy.
* **Source Alias**: ``source``. This is the name of the new rows in the merge condition.
* **Target Alias**: ``target``. This is the name of the Delta table in the merge condition.
* **Merge Condition**: ``source.TRANSACTION_ID = target.TRANSACTION_ID``

With this condition, a transaction that is already in the Delta table gets updated, and a new transaction gets added. Click **Save**.

.. figure:: ../../_assets/tutorials/cdc/cdc-tutorials-deltamerge.png
   :alt: The General tab of the Delta Merge node with the merge condition on TRANSACTION_ID
   :width: 80%

Run it for the first time
-------------------------

Save the workflow and click **Execute**. The first run reads every row of the table and adds them all to the Delta table.

.. figure:: ../../_assets/tutorials/cdc/cdc-tutorials-initload.png
   :alt: The output of the first run with all ten transactions
   :width: 70%

Now open the **CDC** page of your project. Your workflow is listed there as a change feed. Its bookmark is the latest ``TRANSACTION_DATETIME`` the run read, and the next run starts from there.

New transactions
----------------

Later, new transactions are added to the table. They are highlighted below.

.. figure:: ../../_assets/tutorials/cdc/cdc-tutorials-newtrans.png
   :alt: The table with five new transactions highlighted
   :width: 70%

Run the workflow again. This time it reads only the new transactions.

.. figure:: ../../_assets/tutorials/cdc/cdc-tutorials-newtransfetched.png
   :alt: The output of the second run with only the five new transactions
   :width: 70%

They are added to the Delta table:

.. figure:: ../../_assets/tutorials/cdc/cdc-tutorials-mergednewtrans.png
   :alt: The Delta table with the new transactions added
   :width: 70%

To check each run, click **History** on the feed's card on the **CDC** page. The **Runs** list shows where each run started and stopped reading, and how many rows it read. See :ref:`cdc-feed-page`.

Changed transactions
--------------------

Here, one transaction changed. Its ``AMOUNT`` and ``BALANCE_CHANGE`` went from 250 to 500, and its ``TRANSACTION_DATETIME`` got the time of the change.

.. figure:: ../../_assets/tutorials/cdc/cdc-tutorials-updtrans.png
   :alt: The table with one changed transaction highlighted
   :width: 70%

Run the workflow. It reads only the changed transaction.

.. figure:: ../../_assets/tutorials/cdc/cdc-tutorials-updtransfetched.png
   :alt: The output of the run with only the changed transaction
   :width: 70%

Delta Merge finds the transaction in the Delta table by its ``TRANSACTION_ID`` and updates it:

.. figure:: ../../_assets/tutorials/cdc/cdc-tutorials-mergedupdtrans.png
   :alt: The Delta table with the changed transaction updated
   :width: 70%

Deleted transactions
--------------------

Auto Increment cannot see a row that is removed from the table. So in this table, a deleted transaction is not removed. Its ``IS_DELETED`` column is set to ``Y`` instead, and its ``TRANSACTION_DATETIME`` gets the time of the delete.

.. figure:: ../../_assets/tutorials/cdc/cdc-tutorials-deltrans.png
   :alt: The table with one transaction marked as deleted
   :width: 70%

The **When Matched Delete** tab of **Delta Merge** decides if a row is removed from the Delta table. In this tutorial:

* **WhenMatched Delete Action**: **ignore**
* **WhenMatched Delete Condition**: ``source.IS_DELETED = 'N'``

With **ignore**, Delta Merge never removes a row. The deleted transaction stays in the Delta table and is updated like any other change.

.. figure:: ../../_assets/tutorials/cdc/cdc-tutorials-deltransconfig.png
   :alt: The When Matched Delete tab of the Delta Merge node with the action set to ignore
   :width: 80%

Run the workflow. It reads the deleted transaction.

.. figure:: ../../_assets/tutorials/cdc/cdc-tutorials-deltransfetched.png
   :alt: The output of the run with the deleted transaction
   :width: 70%

In the Delta table, the transaction now has ``IS_DELETED`` set to ``Y``:

.. figure:: ../../_assets/tutorials/cdc/cdc-tutorials-mergeddeltrans.png
   :alt: The Delta table with the deleted transaction marked
   :width: 70%
