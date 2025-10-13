sap.ui.define([
    "sap/m/MessageToast"
], function(MessageToast) {
    'use strict';

    return {

        onPress: function(oEvent) {
            MessageToast.show("Custom handler invoked.");
        },

        onToggleHeader: function(oEvent) {
            debugger;
            const table = sap.ui.getCore().byId("headerTable");
            table.setVisible(!table.getVisible());
            oEvent.getSource().setText(table.getVisible() ? "Collapse" : "Expand");
        },

        onToggleVendors: function(oEvent) {
            debugger;
            const table = sap.ui.getCore().byId("vendorsTable");
            table.setVisible(!table.getVisible());
            oEvent.getSource().setText(table.getVisible() ? "Collapse" : "Expand");
        },

        onToggleItems: function(oEvent) {
            debugger;
            const table = sap.ui.getCore().byId("itemsTable");
            table.setVisible(!table.getVisible());
            oEvent.getSource().setText(table.getVisible() ? "Collapse" : "Expand");
        }

    };
});
