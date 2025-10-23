sap.ui.define([
    "sap/m/MessageToast"
], function (MessageToast) {
    'use strict';

    return {
        onPress_includingtax: function (oEvent) {
            debugger
            MessageToast.show("Hi I am triggered");
            var hBox = oEvent.getSource().getParent().getParent().getParent().getParent();
            if (oEvent.getSource().getParent().getParent().getItems()[7].getVisible() == true) {
                oEvent.getSource().getParent().getParent().getItems()[2].setVisible(false)//freight
                oEvent.getSource().getParent().getParent().getItems()[3].setVisible(false)
                oEvent.getSource().getParent().getParent().getItems()[4].setVisible(false)
                oEvent.getSource().getParent().getParent().getItems()[5].setVisible(false)
                oEvent.getSource().getParent().getParent().getItems()[6].setVisible(false)
                oEvent.getSource().getParent().getParent().getItems()[7].setVisible(false)
                oEvent.getSource().getParent().getParent().getItems()[8].setVisible(false)//Shipment
                oEvent.getSource().setSrc("sap-icon://navigation-right-arrow");
            }
            else {
                oEvent.getSource().getParent().getParent().getItems()[2].setVisible(true)
                oEvent.getSource().getParent().getParent().getItems()[3].setVisible(true)
                oEvent.getSource().getParent().getParent().getItems()[4].setVisible(true)
                oEvent.getSource().getParent().getParent().getItems()[5].setVisible(true)
                oEvent.getSource().getParent().getParent().getItems()[6].setVisible(true)
                oEvent.getSource().getParent().getParent().getItems()[7].setVisible(true)
                oEvent.getSource().getParent().getParent().getItems()[8].setVisible(true)
                oEvent.getSource().setSrc("sap-icon://navigation-up-arrow");
            }

            // var listofsections = hBox.getItems()[1].getContent()[0].getItems();
            // for (let i = 0; i < listofsections.length; i++) {
            //     for (let k = 0; k < listofsections[i].getItems()[1].getItems().length; k++) {
            //         var oTablesection = listofsections[i].getItems()[1].getItems()[k].mAggregations.items[1].mAggregations.items[1];
            //         let len = oTablesection.getItems().length
            //         for (let j = (len - 4); j >= (len - 10); j--) {
            //             if (oTablesection.getItems()[j].getVisible() == true) {
            //                 oTablesection.getItems()[j].setVisible(false)
            //             }
            //             else {
            //                 oTablesection.getItems()[j].setVisible(true)
            //             }
            //         }
            //     }


            // }


        },
        onPress_priccebasis: function (oEvent) {
            debugger
            MessageToast.show("Me toooo");
            // var leftitems = oEvent.getSource().getParent().getParent().getItems();
            // var hBox = oEvent.getSource().getParent().getParent().getParent().getParent();
            // let leftsection = hBox.getItems()[1].getContent()[0].getItems();
            // ==================above commented by azz
            // for (let j = 0; j < leftsection.length; j++) {
            //     if (leftsection[j].getItems()[2].getVisible() == true) {
            //         leftsection[j].getItems()[2].setVisible(false);
            //     }
            //     else {
            //         leftsection[j].getItems()[2].setVisible(true);
            //     }

            // }
            // if (oEvent.getSource().getSrc() == "sap-icon://navigation-down-arrow") {
            //     oEvent.getSource().setSrc("sap-icon://navigation-right-arrow")
            // }
            // else {
            //     oEvent.getSource().setSrc("sap-icon://navigation-down-arrow")
            // }

            // for (let i = 13; i < leftitems.length; i++) {
            //     if (leftitems[i].getVisible() == true) {
            //         leftitems[i].setVisible(false);
            //         // oEvent.getSource().getParent().getItems()[0].setVisible(false);//Price details text
            //     }
            //     else {
            //         leftitems[i].setVisible(true);
            //         // oEvent.getSource().getParent().getItems()[0].setVisible(true);//Price details text
            //     }

            // }
            var oContainer = oEvent.getSource().getParent().getParent(); // The container holding the items
            var items = oContainer.getItems();
            debugger

            // Toggle visibility of specific elements inside leftSection
            var isExpanded = items[13] && items[13].getVisible(); // true = currently visible, so we need to hide

            if (isExpanded == true) {
                // Loop through items 2 to 22 and set visibility
                for (let i = 13; i <= 22; i++) {
                    if (items[i]) {
                        items[i].setVisible(!isExpanded); // Hide if currently visible, show if currently hidden
                    }
                }
            } else {
                for (let i = 13; i <= 22; i++) {
                    if (items[i]) {
                        items[i].setVisible(true); // Hide if currently visible, show if currently hidden
                    }
                }

            }

                // Toggle icon source (up/down arrow)
                var oIcon = oEvent.getSource(); // Assuming the event source is a sap.ui.core.Icon
                var currentSrc = oIcon.getSrc();
                // if (currentSrc === "sap-icon://navigation-down-arrow") {
                //     oIcon.setSrc("sap-icon://navigation-right-arrow");
                // } else {
                //     oIcon.setSrc("sap-icon://navigation-down-arrow");
                // }
                 var oIcon = oEvent.getSource();
                oIcon.setSrc(isExpanded ? "sap-icon://navigation-right-arrow" : "sap-icon://navigation-down-arrow");

            }
        
    };
    sap.ui.define([
  "sap/ui/core/mvc/Controller",
  "sap/ui/model/json/JSONModel"
], function (Controller, JSONModel) {
  "use strict";

  return Controller.extend("your.namespace.YourView", {
    onInit: function () {
      // Create JSON model with showRound2 = false by default
      var oModel = new JSONModel({
        showRound2: false
      });
      this.getView().setModel(oModel);
    },

    onToggleRound2: function () {
      var oModel = this.getView().getModel();
      var bShow = oModel.getProperty("/showRound2");
      oModel.setProperty("/showRound2", !bShow);

      // Change button text dynamically
      var oButton = this.byId("btnExpandRound2");
      if (!bShow) {
        oButton.setText("Collapse Round 2");
      } else {
        oButton.setText("Expand Round 2");
      }
    }
  });
});

});