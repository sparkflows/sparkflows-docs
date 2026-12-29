Pivot
================

A pivot turns the values of one column into new columns, so that you can compare groups side by side. This tutorial uses the Titanic dataset to find the average age of men and women in each ticket class.

.. contents::
   :depth: 2


Pivoting Titanic Data
-------------------------

The below workflow:

* Reads the Titanic dataset.
* Prints the data as it is.
* Pivots the data and works out the average age.
* Prints the new table.


.. figure:: ../../_assets/tutorials/data-exploration/pivot/Overview.PNG
   :alt: Pivot
   :width: 100%


Printing the Raw Dataset
-----------------------------------

The ``Print N Rows`` processor prints the first few rows, so that you can see the data before the pivot.

Processor Output
^^^^^^^^^^^^^^^^^^^^^^^^^

.. figure:: ../../_assets/tutorials/data-exploration/pivot/Print1_Output.PNG
   :alt: Pivot
   :width: 80%


Pivoting the Dataset
-----------------------------------

The ``Pivot By`` processor needs three things:

* **Grouping Columns:** The new table has one row for each value of this column. Here, it is ``Pclass``.
* **Aggregate Columns:** The numbers to put in the table and how to combine them. Here, it is the average (``avg``) of ``Age``.
* **Pivot Column:** Each value of this column becomes a new column. Here, ``Sex`` gives the columns ``female`` and ``male``.

Aggregate Tab
^^^^^^^^^^^^^^^^^^^^^^^^^

.. figure:: ../../_assets/tutorials/data-exploration/pivot/Pivot1_Config.PNG
   :alt: Pivot
   :width: 80%

Pivot Tab
^^^^^^^^^^^^^^^^^^^^^^^^^

.. figure:: ../../_assets/tutorials/data-exploration/pivot/Pivot2_Config.PNG
   :alt: Pivot
   :width: 80%


Printing the Pivoted Dataset
-----------------------------------

The new table has one row for each ticket class. In first class, for example, the average age was about 35 for women and 41 for men.

Processor Output
^^^^^^^^^^^^^^^^^^^^^^^^^

.. figure:: ../../_assets/tutorials/data-exploration/pivot/Print2_Output.PNG
   :alt: Pivot
   :width: 80%
