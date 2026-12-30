Browse and Download File
========================

You can add a button to your app that shows the files on the server. People can
look through the folders and download a file.

Step 1: Add the button
----------------------

#. Open the stage in the page builder and drag **Button** onto the page.

#. On the **Display** tab, fill in:

   * **Label**: ``Browse and Download``
   * **Action**: choose **Event**. The box **Button Event** appears.
   * **Button Event**: ``browse``

   .. figure:: ../../../_assets/web-app/browse-download-file/button-settings.png
      :alt: The settings of the button with the label Browse and Download, the action Event and the button event browse
      :width: 100%

#. Click **Save**.

#. Click **Done** at the top right. This saves the page and takes you back to the
   app.

.. tip::

   To open a certain folder first, go to the **API** tab of the button. Under
   **Custom Properties**, add the key ``pathFolder`` and type the folder as the
   value.

Step 2: Download a file
-----------------------

#. Run the app and click **Browse and Download**. A window shows the files and
   folders.

#. Click a folder to open it, or type a name in **Search**.

#. In the **Action** column, click the download icon next to the file.

   .. figure:: ../../../_assets/web-app/browse-download-file/browse-download.png
      :alt: The window with the list of files and folders and a green download icon in each row
      :width: 100%

#. Click **Cancel** to close the window.

If there is no download icon, you don't have the permission to download. Ask your
administrator.
