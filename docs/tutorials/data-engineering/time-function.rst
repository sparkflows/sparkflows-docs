Time Functions
==============

When you work with dates, it often helps to have the year, month or hour in its own column. You can then group your data by month, or use these columns to train a model. The ``Time Functions`` processor adds these columns for you.


Workflow for Applying Time Functions
------------------------------------

The sample workflow below adds new date and time columns to a dataset.

.. figure:: ../../_assets/tutorials/data-cleaning/convert-to-timestamps/timefun-wf.png
   :alt: Convert To Timestamps
   :width: 100%

In the above workflow:

- The ``Read CSV`` processor reads the data.
- The ``String To Date`` processor changes the ``trans_dt`` column from text to a timestamp.
- The ``Time Functions`` processor takes the timestamp and adds a new column for each part you choose.

Reading from Dataset
---------------------

It reads the sample file. The dates in ``trans_dt`` are stored as text.

Processor Configuration
^^^^^^^^^^^^^^^^^^^^^^^

.. figure:: ../../_assets/tutorials/data-cleaning/convert-to-timestamps/read-config.png
   :alt: Convert To Timestamps
   :width: 80%

Processor Output
^^^^^^^^^^^^^^^^

.. figure:: ../../_assets/tutorials/data-cleaning/convert-to-timestamps/read-output.png
   :alt: Convert To Timestamps
   :width: 80%

Prints the Dataset
------------------

It prints the data before any changes are made.


Convert To Timestamps
---------------------

The ``String To Date`` processor reads the text in ``trans_dt`` with the format ``yyyy-MM-dd HH:mm:ss`` and adds a new timestamp column called ``trans_timestamp``.

Processor Configuration
^^^^^^^^^^^^^^^^^^^^^^^

.. figure:: ../../_assets/tutorials/data-cleaning/convert-to-timestamps/string-to-date-config.png
   :alt: Convert To Timestamps
   :width: 80%

Processor Output
^^^^^^^^^^^^^^^^

.. figure:: ../../_assets/tutorials/data-cleaning/convert-to-timestamps/string-to-date-output.png
   :alt: Convert To Timestamps
   :width: 80%

Apply Time Functions
--------------------

Select the timestamp column and tick the parts you want. Here, year, month, day of month, quarter, hour and minute are added.

Processor Configuration
^^^^^^^^^^^^^^^^^^^^^^^

.. figure:: ../../_assets/tutorials/data-cleaning/convert-to-timestamps/timefun-config.png
   :alt: Convert To Timestamps
   :width: 80%

Processor Output
^^^^^^^^^^^^^^^^

.. figure:: ../../_assets/tutorials/data-cleaning/convert-to-timestamps/timefun-output.png
   :alt: Convert To Timestamps
   :width: 80%

Prints the Result
------------------

It prints the data with the new columns.
