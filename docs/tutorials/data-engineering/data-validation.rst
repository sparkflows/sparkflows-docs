Data Validation I
=================

This sample workflow checks the email address in each row. Rows with a valid email go one way, and rows with an invalid email go the other way.

Workflow
--------

The below workflow:

* Reads data from a CSV file.
* Checks the email column.
* Prints the valid rows and the invalid rows separately.

.. figure:: ../../_assets/tutorials/data-cleaning/data-validation/validation-wf.png
   :alt: Data Validation
   :width: 100%

Reading from CSV File
---------------------

It reads a CSV file with 6 rows.

Processor Configuration
^^^^^^^^^^^^^^^^^^^^^^^

.. figure:: ../../_assets/tutorials/data-cleaning/data-validation/read-config.png
   :alt: Data Validation
   :width: 80%


Processor Output
^^^^^^^^^^^^^^^^

.. figure:: ../../_assets/tutorials/data-cleaning/data-validation/read-output.png
   :alt: Data Validation
   :width: 80%

Performing Validation
---------------------

The ``Validate Fields`` processor runs a check on a column. Select the column, then the check. Here, ``IS_VALID_EMAIL_ADDRESS`` is used on the ``email`` column. You can add more checks with the **+** button.

Processor Configuration
^^^^^^^^^^^^^^^^^^^^^^^

.. figure:: ../../_assets/tutorials/data-cleaning/data-validation/validation-config.png
   :alt: Data Validation
   :width: 80%


Valid Rows
^^^^^^^^^^

.. figure:: ../../_assets/tutorials/data-cleaning/data-validation/validation-output.png
   :alt: Data Validation
   :width: 80%

Invalid Rows
^^^^^^^^^^^^

One row has the email ``cc@``, which is not a full email address.

.. figure:: ../../_assets/tutorials/data-cleaning/data-validation/invalid-output.png
   :alt: Data Validation
   :width: 80%
