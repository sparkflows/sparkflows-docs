H2O GLRM
--------

Generalized Low Rank Models (GLRM) is an algorithm for dimensionality reduction of a dataset. It is a general, parallelized optimization algorithm that applies to a variety of loss and regularization functions. Categorical columns are handled by expansion into 0/1 indicator columns for each level. With this approach, GLRM is useful for reconstructing missing values and identifying important features in heterogeneous data.

For more details, visit the H2O website at: https://docs.h2o.ai/h2o/latest-stable/h2o-docs/data-science/glrm.html

Below are the required parameters which can be specified in the H2O GLRM processor:

.. list-table:: H2O GLRM
   :widths: 20 80
   :header-rows: 1

   * - Parameters
     - Description
   * - Transform
     - The change to make to the data before training, such as **STANDARDIZE**.
   * - K
     - The number of new columns (the rank) to reduce the data to.
   * - Ignored Columns
     - The columns to leave out of the model.
   * - Columns to Categorical
     - Number or text columns that should be treated as categories.
   * - Loss
     - The loss function for number columns.
   * - Multi Loss
     - The loss function for category columns.
   * - Period
     - The length of the period. It is used only with the **Periodic** loss.
   * - Max Iterations
     - The highest number of rounds to run.
     
.. figure:: ../../../../_assets/model/h2o/glrm.png
   :alt: H2O GLRM
   :width: 80%

For more details on other parameters, visit: https://docs.h2o.ai/h2o/latest-stable/h2o-docs/data-science/glrm.html#defining-a-glrm-model

