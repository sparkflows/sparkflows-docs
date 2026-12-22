Online Model Serving
==========
**Online model serving** is the process of deploying machine learning models in a way that allows them to handle real-time predictions or inference requests. These models are hosted on servers or cloud platforms and respond to incoming requests (e.g., via APIs) with predictions instantly or within milliseconds.

Online model serving can be performed using one of the ways listed below:

* As Registered Models in Kubeflow
* As Registered Models in Sagemaker
* As Registered Models in MLflow
* As MLflow Scoring Container in Sagemaker
* As Sparkflows Score Workflow
* As REST end point in a Standalone Docker Image


As Registered Models in Kubeflow
-----------
Sparkflows MLOps enables you to deploy machine learning models to Kubeflow, which we recommend as the preferred approach. These models can be trained directly within Sparkflows or imported from an external system and served.

Once the required configurations are completed by an Admin, one can deploy the models and the entire pipeline to Kubeflow with just a few clicks. The steps for the same are as follows:

#. **Train/Import the Model:** Train the model using Sparkflows workflows, or import an external model into Sparkflows.
#. **Model Registration:** Once the model is trained/imported, it is automatically registered in the Sparkflows Model Registry. 
#. **Deploy to Kubeflow:** To deploy the model, follow the steps below:

   * Navigate to the **Models page** and select **Deploy Model** from the **Actions** menu.

   * A dialog box will appear for user inputs, as shown below. Once you provide the required information, click the **OK** button to deploy the model to Kubeflow.

     .. figure:: ../../_assets/mlops/kubeflow/kubeflow-deployment-details.png
        :alt: MLOps Kubeflow
        :width: 60%

   If you want to use an existing Docker image, provide the **Docker Image Tag**.
   Alternatively, to have Sparkflows build the Docker image, specify the **Docker Context Path** along with the necessary files. Sparkflows will use a base image to build the Docker image, embed the model into it, and deploy it to Kubeflow automatically.

#. Upon deployment, you will receive a live endpoint that can be used to score with the deployed model in Kubeflow. There are several ways to use this live endpoint for scoring, with examples provided below::


    # To score using the mlops-monitoring end point
    import json
    import requests
    import pandas as pd
    
    test_data = pd.read_csv('/home/user/ubuntu/test.csv')
    model_id = 361 # This is the id of the model which you want to use to score
    token = 'xxxxxxxxx' # Retrieve/Create it from Sparkflows user profile page
    
    http_data = test_data.to_json(orient='records')
    scoring_api_url = 'http://XX.15.YYY.171:8080/api/v1/score-models?modelId='+ str(model_id)
    api_call_headers = {'token': token}
    response = requests.post(scoring_api_url, data=http_data, headers=api_call_headers)
    print(response.text)
    
    # Score via Python
    import json
    import requests
    import pandas as pd
    test_data = pd.read_csv('/home/ubuntu/test.csv')
    http_data = test_data.to_json(orient='records')
    json_data = json.loads(http_data)
    response = requests.post('http://172.174.173.7:5078/predict', json=json_data)
    print(response.json())
    
    # Score via curl
    curl -X POST -H 'Content-Type: application/json' -d '{'feature1': 1.0,'feature2': 'this is spam','feature3': 2.0}' http://172.174.173.7:5078/predict

As Registered Models in Sagemaker
-----------
Sparkflows MLOps enables the deployment of machine learning models on SageMaker. These models can either be built within Sparkflows or imported from external sources for serving.

Once the configurations are complete, external models can be imported and deployed to SageMaker. The steps for the same are as follows:

#. **Import the model:** The custom model should override a class named **CustomPreprocessor** in a Python file named **custom_preprocess.py**. A skeleton for this file is provided. Along with this file, include any other necessary code files and artifacts required for deployment. These files should be packaged in the directory structure given below:

   ::
     
     model_bundle
          artifacts
                 first_model.pkl
                 second_model.pkl
     code
                 first_code.py
                 second_code.py
     requirements.txt

#. **Prepare and Zip the Files for Import:** Once the files are organized in the above structure, zip them and import them into Sparkflows from the **Models page** by clicking the **Import** button.

   .. figure:: ../../_assets/mlops/sagemaker/sagemaker-1.png
      :alt: MLOps Sagemaker
      :width: 60%

#. **Manage the Model (Register, Deploy, Undeploy):** Once the model is imported into Sparkflows, the processes for Registering, Deploying, and Undeploying the model follow the same procedure as any other model.

As Registered Models in MLflow
---------
An admin first connects MLflow, as described in :doc:`/mlops/admin-guide/mlflow`. Then:

#. **Register the model in MLflow:** On **Models > ML Models**, click the **Register** icon (the circled *R*) in the **Actions** column of the model.

#. **Deploy the model as a REST endpoint:** Open the ⋮ menu of the model and select **Deploy Model**. It is shown when ``mlops.target.deployment`` has a value (``mlflow`` by default), and it can be clicked when the admin has set ``mlops.model.serve`` to ``true``.

#. **Get the scoring details:** After deployment, click the **View** (eye) icon of the model. It shows the endpoint URL and Python and cURL samples to score data. You can copy them from there.

#. **Undeploy the model:** When the model is no longer needed for serving, open the ⋮ menu and select **Undeploy Model**.

   .. figure:: ../../_assets/mlops/mlops_mlflow_api_end_point.png
      :alt: MLflow end point
      :width: 60%

As MLflow Scoring Container in Sagemaker
---------
To deploy models on Sagemaker as MLflow scoring container, follow the steps given below:

#. **Register the Model in MLflow:** The model stored in the Sparkflows Model Registry can be logged and registered in MLflow by clicking the **Register** icon (the circled *R*) in the **Actions** column.

#. **Deploy the Model to SageMaker:** With ``mlops.target.deployment`` set to ``sagemaker`` by the admin, open the ⋮ menu of the model and select **Deploy Model**. The steps that occur in the background are as follows:

   * Sparkflows pushes/uses a custom Sparkflows container to ECR registry. Then, deploys the model in the same container on Sagemaker.
   * The Sagemaker then creates a REST end point for serving the model.
   * Once the model is deployed on SageMaker, the endpoint details and commands for scoring test data will appear in the Sparkflows Model Registry.

   Upon deployment, it appears as shown below:

   .. figure:: ../../_assets/mlops/mlops-sagemaker-deployment-2.png
       :alt: MLops Sagemaker
       :width: 60%

   The details of the deployment are displayed below:

   .. figure:: ../../_assets/mlops/mlops-sagemaker-deployment-1.png
      :alt: MLops Sagemaker
      :width: 60%

As Sparkflows Score Workflow
-----------
#. The workflow can be triggered via a REST API to score the data. Below is an example request for executing a specified workflow:
   ::
   
       curl -X POST --header 'Content-Type: application/json' --header 'Accept: application/json' -d '{
       "emailOnFailure": "string",
       "emailOnSuccess": "string",
       "libJars": "string",
       "programParameters": "string",
       "sparkConfig": "string",
       "workflowId": 1
       }' 'http://hostname:port/api/v1/workflow/execute' -b /tmp/cookies.txt
   

As REST End Point in a Standalone Docker Image
---------------
Follow the steps below:

#. **Encapsulate the model:** Package the model inside a custom Docker image provided by Sparkflows.
#. **Serve the model:** The model is loaded and served as a REST endpoint.
#. **Run the Docker image:** This Docker image can run on the same machine as Sparkflows, on a different machine, or within a Kubernetes cluster as a pod.
