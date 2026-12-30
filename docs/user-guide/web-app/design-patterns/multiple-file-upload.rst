Multiple File Upload in Analytical App
======================================

Sometimes people have to upload more than one file on the same page, for example
a file with sales and a file with customers. Give each file its own group of
three parts: a field for the file, a field for the folder and an **Upload**
button.

The property name of the file field ties the three parts together. In this
example the names are ``file1`` and ``file2``.

.. figure:: ../../../_assets/web-app/MultipleFileUpload/upload-files.png
   :alt: The finished stage in the page builder with two groups, Sales file and Customers file, each with a Destination Path and an Upload button
   :width: 100%

Before you start
----------------

* **Your app has an Upload stage.** :doc:`/user-guide/web-app/adding-stages/upload`
  shows how to build a stage for one file.

Step 1: Add the field for the file
----------------------------------

#. Open the stage in the page builder and drag **File** onto the page.

#. On the **Display** tab, type a **Label**, for example ``Sales file``.

#. On the **File** tab, set **Storage** to **Base64**.

#. On the **API** tab, type ``file1`` in **Property Name**. Start all these names
   with ``file``.

   .. figure:: ../../../_assets/web-app/MultipleFileUpload/file-property-name.png
      :alt: The API tab of the Sales file field with the Property Name file1
      :width: 100%

#. Click **Save**.

Step 2: Add the field for the folder
------------------------------------

#. Drag **Text Field** below the file field.

#. On the **Display** tab, type ``Destination Path`` in **Label**. Don't use
   another label. The Upload button finds the field by it.

#. On the **API** tab, type ``destinationPath1`` in **Property Name**.

#. Under **Custom Properties**, click **Add Another**. Type ``for`` in **Key** and
   ``file1`` in **Value**.

   .. figure:: ../../../_assets/web-app/MultipleFileUpload/text-custom.png
      :alt: The API tab of the Destination Path field with the property name destinationPath1 and the custom property for with the value file1
      :width: 100%

#. Click **Save**.

Step 3: Add the Upload button
-----------------------------

#. Drag **Button** below the folder field. On the **Display** tab, fill in:

   * **Label**: ``Upload``
   * **Action**: choose **Event**. The box **Button Event** appears.
   * **Button Event**: ``upload``

   .. figure:: ../../../_assets/web-app/MultipleFileUpload/button-label.png
      :alt: The settings of the button with the label Upload, the action Event and the button event upload
      :width: 100%

#. On the **API** tab, add the same custom property as in step 2: ``for`` with
   the value ``file1``.

#. Click **Save**.

Step 4: Add the next file
-------------------------

#. Repeat steps 1 to 3 for each file. Use new names every time:

   .. list-table::
      :header-rows: 1
      :widths: 50 25 25

      * - Setting
        - First file
        - Second file
      * - **Property Name** of the file field
        - ``file1``
        - ``file2``
      * - **Property Name** of the folder field
        - ``destinationPath1``
        - ``destinationPath2``
      * - Value of ``for`` on the folder field and on the button
        - ``file1``
        - ``file2``

   The label of each folder field stays ``Destination Path``.

#. Click **Done** at the top right. This saves the page and takes you back to the
   app.

Read the files in your workflow
-------------------------------

The workflow gets the path of each uploaded file in a parameter. It has the same
name as the folder field. Type it in **Path** of the node that reads the file:

.. code-block:: text

   ${destinationPath1}

Let people match the columns
----------------------------

With Databricks, people can also match the columns of each file. Add a hidden
**Select Boxes** field with the label ``Columns``, as described in
:doc:`/user-guide/web-app/adding-stages/upload`. Give it the custom property
``for`` too, with the name of its file field, for example ``file1``.
