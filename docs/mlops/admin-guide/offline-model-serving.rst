Offline Model Serving
========
Offline model serving refers to the process of making machine learning models available for inference or prediction without requiring a real-time connection to the model server. In offline model serving, the predictions are generated on a batch of data rather than on individual requests as in real-time serving. Offline models are served in Sparkflows via one of the following approaches :

Using Sparkflows Score Workflow
---------
   * There is no additional administrative configuration needed as the model is served as any other workflow. It just needs a running instance of Sparkflows server.

Using Python Scorer in Standalone Docker Image
-------------

    * As an admin you would need to pull the custom scorer docker image of Sparkflows which has all the pre-requisites.
    * This docker image is linked to a specific release of Sparkflows. You need to ensure that the right image is downloaded/pulled.
    * The Machine learning model needs to be downloaded from the Sparkflows model repository.
    * The model is then mounted into the docker and the corresponding docker run command needs to be executed.
    * Then, the test data can be passed into the running image to be scored.

Using Registered Models in MLflow
--------------
    * Sparkflows registers models in an MLflow Model Registry. Scoring batches of rows then uses the registered model with a Python script, as shown in :doc:`/mlops/user-guide/offline-model-serving`.
    * For the complete setup (running MLflow, the ``mlops.mlflow.*`` settings, authentication, deploy modes and troubleshooting), see :doc:`/mlops/admin-guide/mlflow`.
    * For MLflow itself, see the official `MLflow documentation <https://mlflow.org/docs/latest/index.html>`_.
