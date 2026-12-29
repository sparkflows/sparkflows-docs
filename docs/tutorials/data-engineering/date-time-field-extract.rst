Date-Time Field Extract
=======================

This workflow takes the year, month, day, hour and other parts out of a date and puts each one in its own column.

Workflow
--------

The below workflow:

* Reads data from a dataset.
* Takes the year, month, day of month, hour, minute, second and week of year out of the ``Datetime`` column.
* Prints the result.

.. figure:: ../../_assets/tutorials/data-engineering/date-time-field-extract/date-time-wf.png
   :alt: DateTimeFieldExtract
   :width: 80%

Reading from Dataset
---------------------

It reads the file ``jetrail-train.csv``. The ``Datetime`` column has the date and time of each row.

Processor Configuration
^^^^^^^^^^^^^^^^^^^^^^^

.. figure:: ../../_assets/tutorials/data-engineering/date-time-field-extract/read-config.png
   :alt: DateTimeFieldExtract
   :width: 80%

Processor Output
^^^^^^^^^^^^^^^^

.. figure:: ../../_assets/tutorials/data-engineering/date-time-field-extract/read-output.png
   :alt: DateTimeFieldExtract
   :width: 80%


Date-Time Field Extract
-----------------------

Select the date column and set the parts you want to ``true``. Each part is added as a new column, such as ``Datetime_year`` and ``Datetime_month``.

Processor Configuration
^^^^^^^^^^^^^^^^^^^^^^^

.. figure:: ../../_assets/tutorials/data-engineering/date-time-field-extract/date-time-config.png
   :alt: DateTimeFieldExtract
   :width: 80%


Processor Output
^^^^^^^^^^^^^^^^

.. figure:: ../../_assets/tutorials/data-engineering/date-time-field-extract/date-time-output.png
   :alt: DateTimeFieldExtract
   :width: 80%


Prints the Result
------------------

It prints the first few rows.
