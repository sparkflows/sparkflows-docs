H2O GLM
-------

Generalized Linear Models (GLM) estimate regression models for outcomes following exponential distributions. In addition to the Gaussian (i.e. normal) distribution, these include Poisson, binomial, and gamma distributions. Each serves a different purpose, and depending on distribution and link function choice, can be used either for prediction or classification.

For more details, visit the H2O website at: https://docs.h2o.ai/h2o/latest-stable/h2o-docs/data-science/glm.html

Below are the required parameters which can be specified in H2O GLM processor:

.. list-table:: H2O GLM
   :widths: 20 80
   :header-rows: 1

   * - Parameters
     - Description
   * - Is Response Column Categorical
     - Choose **true** when the label column holds classes (classification) and **false** when it holds numbers (regression).
   * - Label Column
     - The column that the model learns to predict.
   * - Feature Columns
     - The columns that the model learns from.
   * - Columns to Categorical
     - Number or text columns that should be treated as categories.
   * - Split Ratio
     - The part of the data used for training. For example, 0.8 uses 80% of the rows.
   * - Balance Classes
     - Choose **true** to add more rows of the small classes, so that all classes have a similar size.
   * - Number of Folds
     - The number of folds for cross-validation. Use 0 to turn it off.
   * - Ignore Const Columns
     - Choose **true** to leave out columns that have only one value.
     
.. figure:: ../../../../_assets/model/h2o/5.PNG
   :alt: H2O GLM
   :width: 75%
   
For more details on other parameters, visit: https://docs.h2o.ai/h2o/latest-stable/h2o-docs/data-science/glm.html#defining-a-glm-model
   
   
