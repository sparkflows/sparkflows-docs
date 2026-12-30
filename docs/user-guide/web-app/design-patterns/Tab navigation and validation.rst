Tab Validation During Navigation
================================

The **Tabs** widget splits a long form into parts. Only one tab is open at a time. You can add buttons that open the next or the previous tab, and the button for the next tab can stop the user when a required field is still empty.

This page builds a loan request form with two tabs, **Applicant** and **Loan**.

**Before you start**

- You need an application with at least two stages. The form goes on the first one. See :doc:`/user-guide/web-app/adding-stages/add-stages`.
- Open the first stage in the page builder.

Step 1: Add the Tabs
--------------------

#. Search for ``tabs`` in the list on the left and drag **Tabs** onto the page.
#. On the **Display** tab of the settings window, type a **Label** for each tab, for example ``Applicant`` and ``Loan``. Click **Add Another** to add a tab.

   .. figure:: ../../../_assets/web-app/tab-navigation/tabs-settings.png
      :alt: Display tab of the Tabs settings with the labels Applicant and Loan
      :width: 80%

#. Open the **API** tab and check that **Property Name** is ``tabs``. The buttons only work with this name.
#. Click **Save**.
#. Drag the fields you need into each tab. For each field that must be filled in, tick **Required** on the **Validation** tab of its settings.

Step 2: Add the Next and Back Buttons
-------------------------------------

#. Open the first tab and drag a **Button** below its fields.
#. Type ``Next`` as the **Label**.
#. Set **Action** to **Event**.
#. Type ``nextTab`` in **Button Event** and click **Save**.

   .. figure:: ../../../_assets/web-app/tab-navigation/next-tab-button.png
      :alt: Settings of the Next button with the action Event and the button event nextTab
      :width: 80%

#. Open the second tab and add a button with the label ``Back`` in the same way. Type ``backTab`` in **Button Event**.

   .. figure:: ../../../_assets/web-app/tab-navigation/back-tab-button.png
      :alt: Settings of the Back button with the action Event and the button event backTab
      :width: 80%

If the form has more than two tabs, add both buttons to every tab in the middle.

Step 3: Add a Button to the Next Stage
--------------------------------------

The last tab needs a button that leaves the form and opens the next stage of the application.

#. Drag one more **Button** onto the last tab and type a **Label**, for example ``Continue``.
#. Set **Action** to **Event**.
#. Tick **Show Validations** to check the whole form when the user clicks the button.
#. Type ``next`` in **Button Event** and click **Save**.

   .. figure:: ../../../_assets/web-app/tab-navigation/continue-button.png
      :alt: Settings of the Continue button with Show Validations ticked and the button event next
      :width: 80%

#. Click **Done** at the top right. This saves the page and takes you back to the app.

.. figure:: ../../../_assets/web-app/tab-navigation/tabs-with-buttons.png
   :alt: The Loan tab in the page builder with one required field and the buttons Back and Continue
   :width: 100%

Step 4: Try the Form
--------------------

Click **Run** to open the application.

#. Leave the required field on the first tab empty and click **Next**. A message names the missing field, and the tab stays open. Click **Okay** to close the message.

   .. figure:: ../../../_assets/web-app/tab-navigation/required-field-message.png
      :alt: Message Full Name is required after a click on Next
      :width: 100%

#. Fill in the field and click **Next** again. The second tab opens. **Back** returns to the first tab without a check.
#. Leave the field on the last tab empty and click **Continue**. The message **Form validation failed. Please check form!** opens, and each missing field is marked in red.

   .. figure:: ../../../_assets/web-app/tab-navigation/show-validations.png
      :alt: The Loan tab with the empty field marked in red and the text Purpose of the Loan is required
      :width: 100%

#. Fill in the field and click **Continue** again. The next stage opens.

What Each Button Checks
-----------------------

.. list-table::
   :header-rows: 1
   :widths: 20 80

   * - Button Event
     - What it does
   * - ``nextTab``
     - Checks the required fields of the open tab and shows a message for the first one that is empty. If nothing is missing, it opens the next tab. It checks text fields, text areas, checkboxes, lists, radio buttons and files, but not number and date fields.
   * - ``backTab``
     - Opens the previous tab. It checks nothing.
   * - ``next``
     - Opens the next stage. With **Show Validations** ticked, it first checks every field on all tabs.

.. note::

   A user can also click the name of a tab to open it. This skips the check, so always tick **Show Validations** on the button that opens the next stage.
