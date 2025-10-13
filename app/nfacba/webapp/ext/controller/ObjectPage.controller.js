sap.ui.define(['sap/ui/core/mvc/ControllerExtension'], function (ControllerExtension) {
	'use strict';

	return ControllerExtension.extend('nfacba.ext.controller.ObjectPage', {
		// this section allows to extend lifecycle hooks or hooks provided by Fiori elements
		override: {
			/**
			 * Called when a controller is instantiated and its View controls (if available) are already created.
			 * Can be used to modify the View before it is displayed, to bind event handlers and do other one-time initialization.
			 * @memberOf nfacba.ext.controller.ObjectPage
			 */
			onInit: function () {
				debugger
				console.log("dyiegduygewfu");
				// you can access the Fiori elements extensionAPI via this.base.getExtensionAPI
				var oModel = this.base.getExtensionAPI().getModel();
				var headerContainer = sap.ui.core.Element.getElementById("nfacba::NfaDetailsObjectPage--fe::ObjectPage-OPHeaderContent");
				headerContainer?.addStyleClass("myCustomHeaderContainer");
				var innerGrid = sap.ui.core.Element.getElementById("nfacba::NfaDetailsObjectPage--fe::CustomSubSection::Fragment-innerGrid");
				innerGrid?.addStyleClass("myInnerGrid");
			},
			routing: {
				onAfterBinding: async function (oBindingContext) {
					debugger
					//Generate a Unique ID.
					function generateUniqueId() {
						// Generate a random number
						var randomNumber = Math.floor(Math.random() * 1000000);

						// Get the current timestamp
						var timestamp = new Date().getTime();

						// Combine timestamp and random number to create a unique ID
						var uniqueId = timestamp + '-' + randomNumber;

						return uniqueId;
					}

					//Removing EDIT DELETE and ACTION button.
					setTimeout(() => {
						let editButton = sap.ui.core.Element.getElementById("nfacba::NfaDetailsObjectPage--fe::StandardAction::Edit");
						editButton?.setVisible(false);

						let deleteButton = sap.ui.core.Element.getElementById("nfacba::NfaDetailsObjectPage--fe::StandardAction::Delete");
						deleteButton?.setVisible(false);

						let actionButton = sap.ui.core.Element.getElementById("nfacba::NfaDetailsObjectPage--fe::ObjectPageDynamicHeaderTitle-_actionsToolbar");
						actionButton?.setVisible(false);

					}, 1000);

					var sbindingPath = oBindingContext.sPath;
					var DocID = sbindingPath?.match(/'([^']+)'/);
					console.log(DocID);
					// sap.ui.core.BusyIndicator.show();

					sap.ui.core.Element.getElementById('nfacba::NfaDetailsObjectPage--fe::CustomSection::Fragment')?.setShowTitle(false);

					let funcName = 'nfaObjectPageData'
					let oFunction = this.base.getView().getModel().bindContext(`/${funcName}(...)`)
					oFunction.setParameter('projectId', DocID[1])
					await oFunction.execute();
					var details = oFunction.getBoundContext().getValue();
					let aAllDetails = JSON.parse(details.value);
					console.log('allDeatils', aAllDetails);

					// Header
					var header = aAllDetails[0][0] || {};

					// Vendors
					var vendorsRaw = aAllDetails[2] || [];
					var roundsRaw = aAllDetails[1] || [];
					var itemsRaw = aAllDetails[3] || [];

					// Map rounds and items to vendors
					var vendors = vendorsRaw.map(vendor => {
						// Filter rounds for this vendor
						var vendorRounds = roundsRaw
							.filter(r => r.idd === vendor.VendorName)
							.map(round => {
								// Map items for this vendor and round
								var roundItems = itemsRaw
									.filter(i => i.ProposedVendorCode === vendor.ProposedVendorCode && i.round === round.round)
									.map(item => ({
										ItemCode: item.ItemCode,
										Uom: item.Uom,
										UnitPrice: item.UnitPrice,
										Quantity: item.Quantity || 0,
										Total: item.UnitPrice && item.Quantity ? parseFloat(item.UnitPrice) * parseFloat(item.Quantity) : 0
									}));
								return {
									...round,
									items: roundItems
								};
							});
						return {
							...vendor,
							roundDetails: vendorRounds
						};
					});

					var oData = {
						header: header,
						vendors: vendors
					};

					var oModel = new JSONModel(oData);
					this.getView().setModel(oModel, "detailsModel");


				}
			}
		}
	});
});
