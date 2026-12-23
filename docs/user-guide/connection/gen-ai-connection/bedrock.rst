Amazon Bedrock Connection
=========================

Use Claude, Titan and other models through your company's AWS account.

**You need:** an AWS access key whose user may call Bedrock models. Your AWS
administrator can create it.

Step 1: Get the values from AWS
-------------------------------

#. Get an **Access key ID** and a **Secret access key** for an IAM user that has
   the ``bedrock:InvokeModel`` and ``bedrock:InvokeModelWithResponseStream``
   permissions.

#. Note the **region** where you use Bedrock, for example ``us-east-1``.

#. In the Amazon Bedrock console, open the model you want to use and note its
   **model ID**. Some models from Anthropic ask you to describe your use case
   once before the first call.

Step 2: Add the connection
--------------------------

#. In Sparkflows, click **Administration** in the top bar, then **Global/Group
   Connections** in the left menu.

#. Click **Add Connection**, then **Add Connection For All**.

#. Click the **LLM** tab, then **Amazon Bedrock**.

#. Fill in these fields and leave the rest as it is:

   * **Connection Name**: ``LLM-Connection``
   * **Region Name**: your region
   * **AWS Access Key ID** and **AWS Secret Access Key**: your access key
   * **Model Id** and **Bedrock Chat Model**: pick the same model in both.
     Agents use the chat model, and apps use the model ID

   .. figure:: /_assets/connect-llm/bedrock.png
      :alt: The Amazon Bedrock connection form with the name LLM-Connection, the region us-east-1, an access key and a Claude model
      :width: 100%

If Sparkflows runs on an AWS machine whose role may call Bedrock, you can leave
both access key fields empty.

Step 3: Test and save
---------------------

#. Click **Next**, then **Test Connection**.

#. When you see **Successfully Connected**, click **Save**.

If the test fails
-----------------

.. list-table::
   :header-rows: 1
   :widths: 40 60

   * - The message mentions
     - What to do
   * - *AccessDenied*
     - Ask your AWS administrator for the two permissions in Step 1.
   * - *security token* or *signature*
     - Copy the access key ID and the secret access key again.
   * - *on-demand throughput isn't supported*
     - Use the model ID that starts with a region group, such as
       ``us.anthropic...``, instead of ``anthropic...``.
   * - The model is not found
     - The model may not be offered in your region. Pick another model or
       region.
