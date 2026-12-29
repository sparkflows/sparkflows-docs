REST API Read and Parse CSV
===========================

This workflow reads a CSV file from a URL, splits each line into columns and prints the result.

Workflow
--------

The below workflow:

* Reads the file from the URL.
* Prints the first few lines.
* Splits each line into columns.
* Keeps the first six rows of data.
* Prints the result.

.. figure:: ../../_assets/tutorials/data-engineering/rest-csv-reader-and-parse/1.PNG
   :alt: ReadandParse
   :width: 100%

Reading from URL
---------------------

The ``Read URL Text File`` processor downloads the file from the URL you give. Each line of the file becomes one row.


Processor Configuration
^^^^^^^^^^^^^^^^^^^^^^^

.. figure:: ../../_assets/tutorials/data-engineering/rest-csv-reader-and-parse/2.PNG
   :alt: ReadandParse
   :width: 80%


Processor Output
^^^^^^^^^^^^^^^^

.. figure:: ../../_assets/tutorials/data-engineering/rest-csv-reader-and-parse/3.PNG
   :alt: ReadandParse
   :width: 80%

Prints the Records
------------------

It prints the first few lines, just as they are in the file.


Splitting the Lines Into Columns
--------------------------------

The ``Field Splitter`` processor splits each line at the comma. The pieces go into five new columns: ``sepal_length``, ``sepal_width``, ``petal_length``, ``petal_width`` and ``species``.

Processor Configuration
^^^^^^^^^^^^^^^^^^^^^^^

.. figure:: ../../_assets/tutorials/data-engineering/rest-csv-reader-and-parse/4.PNG
   :alt: ReadandParse
   :width: 80%

Processor Output
^^^^^^^^^^^^^^^^

.. figure:: ../../_assets/tutorials/data-engineering/rest-csv-reader-and-parse/5.PNG
   :alt: ReadandParse
   :width: 80%

Row Filter by Index
-------------------

The ``Row Filter By Index`` processor keeps only the row numbers you list in **Indexes**. Row 0 is the line with the column names. Here, the list is 1 to 6, so the column names are dropped and the first six rows of data stay.


Processor Configuration
^^^^^^^^^^^^^^^^^^^^^^^

.. figure:: ../../_assets/tutorials/data-engineering/rest-csv-reader-and-parse/6.PNG
   :alt: ReadandParse
   :width: 80%

Processor Output
^^^^^^^^^^^^^^^^

.. figure:: ../../_assets/tutorials/data-engineering/rest-csv-reader-and-parse/7.PNG
   :alt: ReadandParse
   :width: 80%


Prints the Result
------------------

It prints the rows that are left.
