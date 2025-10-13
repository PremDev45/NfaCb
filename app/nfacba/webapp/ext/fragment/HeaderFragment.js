sap.ui.define([
    "sap/m/MessageToast"
], function (MessageToast) {
    'use strict';

    return {
        onPress: function (oEvent) {
            MessageToast.show("Custom handler invoked.");
        },

        onRowExpand: function (oEvent) {
            debugger;
            if (oEvent.getSource().getText() == "ItemList-ExpandAll") {
                debugger;
                oEvent.getSource().setText("ItemList-CollapseAll");

                let totalIncluding = sap.ui.core.Element.getElementById('nfacba::NfaDetailsObjectPage--fe::CustomSubSection::Fragment--icon2');
                if (totalIncluding?.getSrc() == "sap-icon://navigation-right-arrow") {
                    totalIncluding.firePress();
                }

                let viewMorePriceBasis = sap.ui.core.Element.getElementById('nfacba::NfaDetailsObjectPage--fe::CustomSubSection::Fragment--icon3');
                if (viewMorePriceBasis?.getSrc() == "sap-icon://navigation-right-arrow") {
                    viewMorePriceBasis.firePress();
                }

            }
            else {
                oEvent.getSource().setText("ItemList-ExpandAll");

                let totalIncluding = sap.ui.core.Element.getElementById('nfacba::NfaDetailsObjectPage--fe::CustomSubSection::Fragment--icon2');
                if (totalIncluding?.getSrc() == "sap-icon://navigation-up-arrow") {
                    totalIncluding.firePress();
                }

                let viewMorePriceBasis = sap.ui.core.Element.getElementById('nfacba::NfaDetailsObjectPage--fe::CustomSubSection::Fragment--icon3');
                if (viewMorePriceBasis?.getSrc() == "sap-icon://navigation-down-arrow") {
                    viewMorePriceBasis.firePress();
                }
            }
        }
    };
});
