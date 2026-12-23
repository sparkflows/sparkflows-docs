Employee Master by Employee ID (PostgreSQL)
===========================================

In this tutorial, you build a workflow that copies new employees from a PostgreSQL table into a Delta table. The workflow uses the ``employee_id`` column to find the new rows. Each new employee gets a higher ID, so each run reads only the employees with an ID above the highest one it read before.

.. contents::
   :local:
   :depth: 1

Before you start
----------------

* CDC must be turned on. See :ref:`cdc-turn-on`.
* Your project needs a connection to the PostgreSQL database.

The source table
----------------

The workflow reads the ``employee_master`` table. It has these columns: ``employee_id``, ``first_name``, ``last_name``, ``department``, ``salary``, ``join_date``, ``update_timestamp`` and ``is_deleted``.

.. figure:: ../../_assets/tutorials/cdc/cdc-tutorials-empmaster-table.png
   :alt: The employee_master table with ten employees
   :width: 70%

Build the workflow
------------------

Create a Spark workflow with these three nodes, connected in this order:

#. **Auto Increment** reads the new rows.
#. **Print First N Rows** shows the rows of each run.
#. **Delta Merge** merges the rows into the Delta table.

.. figure:: ../../_assets/tutorials/cdc/cdc-tutorials-workflow.png
   :alt: A workflow with the Auto Increment, Print First N Rows and Delta Merge nodes
   :width: 70%

Set up Auto Increment
^^^^^^^^^^^^^^^^^^^^^

Double-click the **Auto Increment** node. Its settings are on three tabs.

On the **General** tab:

* **Connection**: your PostgreSQL connection.
* **Database Name**: the name of your database.
* **Schema**: ``public``. This box shows up for PostgreSQL connections.
* **Table Name**: ``employee_master``

On the **InferSchema** tab, click **InferSchema** to load the columns of the table.

On the **Properties** tab:

* **Key Column Name**: ``employee_id``. After each run, the node remembers the highest ID it read.
* **Key Column Type**: **index**. Use **index** for a column of whole numbers.
* **Key Column Format**: leave it empty.

Click **Save**.

.. figure:: ../../_assets/tutorials/cdc/cdc-tutorials-id-autoincrement.png
   :alt: The Properties tab of the Auto Increment node with employee_id as the key column
   :width: 80%

Set up Delta Merge
^^^^^^^^^^^^^^^^^^

Double-click the **Delta Merge** node. On the **General** tab, fill in these fields:

* **TargetPath**: the folder of the Delta table that keeps the copy.
* **Source Alias**: ``source``
* **Target Alias**: ``target``
* **Merge Condition**: ``source.employee_id = target.employee_id``

With this condition, an employee who is already in the Delta table gets updated, and a new employee gets added. Click **Save**.

.. figure:: ../../_assets/tutorials/cdc/cdc-tutorials-id-deltamerge.png
   :alt: The General tab of the Delta Merge node with the merge condition on employee_id
   :width: 80%

Run it for the first time
-------------------------

Save the workflow and click **Execute**. The first run reads all ten employees and adds them to the Delta table.

.. figure:: ../../_assets/tutorials/cdc/cdc-tutorials-id-initload.png
   :alt: The output of the first run with all ten employees
   :width: 70%

Now open the **CDC** page of your project. Your workflow is listed there as a change feed. Its bookmark is the highest ``employee_id`` the run read, 10.

New employees
-------------

Later, a new employee, Sophia Williams, is added to the table with the ID 12.

.. figure:: ../../_assets/tutorials/cdc/cdc-tutorials-id-newtrans.png
   :alt: The table with the new employee highlighted
   :width: 70%

Run the workflow again. It reads only the new employee, because her ID is above the bookmark.

.. figure:: ../../_assets/tutorials/cdc/cdc-tutorials-id-newtransfetched.png
   :alt: The output of the second run with only the new employee
   :width: 70%

She is added to the Delta table:

.. figure:: ../../_assets/tutorials/cdc/cdc-tutorials-id-mergednewtrans.png
   :alt: The Delta table with the new employee added
   :width: 70%

To check each run, click **History** on the feed's card on the **CDC** page. See :ref:`cdc-feed-page`.

Good to know
------------

Changes to an existing employee are not read, because the ID does not change. To read changes too, use a column that gets a new value on every change, such as ``update_timestamp``.
