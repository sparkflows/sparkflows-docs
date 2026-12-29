Remove Duplicate Rows
=====================

This workflow reads a CSV file, removes the duplicate rows and prints the result.

Workflow
--------

The below workflow:

* Reads data from a CSV file.
* Removes the duplicate rows.
* Prints the result.

.. figure:: ../../_assets/tutorials/data-cleaning/remove-duplicate-rows/remove-wf.png
   :alt: Remove Duplicate Rows
   :width: 80%

Reading from CSV file
---------------------

It reads the file ``duplicate.csv``, which has 7 rows.

Processor Configuration
^^^^^^^^^^^^^^^^^^^^^^^

.. figure:: ../../_assets/tutorials/data-cleaning/remove-duplicate-rows/read-config.png
   :alt: Remove Duplicate Rows
   :width: 80%


Processor Output
^^^^^^^^^^^^^^^^

.. figure:: ../../_assets/tutorials/data-cleaning/remove-duplicate-rows/read-output.png
   :alt: Remove Duplicate Rows
   :width: 80%

Remove Duplicate Rows
---------------------

You choose the columns to compare. Here, only ``c1`` is selected, so rows with the same value in ``c1`` count as duplicates. **Order** is set to ``first``, so the first row of each group is kept. Of the 7 rows, 3 are left.

Processor Configuration
^^^^^^^^^^^^^^^^^^^^^^^

.. figure:: ../../_assets/tutorials/data-cleaning/remove-duplicate-rows/remove-config.png
   :alt: Remove Duplicate Rows
   :width: 80%

Processor Output
^^^^^^^^^^^^^^^^

.. figure:: ../../_assets/tutorials/data-cleaning/remove-duplicate-rows/remove-output.png
   :alt: Remove Duplicate Rows
   :width: 80%

Print the Results
------------------

It prints the rows that are left.


Processor Configuration
^^^^^^^^^^^^^^^^^^^^^^^

.. figure:: ../../_assets/tutorials/data-cleaning/remove-duplicate-rows/print-config.png
   :alt: Remove Duplicate Rows
   :width: 80%

Processor Output
^^^^^^^^^^^^^^^^

.. figure:: ../../_assets/tutorials/data-cleaning/remove-duplicate-rows/print-output.png
   :alt: Remove Duplicate Rows
   :width: 80%
