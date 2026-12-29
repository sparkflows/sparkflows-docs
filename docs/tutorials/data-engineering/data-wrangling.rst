Data Wrangling
==============

Data wrangling means getting raw data into the shape you need. This workflow reads a dataset, changes it with a few simple rules and prints the result.

Workflow
--------

The below workflow:

* Reads data from a dataset.
* Applies the rules you write, one after the other.
* Prints the result.

.. figure:: ../../_assets/tutorials/data-engineering/data-wrangling/wrangle-wf.png
   :alt: data-wrangling
   :width: 80%

Reading from Dataset
---------------------

It reads the file ``housing.csv``.


Processor Output
^^^^^^^^^^^^^^^^

.. figure:: ../../_assets/tutorials/data-engineering/data-wrangling/input.png
   :alt: data-wrangling
   :width: 80%


Data Wrangling
--------------

In the ``Data Wrangling`` processor, write one rule per line and end each rule with a semicolon. The list on the right shows examples that you can use. Here, there are four rules:

.. list-table::
   :header-rows: 1
   :widths: 50 50

   * - Rule
     - What it does
   * - ``substring col:driveway 1 2;``
     - Puts the first two letters of ``driveway`` in a new column, ``substring_column``.
   * - ``drop col:id;``
     - Drops the ``id`` column.
   * - ``rename col:recroom to recreationroom;``
     - Renames ``recroom``.
   * - ``rename col:airco to airconditioning;``
     - Renames ``airco``.

Processor Configuration
^^^^^^^^^^^^^^^^^^^^^^^

.. figure:: ../../_assets/tutorials/data-engineering/data-wrangling/wrangle-config.png
   :alt: data-wrangling
   :width: 80%

Processor Output
^^^^^^^^^^^^^^^^

.. figure:: ../../_assets/tutorials/data-engineering/data-wrangling/output.png
   :alt: data-wrangling
   :width: 80%


Prints the Results
------------------

It prints the first few rows.
