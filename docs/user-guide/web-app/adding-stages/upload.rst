Upload Stage
============

On an Upload stage, people choose a file on their computer and send it to the
server. Your workflow then reads that file.

On this page you build the stage below. It has a field for the file, a field for
the folder on the server, and two buttons.

.. figure:: ../../../_assets/web-app/stage-upload/upload-stage.png
   :alt: The finished stage in the page builder: the Upload field on the left, Destination Path on the right, and the buttons Upload and Next below them
   :width: 100%

Before you start
----------------

* **Your app has an Upload stage.** If not, :doc:`add one
  </user-guide/web-app/adding-stages/add-stages>`.

Step 1: Open the page builder
-----------------------------

#. Open the project and click **Applications** in the left menu. On the app's
   card, click the three dots, then **Edit**.

#. On the Upload stage, click **Edit**, the third icon.

   .. figure:: ../../../_assets/web-app/stage-upload/edit-stage.png
      :alt: The card of the Upload Data stage with its row of icons, where the third one is Edit
      :width: 45%

The page builder opens. On the left are the parts you can put on the page. To
find a part, type its name in **Search field(s)**. When you drop a part on the
page, its settings open.

Step 2: Make two columns
------------------------

#. Drag **Columns** onto the page. Drop it on the light blue box.

   .. figure:: ../../../_assets/web-app/stage-upload/drag-column.png
      :alt: Columns is dragged from the list on the left onto the light blue box
      :width: 100%

#. The settings show two columns of the same width. Click **Save**.

   .. figure:: ../../../_assets/web-app/stage-upload/columns.png
      :alt: The settings of Columns with two rows, each with the size md and the width 6
      :width: 100%

Step 3: Add the field for the file
----------------------------------

#. Drag **File** into the left column.

   .. figure:: ../../../_assets/web-app/stage-upload/drag-file.png
      :alt: File is dragged from the list into the left column
      :width: 100%

#. Open the **File** tab and set **Storage** to **Base64**.

   .. figure:: ../../../_assets/web-app/stage-upload/file-component.png
      :alt: The File tab of the settings with Storage set to Base64, and a preview of the field on the right
      :width: 100%

#. Open the **API** tab. **Property Name** must be ``file``. The Upload button
   looks for this name.

   .. figure:: ../../../_assets/web-app/stage-upload/file-property-name.png
      :alt: The API tab of the File settings with the property name file
      :width: 100%

#. Click **Save**.

Step 4: Add the field for the folder
------------------------------------

#. Drag **Text Field** into the right column.

   .. figure:: ../../../_assets/web-app/stage-upload/drag-text-field.png
      :alt: Text Field is dragged from the list into the right column
      :width: 100%

#. On the **Display** tab, type ``Destination Path`` in **Label**. Don't use
   another label. The Upload button finds the field by it.

   .. figure:: ../../../_assets/web-app/stage-upload/text-field-label.png
      :alt: The Display tab of the settings with Destination Path in Label
      :width: 100%

#. Click **Save**.

.. tip::

   Do your files always go to the same folder? Type the folder in **Default
   Value** on the **Data** tab. Then people don't have to fill it in.

Step 5: Add the buttons
-----------------------

#. Drag **Columns** onto the page again and drop it below the first one. Click
   **Save**.

#. Drag **Button** into the left column. On the **Display** tab, fill in:

   * **Label**: ``Upload``
   * **Action**: choose **Event**. The box **Button Event** appears.
   * **Button Event**: ``upload``

   .. figure:: ../../../_assets/web-app/stage-upload/upload-button-component.png
      :alt: The settings of the button with the label Upload, the action Event and the button event upload
      :width: 100%

#. Click **Save**.

#. Drag **Next Button** into the right column. It is under **Templates**, and
   everything is filled in already. Click **Save**.

   .. figure:: ../../../_assets/web-app/stage-upload/next-button.png
      :alt: The settings of the Next button with the action Event and the button event next
      :width: 100%

.. tip::

   To move a button to the right side of its column, type ``float-right`` in
   **Custom CSS Class** on the **Display** tab.

Step 6: Save the stage
----------------------

#. Click **Done** at the top right. This saves the page and takes you back to the
   app.

Read the file in your workflow
------------------------------

The app gives the workflow the full path of the uploaded file. The parameter has
the same name as the field for the folder: ``destinationPath``. So type this in
**Path** of the node that reads the file:

.. code-block:: text

   ${destinationPath}

Change what the Upload button does
----------------------------------

Open the settings of the button and go to the **API** tab. Under **Custom
Properties**, add one of these keys:

.. list-table::
   :header-rows: 1
   :widths: 22 22 56

   * - Key
     - Value
     - What it does
   * - ``dirOverwrite``
     - ``true``
     - Deletes everything in the destination folder, then uploads the file. Use it
       only for a folder that holds nothing else you need.
   * - ``execute``
     - ``true``
     - Runs the workflow right after the upload.
   * - ``for``
     - The property name of a File field
     - Says which file the button sends. You need it only if the page has more
       than one File field. See
       :doc:`/user-guide/web-app/design-patterns/multiple-file-upload`.

Let people match the columns of their file
------------------------------------------

This works only with Databricks. After the upload, people see the first rows of
their file and choose which column is which. The app sends the names of the
chosen columns to your notebook.

#. Drag **Select Boxes** into the left column, below the field for the file.

#. On the **Display** tab, type ``Columns`` in **Label**. Don't use another
   label. Tick **Hidden**, because people don't need to see this field on the
   page.

#. On the **Data** tab, add one row for each column that you need. **Label** is
   the name that people see. **Value** is the name of the column.

#. Under **Default Value**, tick the columns that people must match.

   .. figure:: ../../../_assets/web-app/stage-upload/select-box-component.png
      :alt: The Data tab with the values Region, Product and Profit, where Product and Profit are ticked under Default Value
      :width: 100%

#. Click **Save**.
