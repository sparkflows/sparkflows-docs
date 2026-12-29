Titanic Data Cleaning and Wrangling
===================================

This workflow shows how to clean the Titanic dataset and pick out the rows you want.

Workflow
--------
The below workflow:

* Reads the Titanic dataset.
* Drops the rows that have empty cells.
* Keeps the rows where the age is filled in.
* Changes the Age column to a whole number.
* Keeps only the women who are older than 30.

.. figure:: ../../_assets/tutorials/data-engineering/titanic-data-cleaning/10.PNG
   :alt: Titanic Data Cleaning
   :width: 100%

Reading Titanic dataset
-----------------------

It reads the Titanic dataset, which has 891 rows.

Processor Output
^^^^^^^^^^^^^^^^

.. figure:: ../../_assets/tutorials/data-engineering/titanic-data-cleaning/11.PNG
   :alt: Titanic Data Cleaning
   :width: 80%


Dropping the rows with null values
----------------------------------

The ``Drop Rows With Null`` processor drops the rows that have an empty cell. 183 rows are left.

Processor Configuration
^^^^^^^^^^^^^^^^^^^^^^^

.. figure:: ../../_assets/tutorials/data-engineering/titanic-data-cleaning/12.PNG
   :alt: Titanic Data Cleaning
   :width: 80%

Processor Output
^^^^^^^^^^^^^^^^

.. figure:: ../../_assets/tutorials/data-engineering/titanic-data-cleaning/13.PNG
   :alt: Titanic Data Cleaning
   :width: 80%


Filter by string length
-----------------------

The ``Filter By String Length`` processor keeps the rows where the length of a value is between the minimum and the maximum. Here, ``Age`` must have at least one character, so rows with no age are removed. The step before has already dropped these rows, so 183 rows are still there.


Processor Configuration
^^^^^^^^^^^^^^^^^^^^^^^

.. figure:: ../../_assets/tutorials/data-engineering/titanic-data-cleaning/14.PNG
   :alt: Titanic Data Cleaning
   :width: 80%

Processor Output
^^^^^^^^^^^^^^^^

.. figure:: ../../_assets/tutorials/data-engineering/titanic-data-cleaning/15.PNG
   :alt: Titanic Data Cleaning
   :width: 80%

Convert Age to Integer
----------------------

The ``Cast Column Type`` processor changes the ``Age`` column from text to a whole number.

Processor Configuration
^^^^^^^^^^^^^^^^^^^^^^^

.. figure:: ../../_assets/tutorials/data-engineering/titanic-data-cleaning/16.PNG
   :alt: Titanic Data Cleaning
   :width: 80%


Processor Output
^^^^^^^^^^^^^^^^

.. figure:: ../../_assets/tutorials/data-engineering/titanic-data-cleaning/17.PNG
   :alt: Titanic Data Cleaning
   :width: 80%

Get Rows of Interest
--------------------

The ``Row Filter`` processor keeps the rows that match a condition. Here, it keeps the women who are older than 30, which leaves 47 rows.


Processor Configuration
^^^^^^^^^^^^^^^^^^^^^^^

.. figure:: ../../_assets/tutorials/data-engineering/titanic-data-cleaning/18.PNG
   :alt: Titanic Data Cleaning
   :width: 80%


Processor Output
^^^^^^^^^^^^^^^^

.. figure:: ../../_assets/tutorials/data-engineering/titanic-data-cleaning/19.PNG
   :alt: Titanic Data Cleaning
   :width: 80%


Prints the result
-----------------

It prints the first few rows.
