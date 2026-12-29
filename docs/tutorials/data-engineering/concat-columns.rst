
Concatenate Columns
===================

This sample workflow joins the values of several columns into one new column.


Workflow
--------

The below workflow:

* Reads data from a file.
* Joins the selected columns, with a separator between the values.
* Prints the result.

.. figure:: ../../_assets/tutorials/data-cleaning/concat-columns/6.PNG
   :alt: Concat Columns
   :width: 80%

Reading from Dataset
--------------------

It reads the Titanic dataset.

Processor Configuration
^^^^^^^^^^^^^^^^^^^^^^^

.. figure:: ../../_assets/tutorials/data-cleaning/concat-columns/7.PNG
   :alt: Concat Columns
   :width: 80%

Processor Output
^^^^^^^^^^^^^^^^

.. figure:: ../../_assets/tutorials/data-cleaning/concat-columns/8.PNG
   :alt: Concat Columns
   :width: 80%

Concatenating Columns
---------------------

It joins the selected columns into one new column.

Processor Configuration
^^^^^^^^^^^^^^^^^^^^^^^

Select the columns in the order you want them joined. Here, the order is ``Name``, ``Sex`` and ``Age``. Then type a name for the new column and the separator to put between the values.

.. figure:: ../../_assets/tutorials/data-cleaning/concat-columns/9.PNG
   :alt: Concat Columns
   :width: 80%

Processor Output
^^^^^^^^^^^^^^^^

.. figure:: ../../_assets/tutorials/data-cleaning/concat-columns/10.PNG
   :alt: Concat Columns
   :width: 80%
