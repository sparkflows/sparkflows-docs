Data Cleaning
=============

This workflow fills the empty cells in a dataset. It then turns text values such as ``F``/``M`` and ``Y``/``N`` into numbers.


Workflow
--------

The below workflow:

* Reads data from a dataset.
* Fills the empty cells in each column with a fixed value.
* Converts text columns to index numbers.
* Converts gender to a number.
* Replaces the values in gender and Family with ``0/1``.


.. figure:: ../../_assets/tutorials/data-engineering/data-cleaning/data-cleaning-WF.png
   :alt: DataCleaning
   :width: 100%

Reading from Dataset
---------------------

It reads the CSV file. Some of the cells are empty.


Processor Output
^^^^^^^^^^^^^^^^

.. figure:: ../../_assets/tutorials/data-engineering/data-cleaning/read-output.png
   :alt: DataCleaning
   :width: 80%


Handling Null Values
--------------------

The ``Replace Missing Value With Constant`` processor fills the empty cells with the value you set for each column. For example, an empty ``name`` becomes ``TEMP_NAME``.

Processor Configuration
^^^^^^^^^^^^^^^^^^^^^^^

.. figure:: ../../_assets/tutorials/data-engineering/data-cleaning/handle-null-val-config.png
   :alt: DataCleaning
   :width: 80%

Processor Output
^^^^^^^^^^^^^^^^

.. figure:: ../../_assets/tutorials/data-engineering/data-cleaning/handle-null-val-output.png
   :width: 80%


Convert Strings to Integer Indexes
----------------------------------

The ``String Indexer`` processor adds a new index column for each selected column. The most common value gets 0, the next one gets 1, and so on.

Processor Configuration
^^^^^^^^^^^^^^^^^^^^^^^

.. figure:: ../../_assets/tutorials/data-engineering/data-cleaning/string-to-int-config.png
   :alt: DataCleaning
   :width: 80%

Processor Output
^^^^^^^^^^^^^^^^

.. figure:: ../../_assets/tutorials/data-engineering/data-cleaning/string-to-int-output.png
   :width: 80%


Convert Gender to Integer Values
--------------------------------

The ``Case When`` processor sets a value based on a condition. Here, it adds the column ``gender_new``, with 1 for ``F`` and 0 for ``M``.

Processor Configuration
^^^^^^^^^^^^^^^^^^^^^^^

.. figure:: ../../_assets/tutorials/data-engineering/data-cleaning/gender-to-int-config.png
   :alt: DataCleaning
   :width: 80%

Processor Output
^^^^^^^^^^^^^^^^

.. figure:: ../../_assets/tutorials/data-engineering/data-cleaning/gender-to-int-output.png
   :alt: DataCleaning
   :width: 80%

Replace Gender and Family with 0/1
----------------------------------

The ``Find And Replace Using Regex Advanced`` processor changes ``M`` to 0 and ``F`` to 1 in ``gender``, and ``N`` to 0 and ``Y`` to 1 in ``Family``.

Processor Configuration
^^^^^^^^^^^^^^^^^^^^^^^

.. figure:: ../../_assets/tutorials/data-engineering/data-cleaning/replace-gender-config.png
   :alt: DataCleaning
   :width: 80%

Processor Output
^^^^^^^^^^^^^^^^

.. figure:: ../../_assets/tutorials/data-engineering/data-cleaning/replace-gender-output.png
   :alt: DataCleaning
   :width: 80%


Prints the Results
------------------

It prints the first few rows of each result.
