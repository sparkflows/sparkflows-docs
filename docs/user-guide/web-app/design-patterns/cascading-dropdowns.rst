Cascading Dropdowns
===================

Cascading dropdowns depend on each other. People choose a country, and the next
list shows only the states of that country. They choose a state, and the last
list shows only its cities.

On this page you build these three dropdowns:

.. figure:: ../../../_assets/web-app/cascading-dropdowns/dropdowns-filled.png
   :alt: Three dropdowns below each other with India, Maharashtra and Mumbai chosen
   :width: 80%

You need a little JavaScript for it. You can copy it from this page.

Before you start
----------------

* **Your app has a stage for the dropdowns.** If not, :doc:`add one
  </user-guide/web-app/adding-stages/add-stages>`.

Step 1: Add the first dropdown
------------------------------

#. On the stage, click **Edit** to open the page builder.

#. Drag **Select** onto the page. Its settings open.

#. On the **Display** tab, type ``Select Country`` in **Label**. The app makes
   the property name ``selectCountry`` from it. The code in the next step uses
   this name.

#. On the **Data** tab, set **Data Source Type** to **Raw JSON**.

#. Paste this list into **Data Source Raw JSON**. It holds the countries, their
   states and their cities:

   .. code-block:: json

      [
        {"label": "India", "state": [
          {"label": "Maharashtra", "city": ["Mumbai", "Nagpur"]},
          {"label": "Karnataka", "city": ["Bengaluru"]}
        ]},
        {"label": "USA", "state": [
          {"label": "California", "city": ["California City", "Los Angeles"]},
          {"label": "New York", "city": ["New York City"]}
        ]}
      ]

   .. figure:: ../../../_assets/web-app/cascading-dropdowns/select-settings.png
      :alt: The Data tab of the dropdown with the data source type Raw JSON and the list of countries, states and cities
      :width: 100%

#. Click **Save**.

Step 2: Add the second dropdown
-------------------------------

#. Drag another **Select** below the first one.

#. On the **Display** tab, type ``Select State`` in **Label**.

#. On the **Data** tab, set **Data Source Type** to **Raw JSON**. Leave the box
   for the list as it is. The code fills it.

#. Further down on the same tab, open **Calculated Value**. Paste this code into
   the **JavaScript** box:

   .. code-block:: javascript

      component.redrawOn = 'selectCountry';
      component.clearOnRefresh = true;

      var chosen = [].concat(data.selectCountry || []);
      if (chosen.length && chosen[0].state) {
        component.data.json = chosen.flatMap(item => item.state);
        data.selectCountry = chosen.map(item => item.label).join(',');
        instance.updateItems(null, true);
      }

   .. figure:: ../../../_assets/web-app/cascading-dropdowns/javascript-logic-1.png
      :alt: The JavaScript box under Calculated Value with the code that fills the list of states
      :width: 100%

#. Click **Save**.

When people choose a country, the code puts its states into this list. If they
choose another country, the state they chose before is cleared.

Step 3: Add the third dropdown
------------------------------

Do the same as in step 2, with two changes:

* The **Label** is ``Select City``.
* The code looks at the state and takes its cities:

  .. code-block:: javascript

     component.redrawOn = 'selectState';
     component.clearOnRefresh = true;

     var chosen = [].concat(data.selectState || []);
     if (chosen.length && chosen[0].city) {
       component.data.json = chosen.flatMap(item => item.city);
       data.selectState = chosen.map(item => item.label).join(',');
       instance.updateItems(null, true);
     }

  .. figure:: ../../../_assets/web-app/cascading-dropdowns/javascript-logic-2.png
     :alt: The JavaScript box of the third dropdown with the code that fills the list of cities
     :width: 100%

Step 4: Save and try it
-----------------------

#. Click **Done** at the top right. This saves the page and takes you back to the
   app.

#. On the stage, click **Preview**, the icon with the eye. Choose a country and
   check that the right states appear. The lists of states and cities stay empty
   in the page builder. They work only in the preview and in the running app.

Use the choices in your workflow
--------------------------------

The workflow gets each choice as text, in a parameter with the property name of
the dropdown. For the city, for example, type ``${selectCity}`` in a node.

Use your own lists
------------------

You can use other names than country, state and city. Change them in the list and
in the code. If you change the label of a dropdown, check its **Property Name** on
the **API** tab. The code must use the same name.
