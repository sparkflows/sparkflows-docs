Data Cleaning - Price Elasticity
================================

This tutorial will cover how to prepare the sample sales data for modelling price elasticity. It finds how many products the dataset contains and keeps only the columns needed to model the relationship between price and quantity. The data has been taken from Kaggle courtesy of Assert Solutions.

.. contents::
   :depth: 2


Workflow Overview
-------------------
The below workflow:

* Reads the sample sales dataset.
* Finds the distinct product codes and counts them.
* Drops all the columns except the quantity ordered, the price and the product code.
* Saves the result to a CSV file, which the :doc:`data-modelling` workflow reads as its input.

   .. figure:: ../../../_assets/tutorials/data-engineering/price-elasticity/data-cleaning/Overview.PNG
      :alt: Data cleaning workflow with Distinct Values In Column, Count, Print N Rows, Drop Columns, Coalesce and Save CSV nodes
      :width: 70%


Finding the Distinct Product Codes
----------------------------------
We use the ``Distinct Values In Column`` processor to list each value of the selected column once. Price elasticity is modelled separately for each product, so we select the ``PRODUCTCODE`` column to see which products the dataset contains. The ``Print N Rows`` processor connected to it displays the first product codes.


Processor Configuration
^^^^^^^^^^^^^^^^^^^^^^^^

   .. figure:: ../../../_assets/tutorials/data-engineering/price-elasticity/data-cleaning/Distinct_Values_Config.PNG
      :alt: Distinct Values In Column configuration with the PRODUCTCODE column selected
      :width: 75%


Processor Output
^^^^^^^^^^^^^^^^^^^^^^^^

   .. figure:: ../../../_assets/tutorials/data-engineering/price-elasticity/data-cleaning/Distinct_Values_Output.PNG
      :alt: List of distinct product codes
      :width: 75%


Counting the Products
--------------------------
We use the ``Count`` processor to count the rows produced by ``Distinct Values In Column``, which gives the number of products. The count is stored in the variable named in **Variable Name**, here ``count``, and **Printcount** set to true displays it in the output. The dataset contains 109 products.


Processor Configuration
^^^^^^^^^^^^^^^^^^^^^^^^

   .. figure:: ../../../_assets/tutorials/data-engineering/price-elasticity/data-cleaning/Count_Config.PNG
      :alt: Count configuration with the variable name count and Printcount set to true
      :width: 75%


Processor Output
^^^^^^^^^^^^^^^^^^^^^^^^

   .. figure:: ../../../_assets/tutorials/data-engineering/price-elasticity/data-cleaning/Count_Output.PNG
      :alt: Count output showing 109 products
      :width: 75%


Keeping the Columns Needed for Modelling
----------------------------------------
We use the ``Drop Columns`` processor to remove the columns that are not needed for modelling. All the columns are selected except ``QUANTITYORDERED``, ``PRICEEACH`` and ``PRODUCTCODE``, which are kept.


Processor Configuration
^^^^^^^^^^^^^^^^^^^^^^^^

   .. figure:: ../../../_assets/tutorials/data-engineering/price-elasticity/data-cleaning/Drop_Columns_Config.PNG
      :alt: Drop Columns configuration keeping QUANTITYORDERED, PRICEEACH and PRODUCTCODE
      :width: 75%


Saving Data to CSV
---------------------
We use the ``Coalesce`` processor to reduce the number of partitions of the data, so that ``Save CSV`` writes fewer output files. We then use the ``Save CSV`` processor to save the dataset as a CSV file with a header row. The Save Mode is set to Overwrite, so the file is replaced each time the workflow runs.


Processor Configuration
^^^^^^^^^^^^^^^^^^^^^^^^^

   .. figure:: ../../../_assets/tutorials/data-engineering/price-elasticity/data-cleaning/Save_CSV_Config.PNG
      :alt: Save CSV configuration with Save Mode set to Overwrite and Header set to true
      :width: 75%

The saved file is the input of the next tutorial, :doc:`data-modelling`.
