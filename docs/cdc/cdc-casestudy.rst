Case Study: Employee Table (Oracle)
===================================

This case study follows one Oracle table through four runs of the same workflow: the first load, new rows, a changed row and a deleted row. The workflow reads the changes with **Auto Increment** and merges them into a Delta table with **Delta Merge**.

The table has an ``UPDATE_TIMESTAMP`` column. Whenever a row is added or changed, it is set to the current time. Auto Increment uses this column to find the changes.

.. contents::
   :local:
   :depth: 1

Set up the table and the workflow
---------------------------------

Create the ``EMPLOYEE_MASTER`` table in Oracle with these columns. ``UPDATE_TIMESTAMP`` starts with the current time, and ``IS_DELETED`` starts with ``'False'``.

.. figure:: ../_assets/cdc/cdc-cs-createtable.png
   :alt: The columns of the EMPLOYEE_MASTER table
   :width: 60%

Add two rows to it:

.. figure:: ../_assets/cdc/cdc-cs-addrows.png
   :alt: The table with two employees, John Smith and Emily Johnson
   :width: 60%

Then create a Spark workflow with **Auto Increment**, **Print First N Rows** and **Delta Merge**, connected in this order:

.. figure:: ../_assets/tutorials/cdc/cdc-tutorials-workflow.png
   :alt: A workflow with the Auto Increment, Print First N Rows and Delta Merge nodes
   :width: 70%

Set up **Auto Increment**:

* **General** tab: your Oracle **Connection**, **Database Name** ``SPARKFLOWS`` and **Table Name** ``EMPLOYEE_MASTER``.
* **InferSchema** tab: click **InferSchema** to load the columns.
* **Properties** tab: **Key Column Name** ``UPDATE_TIMESTAMP``, **Key Column Type** **timestamp** and **Key Column Format** ``YYYY-MM-DD HH24:MI:SS.FF``.

.. figure:: ../_assets/cdc/cdc-cs-autoinc.png
   :alt: The Properties tab of the Auto Increment node with UPDATE_TIMESTAMP as the key column
   :width: 80%

Set up **Delta Merge** on its **General** tab:

* **TargetPath**: the folder of the Delta table.
* **Source Alias** ``source`` and **Target Alias** ``target``.
* **Merge Condition**: ``source.EMPLOYEE_ID = target.EMPLOYEE_ID``

.. figure:: ../_assets/cdc/cdc-cs-deltamerge.png
   :alt: The General tab of the Delta Merge node with the merge condition on EMPLOYEE_ID
   :width: 80%

Run 1: the first load
---------------------

Save the workflow and click **Execute**. The first run reads every row. **Print First N Rows** shows both rows:

.. figure:: ../_assets/cdc/cdc-cs-printop.png
   :alt: The two rows read by the first run
   :width: 60%

Both rows are added to the Delta table:

.. figure:: ../_assets/cdc/cdc-cs-mergeop.png
   :alt: The Delta table with the two rows
   :width: 60%

On the **CDC** page of your project, the workflow is now listed as a change feed. Its bookmark is the latest ``UPDATE_TIMESTAMP`` the run read.

Run 2: new rows
---------------

Add two more rows to the table:

.. figure:: ../_assets/cdc/cdc-cs1-newrows.png
   :alt: The table with two new employees highlighted
   :width: 60%

Run the workflow again. It reads only the two new rows:

.. figure:: ../_assets/cdc/cdc-cs1-printop.png
   :alt: The two new rows read by the second run
   :width: 60%

They are added to the Delta table:

.. figure:: ../_assets/cdc/cdc-cs1-mergeop.png
   :alt: The Delta table with four rows
   :width: 60%

Run 3: a changed row
--------------------

Change the salary of the employee with ``EMPLOYEE_ID`` 4 from 15,000 to 20,000. Its ``UPDATE_TIMESTAMP`` gets the time of the change.

.. figure:: ../_assets/cdc/cdc-cs2-update.png
   :alt: The table with the new salary of employee 4
   :width: 60%

Run the workflow. It reads only the changed row, because only its ``UPDATE_TIMESTAMP`` is after the bookmark:

.. figure:: ../_assets/cdc/cdc-cs2-printop.png
   :alt: The changed row read by the third run
   :width: 60%

Delta Merge finds employee 4 in the Delta table and updates the row:

.. figure:: ../_assets/cdc/cdc-cs2-mergeop.png
   :alt: The Delta table with the new salary of employee 4
   :width: 60%

Run 4: a deleted row
--------------------

Auto Increment cannot see a row that is removed from the table. So to delete employee 3, set its ``IS_DELETED`` to ``'True'`` instead. Its ``UPDATE_TIMESTAMP`` gets the time of the change.

.. figure:: ../_assets/cdc/cdc-cs3-delete.png
   :alt: The table with employee 3 marked as deleted
   :width: 60%

Before you run the workflow, tell **Delta Merge** what to do with such rows.

On the **When Matched Update** tab, set **WhenMatched Update Action** to **update** and **Merge Condition** to ``source.IS_DELETED = 'False'``. Rows that are not deleted are updated as before.

.. figure:: ../_assets/cdc/cdc-cs3-deltamerge1.png
   :alt: The When Matched Update tab of the Delta Merge node
   :width: 80%

On the **When Matched Delete** tab, set **WhenMatched Delete Action** to **delete** and **WhenMatched Delete Condition** to ``source.IS_DELETED = 'True'``. Rows marked as deleted are removed from the Delta table.

.. figure:: ../_assets/cdc/cdc-cs3-deltamerge2.png
   :alt: The When Matched Delete tab of the Delta Merge node
   :width: 80%

Run the workflow. It reads the deleted row:

.. figure:: ../_assets/cdc/cdc-cs3-printop.png
   :alt: The deleted row read by the fourth run
   :width: 60%

Employee 3 is now gone from the Delta table:

.. figure:: ../_assets/cdc/cdc-cs3-mergeop.png
   :alt: The Delta table without employee 3
   :width: 60%

To see all four runs, click **History** on the feed's card on the **CDC** page. See :ref:`cdc-feed-page`.
