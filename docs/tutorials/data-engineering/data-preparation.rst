Data Preparation
================

Data preparation means cleaning raw data and getting it ready to use. This tutorial does it step by step with the Titanic dataset.


Workflow
--------

Below is the workflow. It does the following:

* Reads data from the dataset.
* Drops the rows that have empty cells.
* Keeps the rows where the age is filled in.
* Changes the Age column to a whole number.
* Keeps only the women who are older than 30.
* Prints the first few rows.


.. figure:: ../../_assets/tutorials/data-engineering/data-preparation-1/adv-data-prep-wf.png
   :alt: DataPreparation
   :width: 100%

Reading from Dataset
---------------------

It reads the Titanic dataset, which has 891 rows.


Processor Configuration
^^^^^^^^^^^^^^^^^^^^^^^

.. figure:: ../../_assets/tutorials/data-engineering/data-preparation-1/dataset-config.png
   :alt: DataPreparation
   :width: 80%


Processor Output
^^^^^^^^^^^^^^^^

.. figure:: ../../_assets/tutorials/data-engineering/data-preparation-1/dataset-output.png
   :alt: DataPreparation
   :width: 80%


Drop Rows with Null
-------------------

The ``Drop Rows With Null`` processor drops every row that has an empty cell. 183 rows are left.

Processor Configuration
^^^^^^^^^^^^^^^^^^^^^^^

.. figure:: ../../_assets/tutorials/data-engineering/data-preparation-1/dropnullrows-config.png
   :alt: DataPreparation
   :width: 80%

Processor Output
^^^^^^^^^^^^^^^^

.. figure:: ../../_assets/tutorials/data-engineering/data-preparation-1/droprowswithnull-output.png
   :alt: DataPreparation
   :width: 80%


Filter by String Length
-----------------------

The ``Filter By String Length`` processor keeps the rows where the length of a value is between the minimum and the maximum. Here, it makes sure that ``Age`` is filled in.

Processor Configuration
^^^^^^^^^^^^^^^^^^^^^^^

.. figure:: ../../_assets/tutorials/data-engineering/data-preparation-1/filterbystringlth-config.png
   :alt: DataPreparation
   :width: 80%

Processor Output
^^^^^^^^^^^^^^^^

.. figure:: ../../_assets/tutorials/data-engineering/data-preparation-1/filterbystringlth-output.png
   :alt: DataPreparation
   :width: 80%

Convert Age to Integer
----------------------

The ``Cast Column Type`` processor changes the data type of a column. Here, ``Age`` changes from text to a whole number.

Processor Configuration
^^^^^^^^^^^^^^^^^^^^^^^

.. figure:: ../../_assets/tutorials/data-engineering/data-preparation-1/convrtagetoint-config.png
   :alt: DataPreparation
   :width: 80%


Processor Output
^^^^^^^^^^^^^^^^

.. figure:: ../../_assets/tutorials/data-engineering/data-preparation-1/convrtagetoint-output.png
   :alt: DataPreparation
   :width: 80%


Get Rows of Interest
--------------------

The ``Row Filter`` processor keeps the rows that match a condition. Here, it keeps the women who are older than 30, which leaves 47 rows.

Processor Configuration
^^^^^^^^^^^^^^^^^^^^^^^

.. figure:: ../../_assets/tutorials/data-engineering/data-preparation-1/getrowsofint-config.png
   :alt: DataPreparation
   :width: 80%


Processor Output
^^^^^^^^^^^^^^^^

.. figure:: ../../_assets/tutorials/data-engineering/data-preparation-1/getrowsofint-output.png
   :alt: DataPreparation
   :width: 80%


The ``Print N Rows`` processor then prints the result.
