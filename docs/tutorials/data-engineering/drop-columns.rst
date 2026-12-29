Drop Columns
=============

This workflow reads a dataset, drops the columns you do not need and prints the result.

Workflow
--------

The below workflow:

* Reads data from a dataset.
* Drops the selected columns.
* Prints the result.

.. figure:: ../../_assets/tutorials/data-cleaning/drop-columns/drop-col-wf.png
   :alt: Drop Columns
   :width: 80%

Reading from Dataset
---------------------

It reads the file ``housing.csv``.

Processor Configuration
^^^^^^^^^^^^^^^^^^^^^^^

.. figure:: ../../_assets/tutorials/data-cleaning/drop-columns/dataset-config.png
   :alt: Drop Columns
   :width: 80%

Processor Output
^^^^^^^^^^^^^^^^

.. figure:: ../../_assets/tutorials/data-cleaning/drop-columns/dataset-output.png
   :alt: Drop Columns
   :width: 80%

Drop Columns
------------

It drops the columns you select. Here, these are ``lotsize``, ``stories``, ``driveway`` and ``fullbase``, so 9 of the 13 columns are left.

Processor Configuration
^^^^^^^^^^^^^^^^^^^^^^^

.. figure:: ../../_assets/tutorials/data-cleaning/drop-columns/drop-col-config.png
   :alt: Drop Columns
   :width: 80%

Processor Output
^^^^^^^^^^^^^^^^

.. figure:: ../../_assets/tutorials/data-cleaning/drop-columns/drop-col-output.png
   :alt: Drop Columns
   :width: 80%

Prints the Results
------------------

It prints the columns that are left.


Processor Configuration
^^^^^^^^^^^^^^^^^^^^^^^

.. figure:: ../../_assets/tutorials/data-cleaning/drop-columns/print-config.png
   :alt: Drop Columns
   :width: 80%

Processor Output
^^^^^^^^^^^^^^^^

.. figure:: ../../_assets/tutorials/data-cleaning/drop-columns/print-output.png
   :alt: Drop Columns
   :width: 80%
