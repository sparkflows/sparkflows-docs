Data Validation II
==================

This workflow runs several checks on each row:

* Rows that pass every check go to the first output.
* Rows that fail a check go to the second output.

Validations
-----------
.. list-table::
   :header-rows: 1
   :widths: 25 75

   * - Column
     - Check
   * - ``email``
     - Must be a valid email address.
   * - ``date``
     - Must look like ``yyyy-MM-dd`` or ``dd-MM-yyyy``.
   * - ``f1``
     - Must be greater than 0 and less than 101.
   * - ``name``
     - Must be shorter than 20 characters.

Workflow
--------

The below workflow:

* Reads data from a CSV file.
* Removes extra spaces from the name column.
* Runs the checks on each row.
* Prints the valid rows and the invalid rows separately.

.. figure:: ../../_assets/tutorials/data-engineering/data-validation-multiple/validation-multiple-wf.png
   :alt: Data Validation Multiple
   :width: 100%

Reading from CSV File
---------------------

It reads a CSV file with 6 rows.

Processor Configuration
^^^^^^^^^^^^^^^^^^^^^^^

.. figure:: ../../_assets/tutorials/data-engineering/data-validation-multiple/read-config.png
   :alt: Data Validation Multiple
   :width: 80%


Processor Output
^^^^^^^^^^^^^^^^

.. figure:: ../../_assets/tutorials/data-engineering/data-validation-multiple/read-output.png
   :alt: Data Validation Multiple
   :width: 80%

String Functions
----------------

The ``String Functions`` processor removes extra spaces from the ``name`` column with the ``trim`` function.

Processor Configuration
^^^^^^^^^^^^^^^^^^^^^^^

.. figure:: ../../_assets/tutorials/data-engineering/data-validation-multiple/string-config.png
   :alt: Data Validation Multiple
   :width: 80%

Processor Output
^^^^^^^^^^^^^^^^

.. figure:: ../../_assets/tutorials/data-engineering/data-validation-multiple/string-output.png
   :alt: Data Validation Multiple
   :width: 80%


Performing Validation
---------------------

The ``Validate Fields Advanced`` processor runs all the checks. Each line has one column and its checks, and you can join two checks with ``AND`` or ``OR``.

Processor Configuration
^^^^^^^^^^^^^^^^^^^^^^^

.. figure:: ../../_assets/tutorials/data-engineering/data-validation-multiple/validation-multi-config.png
   :alt: Data Validation Multiple
   :width: 100%


Processor Output
^^^^^^^^^^^^^^^^

.. figure:: ../../_assets/tutorials/data-engineering/data-validation-multiple/validation-multi-output.png
   :alt: Data Validation Multiple
   :width: 80%

The processor adds two columns. ``validation_result`` is 1 for a valid row and 0 for an invalid row, and ``validation_result_reason`` says what is wrong.

Prints the Valid Records
------------------------

Four rows pass every check.

Processor Output
^^^^^^^^^^^^^^^^

.. figure:: ../../_assets/tutorials/data-engineering/data-validation-multiple/print-valid.png
   :alt: Data Validation Multiple
   :width: 80%


Prints the Invalid Records
--------------------------

Two rows fail. One has a wrong email address and the other has a date in a different format.

Processor Output
^^^^^^^^^^^^^^^^

.. figure:: ../../_assets/tutorials/data-engineering/data-validation-multiple/print-invalid.png
   :alt: Data Validation Multiple
   :width: 80%

Scroll to the right to see the reason for each row:

.. figure:: ../../_assets/tutorials/data-engineering/data-validation-multiple/print-invalid-reason.png
   :alt: Data Validation Multiple
   :width: 80%
