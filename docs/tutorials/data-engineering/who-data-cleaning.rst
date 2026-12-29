WHO Life Expectancy Data Cleaning
=================================

This workflow shows how to clean the WHO Life Expectancy dataset with Sparkflows.

Workflow
--------
The below workflow:

* Reads the WHO Life Expectancy dataset.
* Counts the empty (NULL) values in each column.
* Drops two columns that have many NULL values.
* Fills the other NULL values with the average of the column.
* Turns text columns into numbers.
* Flags rows with values that look wrong.
* Flags outliers in the life expectancy column.

.. figure:: ../../_assets/tutorials/data-engineering/who-data-cleaning/Overview.PNG
   :alt: WHO Life Expectancy Data Cleaning
   :width: 100%

Reading WHO Life Expectancy Dataset
-----------------------------------

It reads the WHO Life Expectancy dataset.

Processor Output
^^^^^^^^^^^^^^^^^^

.. figure:: ../../_assets/tutorials/data-engineering/who-data-cleaning/DatasetStructured_Output.PNG
   :alt: WHO Life Expectancy Data Cleaning
   :width: 80%


Counting Number of NULL Values in Columns
-----------------------------------------

The ``Null Values In Column`` processor shows how many NULL values each selected column has, as a number and as a percentage. ``Hepatitis_B``, for example, is empty in 17.8% of the rows.

Processor Configuration
^^^^^^^^^^^^^^^^^^^^^^^

.. figure:: ../../_assets/tutorials/data-engineering/who-data-cleaning/NullValues_Config.PNG
   :alt: WHO Life Expectancy Data Cleaning
   :width: 80%


Processor Output
^^^^^^^^^^^^^^^^

.. figure:: ../../_assets/tutorials/data-engineering/who-data-cleaning/NullValues_Output.PNG
   :alt: WHO Life Expectancy Data Cleaning
   :width: 80%


Dropping Columns With Too Many NULL Values
------------------------------------------

The ``Drop Columns`` processor removes the columns you select. Here, these are ``Hepatitis_B`` and ``Population``.


Processor Configuration
^^^^^^^^^^^^^^^^^^^^^^^

.. figure:: ../../_assets/tutorials/data-engineering/who-data-cleaning/DropColumns_Config.PNG
   :alt: WHO Life Expectancy Data Cleaning
   :width: 80%

Imputing Mean Values to Replace Remaining NULL Values
-----------------------------------------------------

The ``Impute With Mean Value`` step fills each NULL value with the average of its column. It uses the ``Replace Missing Value With Mean`` processor.


Processor Configuration
^^^^^^^^^^^^^^^^^^^^^^^

.. figure:: ../../_assets/tutorials/data-engineering/who-data-cleaning/ImputeMean_Config.PNG
   :alt: WHO Life Expectancy Data Cleaning
   :width: 80%

Indexing String Values into Numeric Values
------------------------------------------

The ``String Indexer`` processor gives each text value a number and puts it in a new column. Here, ``Country`` gets ``Country_Index`` and ``Status`` gets ``Status_Index``.


Processor Configuration
^^^^^^^^^^^^^^^^^^^^^^^

.. figure:: ../../_assets/tutorials/data-engineering/who-data-cleaning/StringIndex_Config.PNG
   :alt: WHO Life Expectancy Data Cleaning
   :width: 80%


Processor Output
^^^^^^^^^^^^^^^^

.. figure:: ../../_assets/tutorials/data-engineering/who-data-cleaning/StringIndex_Output.PNG
   :alt: WHO Life Expectancy Data Cleaning
   :width: 80%


Creating a Flag for Potentially Inaccurate Data
-----------------------------------------------

The ``Case When`` processor adds a new column and fills it based on your conditions. Here, ``Inaccuracy_Flag`` is 1 when a value cannot be right:

* ``Adult_Mortality`` or ``Infant_Deaths`` is above 999.
* ``Polio`` or ``Diphtheria`` is above 100.

For all other rows it is 0.


Processor Configuration
^^^^^^^^^^^^^^^^^^^^^^^

.. figure:: ../../_assets/tutorials/data-engineering/who-data-cleaning/CaseWhen_Config.PNG
   :alt: WHO Life Expectancy Data Cleaning
   :width: 80%


Processor Output
^^^^^^^^^^^^^^^^

.. figure:: ../../_assets/tutorials/data-engineering/who-data-cleaning/CaseWhen_Output.PNG
   :alt: WHO Life Expectancy Data Cleaning
   :width: 80%


Creating a Flag for Outliers in Output Column
---------------------------------------------

The ``Flag Outlier`` processor finds values that are much higher or lower than the rest, using the box and whisker method. It adds the column ``is_Life_Expectancy_outlier``, with ``YES`` for outliers and ``NO`` for all other rows.


Processor Configuration
^^^^^^^^^^^^^^^^^^^^^^^

.. figure:: ../../_assets/tutorials/data-engineering/who-data-cleaning/FlagOutlier_Config.PNG
   :alt: WHO Life Expectancy Data Cleaning
   :width: 80%


Processor Output
^^^^^^^^^^^^^^^^

.. figure:: ../../_assets/tutorials/data-engineering/who-data-cleaning/FlagOutlier_Output.PNG
   :alt: WHO Life Expectancy Data Cleaning
   :width: 80%
