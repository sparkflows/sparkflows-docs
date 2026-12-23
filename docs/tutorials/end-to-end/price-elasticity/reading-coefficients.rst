Reading Coefficients - Price Elasticity
=======================================

This tutorial will cover how to read the price elasticity of each product calculated in :doc:`data-modelling`. It names the columns of the saved model results, shows how the elasticities are distributed and finds the products with extreme values.

.. contents::
   :depth: 2


Workflow Overview
-------------------
The below workflow:

* Reads the model results saved by the Data Modelling workflow.
* Renames the columns that hold the product code and the price coefficient.
* Plots a histogram of the elasticities.
* Filters the products with extreme elasticity values.


Renaming Columns
----------------------
The Data Modelling workflow saves its results without a header row, so the columns are read with the default names ``C0``, ``C1`` and ``C2``. ``C0`` holds the product code and ``C2`` the price coefficient of the product's model. We use the ``Columns Rename`` processor to rename ``C0`` to ``PRODUCTCODE`` and ``C2`` to ``ELASTICITY``.


Processor Configuration
^^^^^^^^^^^^^^^^^^^^^^^^

   .. figure:: ../../../_assets/tutorials/data-engineering/price-elasticity/reading-coefficients/Columns_Rename_Config.PNG
      :alt: Columns Rename configuration renaming C0 to PRODUCTCODE and C2 to ELASTICITY
      :width: 75%


Plotting the Elasticities
---------------------------
We use the ``HistoGram`` processor to see how the elasticities are spread across the products. The ``ELASTICITY`` column is divided into 110 bins and the number of products in each bin is plotted.


Processor Configuration
^^^^^^^^^^^^^^^^^^^^^^^^

   .. figure:: ../../../_assets/tutorials/data-engineering/price-elasticity/reading-coefficients/Histogram_Config.PNG
      :alt: HistoGram configuration for the ELASTICITY column with 110 bins
      :width: 75%


Processor Output
^^^^^^^^^^^^^^^^^^^^^^^^

Most products have an elasticity between about -0.5 and 0.3. A few products are far from the rest, near -2.7 and near 0.9.

   .. figure:: ../../../_assets/tutorials/data-engineering/price-elasticity/reading-coefficients/Histogram_Output.PNG
      :alt: Histogram of elasticity values for all products
      :width: 75%


Finding Extreme Values
-------------------------
We use the ``Row Filter`` processor to keep only the products whose elasticity is far from the rest, with the condition ``ELASTICITY > 0.8 or ELASTICITY < -2.5``. These products are worth a closer look before the results are used, for example to check how many orders their models were built on.


Processor Configuration
^^^^^^^^^^^^^^^^^^^^^^^^

   .. figure:: ../../../_assets/tutorials/data-engineering/price-elasticity/reading-coefficients/Row_Filter_Config.PNG
      :alt: Row Filter configuration with the condition ELASTICITY greater than 0.8 or less than -2.5
      :width: 75%


Processor Output
^^^^^^^^^^^^^^^^^^^^^^^^

Three products match the condition: S18_3482 (-2.713), S10_4698 (0.961) and S50_1392 (-2.771).

   .. figure:: ../../../_assets/tutorials/data-engineering/price-elasticity/reading-coefficients/Row_Filter_Output.PNG
      :alt: Row Filter output listing three products with extreme elasticity values
      :width: 75%
