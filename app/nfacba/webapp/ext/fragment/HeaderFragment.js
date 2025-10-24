sap.ui.define([
    "sap/m/MessageToast"
], function (MessageToast) {
    'use strict';

    return {
        onPress: function (oEvent) {
            MessageToast.show("Custom handler invoked.");
        },
        onExportExcel: async function (oEvent) {
            debugger;
            const url = window.location.href;
            const NfaNumber = (url.match(/NfaNumber='([^']+)'/) || [])[1] || null;

            if (!NfaNumber) {
                sap.m.MessageToast.show("NFA Number not found.");
                return;
            }

            try {
                const serviceUrl = `/odata/v4/nfa-form/generateExcel(DocId='${NfaNumber}')`;

                const response = await fetch(serviceUrl);
                if (!response.ok) throw new Error("Failed to generate Excel");

                const blob = await response.blob();
                const blobUrl = window.URL.createObjectURL(blob);

                const a = document.createElement("a");
                a.href = blobUrl;
                a.download = `NFA_${NfaNumber}.xlsx`;
                document.body.appendChild(a);
                a.click();
                a.remove();

                window.URL.revokeObjectURL(blobUrl);
                sap.m.MessageToast.show("Excel downloaded successfully");
            } catch (err) {
                console.error("Excel download failed:", err);
                sap.m.MessageToast.show("Excel download failed");
            }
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
