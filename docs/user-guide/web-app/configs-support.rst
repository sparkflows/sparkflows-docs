Configs Support in Analytical Apps
==================================

One app can serve several groups of people. An app configuration changes the
labels, choices and starting values of its fields. You don't have to copy the
app or edit its pages.

The app in this example takes the orders of stores in the US. The configuration
**Europe stores** changes the same page for stores in Europe.

Before you start
----------------

* **Your app has a stage with fields.** If not, :doc:`create an app
  </user-guide/web-app/creating-anlaytics-app>` and :doc:`add a stage
  </user-guide/web-app/adding-stages/add-stages>`.

Step 1: Look up the property names
----------------------------------

A configuration finds a field by its property name.

#. In the page builder, open the settings of the field and go to the **API**
   tab.

#. Write down the **Property Name**. Do this for every field you want to change.

   .. figure:: ../../_assets/web-app/configs-support/property-name.png
      :alt: The API tab of the Store field with the Property Name store
      :width: 100%

Step 2: Add a configuration
---------------------------

#. On the app's edit page, find **Stages**. Click the gear icon on the right,
   **Add/Select configuration**.

   .. figure:: ../../_assets/web-app/configs-support/gear-icon.png
      :alt: The Stages part of the edit page, with the gear icon Add/Select configuration on the right
      :width: 100%

#. Click **Add Config**.

   .. figure:: ../../_assets/web-app/configs-support/config-list.png
      :alt: The App Configurations window with the Add Config button, and the configuration Europe stores with a pencil, a star and a bin
      :width: 80%

#. Type a **Name**, for example ``Europe stores``.

#. Fill in one row for each field. The blue **+** adds a row, and the red
   button removes one.

   .. figure:: ../../_assets/web-app/configs-support/add-config1.png
      :alt: The Add App Configuration window with six rows, one for each type of field, and the Save button
      :width: 100%

#. Click **Save**.

What to enter in a row:

.. list-table::
   :header-rows: 1
   :widths: 25 75

   * - Column
     - What to enter
   * - **Select Type**
     - The type of the field: ``textfield``, ``select``, ``selectboxes``,
       ``button``, ``checkbox`` or ``radio``.
   * - **Property Name**
     - The property name from step 1.
   * - **Values**
     - For a text field, the text it shows. For ``select``, ``selectboxes`` and
       ``radio``, the choices with ``|`` between them, for example
       ``Laptops | Phones``.
   * - **Label**
     - The new label. Leave it empty to keep the old one.
   * - **Default Value**
     - What is chosen when the page opens. It must be one of the choices.
   * - **Select Stage**
     - The stage where the field is. If you don't choose one, the row applies to
       every stage that has a field with this property name.

People can see one text while the workflow gets another. Type both with a colon,
such as ``Spain:ES | Italy:IT``. People see Spain, and the workflow gets ``ES``.
In **Default Value**, type the part after the colon: ``ES``.

.. note::

   * **select**: **Default Value** works only if **Multiple Values** is ticked on
     the **Data** tab of the field.
   * **selectboxes**: to tick several boxes, type them without spaces, such as
     ``Laptops|Phones``.
   * **checkbox**: choose **True** to tick the box. If you don't want it ticked,
     leave **Select default value**.

Step 3: Turn the configuration on
---------------------------------

#. In **App Configurations**, click the star of the configuration. A filled star
   means that it is on.

   .. figure:: ../../_assets/web-app/configs-support/star-icon.png
      :alt: The App Configurations window, where the star of Europe stores is filled
      :width: 80%

Only one configuration can be on at a time. It applies to everyone who opens the
app.

The pencil next to the star changes the configuration. The bin deletes it.

Step 4: Open the app
--------------------

#. On the app's edit page, click **Run**. The page shows the values of the
   configuration.

   .. figure:: ../../_assets/web-app/configs-support/run-2.png
      :alt: The Order Details page with the store Madrid, the country Spain and the button Order now
      :width: 100%

To go back to the values from the page builder, click the star again. In this
example, the store is then New York and the button says **Continue**.

.. figure:: ../../_assets/web-app/configs-support/run-1.png
   :alt: The Order Details page without the configuration, with the store New York, the region East and the button Continue
   :width: 100%
