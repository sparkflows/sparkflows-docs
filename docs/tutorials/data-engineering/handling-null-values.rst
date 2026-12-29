Handling Null Values
====================

This sample workflow fills the empty cells (null values) of a dataset with fixed values. It then turns text values such as ``F`` and ``M`` into numbers.


Workflow
--------

The below workflow:

* Reads data from a CSV file.
* Fills the empty cells in each column with a fixed value.
* Turns text values into numbers in three different ways:

  * With the ``String Indexer`` processor.
  * With the ``Case When`` processor.
  * With the ``Find And Replace Using Regex Advanced`` processor.

.. figure:: ../../_assets/tutorials/data-cleaning/handling-null-values/Impute_wf.PNG
   :alt: Handling Null Values
   :width: 100%

Reading from CSV File
---------------------

It reads the CSV file ``data-with-nulls.csv``.

Processor Configuration
^^^^^^^^^^^^^^^^^^^^^^^

.. figure:: ../../_assets/tutorials/data-cleaning/handling-null-values/impute_csv_config.PNG
   :alt: Handling Null Values
   :width: 80%

Processor Output
^^^^^^^^^^^^^^^^

.. figure:: ../../_assets/tutorials/data-cleaning/handling-null-values/impute_csv_output.PNG
   :alt: Handling Null Values
   :width: 80%

Replacing null values
---------------------

The ``Replace Missing Value With Constant`` processor fills the empty cells with the value you set for each column. For example, an empty ``name`` becomes ``TEMP_NAME``.

Processor Configuration
^^^^^^^^^^^^^^^^^^^^^^^

.. figure:: ../../_assets/tutorials/data-cleaning/handling-null-values/impute_null_config.PNG
   :alt: Handling Null Values
   :width: 80%

Processor Output
^^^^^^^^^^^^^^^^

.. figure:: ../../_assets/tutorials/data-cleaning/handling-null-values/impute_null_output.PNG
   :alt: Handling Null Values
   :width: 80%

Converting to Numbers Using String Indexer
------------------------------------------

The ``String Indexer`` processor adds a new index column for each selected column. The most common value gets 0, the next one gets 1, and so on.

Processor Configuration
^^^^^^^^^^^^^^^^^^^^^^^

.. figure:: ../../_assets/tutorials/data-cleaning/handling-null-values/impute_string_config.PNG
   :alt: Handling Null Values
   :width: 80%

Processor Output
^^^^^^^^^^^^^^^^

.. figure:: ../../_assets/tutorials/data-cleaning/handling-null-values/impute_string_output.PNG
   :alt: Handling Null Values
   :width: 80%


Converting to 0/1 Using Case When
---------------------------------

The ``Case When`` processor sets a value based on a condition. Here, it adds the column ``gender_new``, with 1 for ``F`` and 0 for ``M``.

Processor Configuration
^^^^^^^^^^^^^^^^^^^^^^^

.. figure:: ../../_assets/tutorials/data-cleaning/handling-null-values/impute_convert_config.PNG
   :alt: Handling Null Values
   :width: 80%

Processor Output
^^^^^^^^^^^^^^^^

.. figure:: ../../_assets/tutorials/data-cleaning/handling-null-values/impute_convert_output.PNG
   :alt: Handling Null Values
   :width: 80%


Converting to 0/1 Using Find and Replace
----------------------------------------

The ``Find And Replace Using Regex Advanced`` processor finds a value in a column and replaces it with another one. Here, it changes ``M`` to 0 and ``F`` to 1 in ``gender``, and ``N`` to 0 and ``Y`` to 1 in ``Family``.


Processor Configuration
^^^^^^^^^^^^^^^^^^^^^^^

.. figure:: ../../_assets/tutorials/data-cleaning/handling-null-values/impute_regex_config.PNG
   :alt: Handling Null Values
   :width: 80%

Processor Output
^^^^^^^^^^^^^^^^

.. figure:: ../../_assets/tutorials/data-cleaning/handling-null-values/impute_regex_output.PNG
   :alt: Handling Null Values
   :width: 80%
