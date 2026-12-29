String Functions
================

String functions change the text in your columns. With the ``String Functions`` processor you can change text to upper or lower case, remove extra spaces and more.

Workflow
--------

The sample workflow below applies a different function to each of two columns.


.. figure:: ../../_assets/tutorials/etl/string-functions-multiple/6.PNG
   :alt: String Functions Multiple
   :width: 80%

Reading from Dataset
--------------------

It reads the file ``housing.csv``.

Processor Configuration
^^^^^^^^^^^^^^^^^^^^^^^

.. figure:: ../../_assets/tutorials/etl/string-functions-multiple/7.PNG
   :alt: String Functions Multiple
   :width: 80%

Processor Output
^^^^^^^^^^^^^^^^

.. figure:: ../../_assets/tutorials/etl/string-functions-multiple/8.PNG
   :alt: String Functions Multiple
   :width: 80%

Apply String Functions
----------------------

The ``String Functions`` processor changes the ``driveway`` column to upper case and removes extra spaces from the ``gashw`` column. **Replace Existing Cols** is set to ``false``, so the results go into two new columns, ``driveway_upper`` and ``gashw_trim``.

Processor Configuration
^^^^^^^^^^^^^^^^^^^^^^^

.. figure:: ../../_assets/tutorials/etl/string-functions-multiple/9.PNG
   :alt: String Functions Multiple
   :width: 80%

Processor Output
^^^^^^^^^^^^^^^^

.. figure:: ../../_assets/tutorials/etl/string-functions-multiple/10.PNG
   :alt: String Functions Multiple
   :width: 80%
