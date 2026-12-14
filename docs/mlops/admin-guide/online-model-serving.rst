Online Model Serving
=======
Online model serving, also known as real-time model serving or online inference, refers to the process of making machine learning models available for inference or prediction in real-time, typically in response to individual requests or small batches of data. In online model serving, the model server is continuously available to handle inference requests as they come in. Online model are served in Sparkflows via one of the following approaches :

As Registered Models in Kubeflow
----------

Sparkflows MLOps allows you to deploy Machine learning models on Kubeflow. These models can be either built in Sparkflows or models built outside of Sparkflows can also be onboarded and served.

Below we go through the admin guide of different options available in Sparkflows MLOps to deploy models:

Configure the below from the MLOps tab in Admin page. Representative examples for the same can be seen in the screenshot below:

* mlops.mlflow.deploy.mode => Should be set to `fire_mlops_server`
* mlops.target.deployment
* mlops.kubeflow.username => Should be left empty if Sparkflows is deployed in Kubernetes cluster
* mlops.kubeflow.password => Should be left empty if Sparkflows is deployed in Kubernetes cluster
* mlops.kubeflow.config.path => Should be left empty if Sparkflows is deployed in Kubernetes cluster
* mlops.docker.registry.sparkflows
* mlops.kubeflow.hostport => Should be left empty if Sparkflows is deployed in Kubernetes cluster
* mlops.aws.s3.endpoint.url
* mlops.aws.s3.ignore.tls
* mlops.kubernetes.config.path => Should be left empty if Sparkflows is deployed in Kubernetes cluster
* mlops.docker.context.path
* mlops.kubeflow.namespace
* mlops.fire.server.jar.name
* mlops.deployment.container.port
* mlops.service.port
* mlops.service.target.port
* mlops.timeout
* mlops.kubernetes.images.namespace

  .. figure:: ../../_assets/mlops/kubeflow/kubeflow-1.png
     :alt: mlops-kubeflow
     :width: 60%

  .. figure:: ../../_assets/mlops/kubeflow/kubeflow-2.png
     :alt: mlops-kubeflow
     :width: 60%

Once the Kubeflow is configured, users can deploy models to kubeflow via one click on the models page of Sparkflows.

As Registered Models in Sagemaker
----------

Sparkflows MLOps allows you to deploy Machine learning models on Sagemaker. These models can be either built in Sparkflows or models built outside of Sparkflows can also be onboarded and served.

Below we go through the admin guide of different options available in Sparkflows MLOps to deploy models:

Configure the below from the MLOps tab in Admin page:

* mlops.region
* mlops.aws_id 
* mlops.arn

  .. figure:: ../../_assets/mlops/sagemaker/sagemaker-1.png
     :alt: mlops-sagemaker
     :width: 60%

  
  .. figure:: ../../_assets/mlops/sagemaker/sagemaker-2.png
     :alt: mlops-sagemaker
     :width: 60%

Push the MLflow docker image to ECR to be used for deploying the model. To begin with, one can just push the default mlflow docker image.

To Push the docker image to ECR, you would need to perform the following steps:
  
#. Use the get-login-password command that retrieves and displays an authentication token using the GetAuthorizationToken API that we can use to authenticate to an Amazon ECR registry. Use the same region_name that you used while creating a repo. Store the encrypted token somewhere for a moment.

   ::
     
        aws ecr get-login-password --region <region_name>

#. We need two things. The first is the token I just mentioned and second is the repository URI from the previous step.

   ::
  
        aws ecr --region <region> | docker login -u AWS -p <encrypted_token> <repo_uri>

     We are querying the ECR API provided by AWS CLI. Later we are pipelining Docker login.
  
     - -u AWS: Default user provided by AWS.
     - -p <encrypted_token>: Password we retrieved in the last step.
     - repo_uri: URI of our repository.

     If the login is successful, **Login Succeeded** will be displayed in the terminal.

#. Push the docker image:

   ::

        mlflow sagemaker build-and-push-container

As Sparkflows Score Workflow
---------
  * There is no additional administrative configuration needed as the model is served as any other workflow. It just needs a running instance of Sparkflows server. The REST API's can be used to score as detailed in the user guide of MLOps

As REST End Point in Standalone Docker Image
------------
  * As an admin you would need to pull the custom scorer docker image of Sparkflows which has all the pre-requisites.
  * This docker image is linked to a specific release of Sparkflows. You need to ensure that the right image is downloaded/pulled.
  * The Machine learning model needs to be downloaded from the Sparkflows model repository.
  * The docker run command when executed, loads the model and exposed a REST end point which can be used from outside the container to score data.

As Registered Models in MLflow
------------
Sparkflows can register models in an MLflow Model Registry and serve registered models as REST endpoints.

For the complete setup (running MLflow, the ``mlops.mlflow.*`` settings, authentication, and troubleshooting), see :doc:`/mlops/admin-guide/mlflow`. For MLflow itself, see the official `MLflow documentation <https://mlflow.org/docs/latest/index.html>`_.

How the registered model is served depends on ``mlops.mlflow.deploy.mode`` (**Administration > All Configurations > MLOps**):

* ``local``: the model is served on the Sparkflows machine. No extra setup.
* ``remote``: Sparkflows serves the model on the MLflow machine over SSH.

  * The Sparkflows machine needs SSH access to the MLflow machine.
  * Set ``mlops.mlflow.dns.or.ip`` to the SSH address of the MLflow machine (``user@host``) and ``mlops.mlflow.pem.file.path`` to the SSH private key.

    .. figure:: ../../_assets/mlops/mlops_mlflow_remote.png
       :alt: Remote deploy mode settings
       :width: 60%

* ``fire_mlops_server``: a Fire MLOps server runs next to MLflow and serves the models. Use this in production when Sparkflows and MLflow are on separate machines.

  * Start the Fire MLOps server on the MLflow machine.
  * Set ``mlops.fireMLOpsHostPort`` to its URL (``http://<host>:<port>``), and make sure the Sparkflows machine can reach that port. Whenever this setting has a value, deploy requests go to that server.
  * Open the ports the models are served on (``mlops.port`` onwards) so they can be called as REST APIs.
  * Give the Fire MLOps server access to the MLflow artifact store. For example, if the artifacts are in ``s3``, set the S3 credentials.

    .. figure:: ../../_assets/mlops/mlops-mlflow-remote-server.png
       :alt: Fire MLOps server settings
       :width: 60%
