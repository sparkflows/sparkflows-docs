Column Filter
=============

This workflow reads a dataset, keeps only the columns you select and prints the result.

Workflow
--------

The below workflow:

* Reads data from a dataset.
* Keeps only the selected columns.
* Prints the result.


.. figure:: ../../_assets/tutorials/data-engineering/column-filter/col-filter-wf.png
   :alt: Column Filter
   :width: 80%

Reading from Dataset
---------------------

It reads the file ``housing.csv``.

Processor Configuration
^^^^^^^^^^^^^^^^^^^^^^^

.. figure:: ../../_assets/tutorials/data-engineering/column-filter/read-config.png
   :alt: Column Filter
   :width: 80%

Processor Output
^^^^^^^^^^^^^^^^

.. figure:: ../../_assets/tutorials/data-engineering/column-filter/read-output.png
   :alt: Column Filter
   :width: 80%


Column Filter
-------------

It keeps the columns you select and leaves out the rest. Here, the five selected columns are ``bedrooms``, ``stories``, ``recroom``, ``gashw`` and ``airco``.

Processor Configuration
^^^^^^^^^^^^^^^^^^^^^^^

.. figure:: ../../_assets/tutorials/data-engineering/column-filter/filter-config.png
   :alt: Column Filter
   :width: 80%

Processor Output
^^^^^^^^^^^^^^^^

.. figure:: ../../_assets/tutorials/data-engineering/column-filter/filter-output.png
   :alt: Column Filter
   :width: 80%

Prints the Result
------------------

It prints the first few rows.
