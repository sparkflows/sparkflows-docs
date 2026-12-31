H2O Neural-Networks
-------------------

H2O’s Deep Learning is based on a multi-layer feedforward artificial neural network that is trained with stochastic gradient descent using back-propagation. The network can contain a large number of hidden layers consisting of neurons with tanh, rectifier, and maxout activation functions. Advanced features such as adaptive learning rate, rate annealing, momentum training, dropout, L1 or L2 regularization, checkpointing, and grid search enable high predictive accuracy. 

For more details, visit the H2O website at: https://docs.h2o.ai/h2o/latest-stable/h2o-docs/data-science/deep-learning.html

Below are the required parameters which can be specified in the H2O Neural-Networks processor:

.. list-table:: H2O Neural-Networks
   :widths: 20 80
   :header-rows: 1

   * - Parameters
     - Description
   * - isResponseColIsCategorical
     - Choose **true** when the label column holds classes (classification) and **false** when it holds numbers (regression).
   * - Split Ratio
     - The part of the data used for training. For example, 0.8 uses 80% of the rows.
   * - Label Column
     - The column that the model learns to predict.
   * - Ignored Columns
     - The columns to leave out of the model.
   * - Columns to Categorical
     - Number or text columns that should be treated as categories.
   * - Balance Classes
     - Choose **true** to add more rows of the small classes, so that all classes have a similar size.
   * - Activation
     - The activation function of the neurons.
   * - Hidden
     - The size of each hidden layer. For example, ``100, 100`` makes two layers of 100 neurons.
   * - Epochs
     - The number of times to go through the data.
     
.. figure:: ../../../../_assets/model/h2o/neural-network.png
   :alt: H2O Neural-Networks
   :width: 75%   
   
For more details on other parameters, visit: https://docs.h2o.ai/h2o/latest-stable/h2o-docs/data-science/deep-learning.html#defining-a-deep-learning-model

