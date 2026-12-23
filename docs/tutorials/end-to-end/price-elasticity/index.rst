Price Elasticity
================

This tutorial calculates the price elasticity of all the SKUs in the dataset. It is split into three workflows, which are run in order.

.. grid:: 1 2 2 2
   :gutter: 3

   .. grid-item-card:: :doc:`/tutorials/end-to-end/price-elasticity/data-cleaning`

      This workflow keeps the columns needed for modelling and saves them for the next workflow.

   .. grid-item-card:: :doc:`/tutorials/end-to-end/price-elasticity/data-modelling`

      This workflow calculates the price elasticity of all the SKU's in the dataset using linear regression.

   .. grid-item-card:: :doc:`/tutorials/end-to-end/price-elasticity/reading-coefficients`

      This workflow plots the elasticities and finds the products with extreme values.


.. toctree::
   :hidden:

   data-cleaning.rst
   data-modelling.rst
   reading-coefficients.rst
