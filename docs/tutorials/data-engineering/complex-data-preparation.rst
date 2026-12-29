Retail Data Preparation
=========================

This tutorial shows a longer workflow that prepares retail sales data. It reads three files, cleans them, joins them and saves the results.

Overview
---------

The workflow has two results. One is a file with the total weekly sales of each store. The other is a file with clean sales data, without unusual values.

Datasets
--------

- ``stores-data-set.csv``: The type and size of each store.
- ``features-data-set.csv``: Details for each store and date, such as temperature, fuel price, markdowns and unemployment.
- ``sales-data-set.csv``: The weekly sales of each department in each store.


Workflow
--------

The below workflow:

- Reads the three files and cleans them.
- Joins them into one table.
- Adds up the sales of each store and date, and saves the result to a CSV file.
- Flags unusual sales values, removes them and saves the rest to a second CSV file.

The workflow is shown below:

.. figure:: ../../_assets/tutorials/data-engineering/data-preparation_1/retail-data-preparation-WF.png
   :alt: Retail Data Preparation
   :width: 100%

Clean the Data
--------------

- ``Row Filter`` removes the rows where ``MarkDown1`` is ``NA``.
- ``Cast To Different Types`` changes ``MarkDown1``, ``CPI`` and ``Unemployment`` from text to numbers.
- ``Drop Columns`` drops ``IsHoliday`` from the sales data, because the features data already has it.

Join the Datasets
-----------------

- The first ``Join Using Columns`` joins the stores and the features on ``Store``.
- The second ``Join Using Columns`` adds the sales, using ``Store`` and ``Date``.

Add Up the Sales
----------------

``Group By`` adds up ``Weekly_Sales`` for each store and date. ``Save CSV`` then saves the result as a CSV file.

Case When
---------

``Case When`` turns the ``IsHoliday`` column into a number. The new column ``IsHoliday_Flag`` is 0 for a holiday week and 1 for all other weeks.

.. figure:: ../../_assets/tutorials/data-engineering/data-preparation_1/case-when-config.png
   :alt: Retail Data Preparation
   :width: 80%

Flag Outlier
------------

``Flag Outlier`` finds sales values that are much higher or lower than the rest:

* **Input Column to flag the outlier:** The column to check. Here, it is ``Weekly_Sales``.
* **Lower Quantile** and **Upper Quantile:** The two points used to work out the normal range. The usual settings are 0.25 and 0.75.

.. figure:: ../../_assets/tutorials/data-engineering/data-preparation_1/flag-outlier-config.png
   :alt: Retail Data Preparation
   :width: 80%

It adds the column ``is_Weekly_Sales_outlier``. The last ``Row Filter`` keeps only the rows where this column is ``NO``, and ``Save CSV`` saves them as a CSV file.
