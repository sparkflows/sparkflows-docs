
Drop Rows With Null
===================

This sample workflow drops every row that has an empty cell (a null value).


Workflow
--------

The below workflow:

* Reads data from a CSV file.
* Drops the rows that have a null value in any column.
* Prints the rows that are left.

.. figure:: ../../_assets/tutorials/data-cleaning/drop-rows-with-null/dropnull-wf.png
   :alt: Drop Rows With Null
   :width: 80%

Reading from CSV File
---------------------

It reads a CSV file with 8 rows. Some of the cells are empty.

Processor Configuration
^^^^^^^^^^^^^^^^^^^^^^^

.. figure:: ../../_assets/tutorials/data-cleaning/drop-rows-with-null/read-config.png
   :alt: Drop Rows With Null
   :width: 80%


Processor Output
^^^^^^^^^^^^^^^^

.. figure:: ../../_assets/tutorials/data-cleaning/drop-rows-with-null/read-output.png
   :alt: Drop Rows With Null
   :width: 80%

Dropping rows with null
-----------------------

It drops the rows that have a null value in any column. There is nothing to set up. Of the 8 rows, 3 are left.

Processor Configuration
^^^^^^^^^^^^^^^^^^^^^^^

.. figure:: ../../_assets/tutorials/data-cleaning/drop-rows-with-null/dropnull-config.png
   :alt: Drop Rows With Null
   :width: 80%

Processor Output
^^^^^^^^^^^^^^^^

.. figure:: ../../_assets/tutorials/data-cleaning/drop-rows-with-null/dropnull-output.png
   :alt: Drop Rows With Null
   :width: 80%
