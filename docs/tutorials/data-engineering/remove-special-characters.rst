Removing Special Characters
===========================

This workflow reads a dataset, removes the special characters from a column and prints the result.

Workflow
--------

The below workflow:

* Reads data from a CSV file.
* Finds the special characters in the ``c0_str`` column and removes them.
* Removes the rows where ``c0_str`` is now empty.
* Prints the result.

.. figure:: ../../_assets/tutorials/data-engineering/remove-special-characters/remove-spcl-wf.png
   :alt: Remove special Characters
   :width: 100%

Reading from Dataset
---------------------

The ``Read CSV`` processor reads the file. The ``c0_str`` column has special characters such as ``-``, ``/`` and ``$``.

Processor Configuration
^^^^^^^^^^^^^^^^^^^^^^^

.. figure:: ../../_assets/tutorials/data-engineering/remove-special-characters/read-config.png
   :alt: Remove special Characters
   :width: 80%

Processor Output
^^^^^^^^^^^^^^^^

.. figure:: ../../_assets/tutorials/data-engineering/remove-special-characters/read-output.png
   :alt: Remove special Characters
   :width: 80%


Remove the Special Characters
-----------------------------

The ``Find And Replace Using Regex`` processor looks for a pattern and replaces it. The pattern ``\W+`` matches everything that is not a letter, a number or an underscore. **Replace** is left empty, so the special characters are simply removed.

Processor Configuration
^^^^^^^^^^^^^^^^^^^^^^^

.. figure:: ../../_assets/tutorials/data-engineering/remove-special-characters/remove-spcl-config.png
   :alt: Remove special Characters
   :width: 80%

Processor Output
^^^^^^^^^^^^^^^^

.. figure:: ../../_assets/tutorials/data-engineering/remove-special-characters/remove-spcl-output.png
   :alt: Remove special Characters
   :width: 80%


Remove the Empty Rows
---------------------

Some values had only special characters, so they are now empty. The ``Row Filter`` processor keeps only the rows where ``c0_str`` still has text. Of the 26 rows, 22 are left.

Processor Configuration
^^^^^^^^^^^^^^^^^^^^^^^

.. figure:: ../../_assets/tutorials/data-engineering/remove-special-characters/row-filter-config.png
   :alt: Remove special Characters
   :width: 80%

Processor Output
^^^^^^^^^^^^^^^^

.. figure:: ../../_assets/tutorials/data-engineering/remove-special-characters/row-filter-output.png
   :alt: Remove special Characters
   :width: 80%


Print the Results
------------------

It prints the first few rows.
