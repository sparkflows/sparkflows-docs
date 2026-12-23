MLOps Guide
======

Where to start:

#. **Admins** connect the services you use: :doc:`/mlops/admin-guide/mlflow` to register models, then the deployment target (Kubeflow or SageMaker) in :doc:`/mlops/admin-guide/online-model-serving`. :doc:`/mlops/admin-guide/mlops-settings` lists which settings each service needs.
#. **Data scientists** train a model in a workflow, then register, deploy and monitor it from **Models > ML Models**, as described in the :doc:`/mlops/user-guide/index`.
#. The :doc:`/mlops/end-to-end-examples/index` walk through complete examples.

.. grid:: 1 2 2 2
   :gutter: 3

   .. grid-item-card:: :doc:`/mlops/introduction`

      Introduction to MLOps.

   .. grid-item-card:: :doc:`/mlops/admin-guide/index`

      MLOps Admin Guide.

   .. grid-item-card:: :doc:`/mlops/user-guide/index`

      MLOps User Guide.

   .. grid-item-card:: :doc:`/mlops/end-to-end-examples/index`

      MLOps Examples.



.. toctree::
   :hidden:

   introduction.rst
   admin-guide/index.rst
   user-guide/index.rst
   end-to-end-examples/index.rst










