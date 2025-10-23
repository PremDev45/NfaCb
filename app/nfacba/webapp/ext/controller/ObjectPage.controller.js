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
					var vendorsRaw = aAllDetails[2] || [];//VENDOR DATA
					var roundsRaw = aAllDetails[1] || [];//ROUNDS DATA
					var itemsRaw = aAllDetails[3] || [];//ITEMS DATA
					console.log("itemsRaw", itemsRaw);
					var duedeligenceRaw = aAllDetails[4] || [];//DUE DATA
					console.log('duedeligenceRaw', duedeligenceRaw);
					let maxRoundNew = '';
					let maxRoundVendorItems = '';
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

					//#################################################################
					//Function to fetch the Latest Round for showing Awarded Vendor.
					// function getLatestAwardedVendors(data) {
					// 	// Filter only awarded vendors
					// 	const awarded = data.filter(item => item.AwardedVendor === "Yes");

					// 	// Create a map to track the latest round per vendor
					// 	const latestPerVendor = {};

					// 	awarded.forEach(item => {
					// 		const vendor = item.VendorName;
					// 		if (!latestPerVendor[vendor] || item.round > latestPerVendor[vendor].round) {
					// 			latestPerVendor[vendor] = item;
					// 		}
					// 	});

					// 	// Convert to array of objects with only VendorName and AwardedVendor
					// 	return Object.values(latestPerVendor);
					// }
					function getLatestAwardedVendors(data) {
						// Filter only awarded vendors
						const awarded = data.filter(item => item.AwardedVendor === "Yes");

						if (awarded.length === 0) return [];

						// Find the overall maximum round number
						const maxRound = Math.max(...awarded.map(item => item.round));
						maxRoundNew = maxRound;
						maxRoundVendorItems = itemsRaw.filter(item => item.round === maxRoundNew);
						console.log("maxRoundVendors", maxRoundVendorItems);
						// Filter vendors whose round equals the max round
						const latestVendors = awarded.filter(item => item.round === maxRound);

						return latestVendors;
					}

					var data = vendorsRaw;
					const latestAwarded = getLatestAwardedVendors(data);
					console.log(latestAwarded);

					//#################################################################
					// Create a JSON model and set the data
					var oModel = new sap.ui.model.json.JSONModel();
					oModel.setData({ vendors: latestAwarded });
					// Get the table by its ID
					var oTable = sap.ui.core.Element.getElementById("nfacba::NfaDetailsObjectPage--fe::CustomSubSection::Fragment--_IDGenTable");
					// Bind the items of the table to the model
					if (oTable) {
						oTable.setModel(oModel);
						oTable.bindItems({
							path: "/vendors",
							template: new sap.m.ColumnListItem({
								cells: [
									new sap.m.HBox({
										alignItems: "Center",
										justifyContent: "Start"
									}).addStyleClass("vendor-name-cell")
										.addItem(new sap.m.Text({
											text: "{VendorName}"
										}).addStyleClass("vendor-name-text")),

									new sap.m.HBox({
										alignItems: "Center",
										justifyContent: "Start"
									}).addStyleClass("awarded-vendor-cell")
										.addItem(new sap.m.Text({
											text: "{AwardedVendor}"
										}).addStyleClass("awarded-vendor-text"))
								]
							}).addStyleClass("vendor-table-row")
						}).addStyleClass("vendor-table beautified-table");
					}

					//#################################################################
					//Showing Items Detials UOM,ITEM DESCRIPTION,QUANTITY AND MANY COMMON FIELDS BELOW THE VENDOR.


					// vendorItems is your array
					debugger;
					var vendorItems = itemsRaw;
					// Step 1: Find the maximum round
					// Step 1: Find the latest round
					var maxRound = Math.max(...vendorItems.map(item => item.round));

					// Step 2: Filter items for the latest round
					var latestRoundItems = vendorItems.filter(item => item.round === maxRound);
					console.log("latestRoundItems", latestRoundItems);

					// Step 3: Deduplicate by ItemCode
					var uniqueItemsMap = {};
					latestRoundItems.forEach(item => {
						// Only keep the first occurrence of each ItemCode
						if (!uniqueItemsMap[item.ItemCode]) {
							uniqueItemsMap[item.ItemCode] = item;
						}
					});
					var uniqueItems = Object.values(uniqueItemsMap);
					console.log("uniqueItems", uniqueItems);
					// Step 4: Create JSON model
					var oModel = new sap.ui.model.json.JSONModel();
					oModel.setData({ items: uniqueItems });

					// Step 5: Bind to table
					var oTable = sap.ui.core.Element.getElementById("nfacba::NfaDetailsObjectPage--fe::CustomSubSection::Fragment--_IDGenTable1").addStyleClass("LeftSideItemTable")
					if (oTable) {
						oTable.setModel(oModel);

						oTable.bindItems({
							path: "/items",
							template: new sap.m.ColumnListItem({
								cells: [
									new sap.m.HBox({ alignItems: "Center" })
										.addStyleClass("item-name-cell")
										.addItem(new sap.m.Text({
											text: "{Name}"
										}).addStyleClass("item-name-text")),

									new sap.m.HBox({ alignItems: "Center" })
										.addStyleClass("item-code-cell")
										.addItem(new sap.m.Text({
											text: "{ItemCode}"
										}).addStyleClass("item-code-text")),

									new sap.m.HBox({ alignItems: "Center" })
										.addStyleClass("uom-cell")
										.addItem(new sap.m.Text({
											text: "{Uom}"
										}).addStyleClass("uom-text")),

									new sap.m.HBox({ alignItems: "Center" })
										.addStyleClass("quantity-cell")
										.addItem(new sap.m.Text({
											text: "{Quantity}"
										}).addStyleClass("quantity-text"))
								]
							}).addStyleClass("items-table-row")
						});
					}

					//#################################################################
					//BINDING CARDS FOR EACH SUPPLIER.
					debugger;

					const uniqueSuppliersMap = new Map();

					vendorsRaw.forEach(vendor => {
						const name = vendor.VendorName?.trim();
						const code = vendor.ProposedVendorCode?.trim();

						// Only add if name exists
						if (name) {
							const key = `${name}|${code}`; // unique key combining both fields
							if (!uniqueSuppliersMap.has(key)) {
								uniqueSuppliersMap.set(key, { VendorName: name, ProposedVendorCode: code });
							}
						}
					});

					// Convert map values to array and sort by VendorName (you can change to code if needed)
					const uniqueSuppliers = [...uniqueSuppliersMap.values()].sort((a, b) =>
						a.VendorName.localeCompare(b.VendorName)
					);
					debugger;
					console.log(uniqueSuppliers);


					var oHBox = sap.ui.core.Element.getElementById("nfacba::NfaDetailsObjectPage--fe::CustomSubSection::Fragment--_IDGenHBox3");
					oHBox.addStyleClass("VendorHBoxScroll");
					if (oHBox) {
						oHBox.removeAllItems();
					}
					uniqueSuppliers.forEach((vendor, index) => {
						const innerItems = [];

						// --- Check if vendor is awarded ---
						const isAwarded = latestAwarded.some(a => a.ProposedVendorCode === vendor.ProposedVendorCode);
						if (isAwarded) {
							const oStatus = new sap.m.ObjectStatus({
								text: "Awarded",
								state: "Success"
							});
							innerItems.push(
								new sap.m.HBox({
									items: [oStatus],
									justifyContent: "SpaceBetween",
									alignItems: "Center"
								})
							);
						}

						// --- Create main container for item/round details ---
						const oItemHbox = new sap.m.HBox({ items: [] }).addStyleClass("roundsValuesHBox");

						// --- Check if vendor participated in max round ---
						const isInLatestRound = maxRoundVendorItems.some(
							item => item.ProposedVendorCode === vendor.ProposedVendorCode
						);

						if (isInLatestRound) {
							// Vendor participated
							const vendorLatestItems = maxRoundVendorItems.filter(
								item => item.ProposedVendorCode === vendor.ProposedVendorCode
							);

							const matchedDue = duedeligenceRaw.find(
								due => due.ProposedVendorCode === vendor.ProposedVendorCode
							);

							const roundLabel = new sap.m.Label({
								text: "Round " + (vendorLatestItems[0]?.round || "")
							}).addStyleClass("roundLabel");

							const riskScoreVBox = new sap.m.VBox({
								items: [
									new sap.m.Label({ text: "Risk Score:" }),
									new sap.m.Text({ text: matchedDue?.RiskScore || "NA" })
								]
							}).addStyleClass("riskFieldsVBox");

							const divider = new sap.m.HBox({
								height: "2rem",
								items: [
									new sap.m.VBox({ height: "2px", width: "100%" })
										.addStyleClass("horizontalDivider sapUiSmallMarginTop sapUiSmallMarginBottom")
								]
							});

							const title = new sap.m.Title({ text: "Item Details", level: "H5" });

							const table = new sap.m.Table({
								inset: false,
								fixedLayout: false
							}).addStyleClass("beautified-table");

							table.addColumn(new sap.m.Column({ header: new sap.m.Label({ text: "Field" }) }));

							const tableFields = [
								{ label: "Item Name", key: "Name" },
								{ label: "Freight", key: "Freight" },
								{ label: "Discount Percentage", key: "DiscountPercentage" },
								{ label: "Labour Cost", key: "LabourCost" },
								{ label: "Material Cost", key: "MaterialCost" },
								{ label: "Packaging Cost", key: "PackagingCost" },
								{ label: "Processing Cost", key: "ProcessingCost" },
								{ label: "Landed Price", key: "LandedPrice" },
								{ label: "Tax", key: "IndianTaxPER" }
							];

							vendorLatestItems.forEach((item, idx) => {
								table.addColumn(new sap.m.Column({ header: new sap.m.Label({ text: `Value ${idx + 1}` }) }));
							});

							tableFields.forEach(field => {
								const cells = [new sap.m.Text({ text: field.label }).addStyleClass("field-label")];
								vendorLatestItems.forEach(item => {
									cells.push(new sap.m.Text({ text: item[field.key] || "NA" }).addStyleClass("value-text"));
								});
								table.addItem(new sap.m.ColumnListItem({ cells }));
							});

							const oRoundVBox = new sap.m.VBox({
								items: [roundLabel, riskScoreVBox, divider, title, table].filter(Boolean)
							}).addStyleClass("roundValueColumn sapUiSmallMargin");

							oItemHbox.addItem(oRoundVBox);
						} else {
							// Vendor did not participate in latest round
							const oMessageBox = new sap.m.HBox({
								justifyContent: "Center",
								alignItems: "Center",
								items: [
									new sap.m.ObjectStatus({
										text: "Vendor did not participate in the latest round",
										state: "Warning"
									})
								]
							}).addStyleClass("notParticipatedBox");
							oItemHbox.addItem(oMessageBox);
						}

						// --- Wrap in Scroll Container ---
						const oScrollContainer = new sap.m.ScrollContainer({
							horizontal: true,
							vertical: true,
							content: [oItemHbox]
						}).addStyleClass("roundsScrollContainer");

						innerItems.push(oScrollContainer);

						// --- Panel and card layout ---
						const oPanel = new sap.m.Panel({
							headerToolbar: new sap.m.Toolbar({
								content: [
									new sap.m.Title({ text: `Supplier ${index + 1}: ${vendor.VendorName}` }),
									new sap.m.ToolbarSpacer(),
									new sap.m.Button({
										text: "Compare Rounds",
										icon: "sap-icon://compare",
										press: function () { showCompareDialog(vendor, data, itemsRaw); }
									}).addStyleClass("CompareButton")
								]
							}),
							expandable: false,
							content: [new sap.m.VBox({ items: innerItems })]
						}).addStyleClass("sapUiNoContentPadding");

						const mainVbox = new sap.m.VBox({ items: [oPanel], width: "46%" })
							.addStyleClass("sapUiSmallMargin cardBox");

						oHBox.addItem(mainVbox);
					});


					function showCompareDialog(vendor, data, itemsRaw) {
						debugger;

						const vendorRounds = itemsRaw.filter(
							(r) => r.ProposedVendorCode === vendor.ProposedVendorCode
						);

						if (!vendorRounds || vendorRounds.length === 0) {
							sap.m.MessageToast.show("No round data available for this supplier.");
							return;
						}

						// Sort rounds by round number
						vendorRounds.sort((a, b) => (a.round || 0) - (b.round || 0));

						const matchedDue = duedeligenceRaw.find(
							(due) => due.ProposedVendorCode === vendor.ProposedVendorCode
						);

						// Horizontal container for rounds
						const oFieldsHBox = new sap.m.HBox({
							width: "100%",
						}).addStyleClass("compareRoundsHBox");

						// Get unique round numbers
						const uniqueRounds = [...new Set(vendorRounds.map(r => r.round))];

						uniqueRounds.forEach((roundNumber) => {
							const roundItems = vendorRounds.filter(
								(item) => item.round === roundNumber
							);

							if (roundItems.length === 0) return;

							const tableFields = [
								{ label: "Item Name", key: "Name" },
								{ label: "Freight", key: "Freight" },
								{ label: "Discount Percentage", key: "DiscountPercentage" },
								{ label: "Labour Cost", key: "LabourCost" },
								{ label: "Material Cost", key: "MaterialCost" },
								{ label: "Packaging Cost", key: "PackagingCost" },
								{ label: "Processing Cost", key: "ProcessingCost" },
								{ label: "Landed Price", key: "LandedPrice" },
								{ label: "Tax", key: "IndianTaxPER" },
							];

							// Create vertical table
							const oTable = new sap.m.Table({
								inset: false,
								fixedLayout: false,
							}).addStyleClass("beautified-table");

							// Field column
							oTable.addColumn(new sap.m.Column({
								header: new sap.m.Label({ text: "Field" })
							}));

							// Columns for each item
							roundItems.forEach((item, index) => {
								oTable.addColumn(new sap.m.Column({
									header: new sap.m.Label({ text: `Item ${index + 1}` })
								}));
							});

							// Add rows (fields)
							tableFields.forEach((field) => {
								const cells = [
									new sap.m.Text({ text: field.label }).addStyleClass("field-label")
								];
								roundItems.forEach((item) => {
									cells.push(new sap.m.Text({ text: item[field.key] || "NA" }).addStyleClass("value-text"));
								});
								oTable.addItem(new sap.m.ColumnListItem({ cells }));
							});

							// Scroll for items if more than 2
							let oTableScroll = oTable;
							if (roundItems.length > 2) {
								oTableScroll = new sap.m.ScrollContainer({
									horizontal: true,
									vertical: false,
									content: [oTable],
									height: "auto",
									width: "100%",
								}).addStyleClass("roundTableScroll");
							}

							// VBox for each round
							const oRoundVBox = new sap.m.VBox({
								items: [
									new sap.m.Label({
										text: "Round " + (roundNumber || ""),
										design: "Bold",
									}).addStyleClass("roundHeaderLabel"),

									new sap.m.Label({
										text: "Risk Score: " + (matchedDue?.RiskScore || "NA"),
									}).addStyleClass("riskScoreLabel"),

									oTableScroll,
								],
								width: "auto",
							}).addStyleClass("compareRoundColumn sapUiSmallMargin");

							oFieldsHBox.addItem(oRoundVBox);
						});

						// Scroll for rounds if more than 4
						let oRoundsScroll = oFieldsHBox;
						if (uniqueRounds.length > 4) {
							oRoundsScroll = new sap.m.ScrollContainer({
								horizontal: true,
								vertical: false,
								content: [oFieldsHBox],
								width: "100%",
								height: "450px",
							}).addStyleClass("compareDialogScroll");
						}

						// Dialog
						const oDialog = new sap.m.Dialog({
							title: `Compare Rounds - ${vendor.VendorName}`,
							contentWidth: "85%",
							contentHeight: "auto",
							resizable: true,
							draggable: true,
							content: [oRoundsScroll],
							buttons: [
								new sap.m.Button({
									text: "Close",
									press: function () {
										oDialog.close();
									},
								}),
							],
							afterClose: function () {
								oDialog.destroy();
							},
						}).addStyleClass("compareDialog");

						oDialog.open();
					}










					var oData = {
						header: header,
						vendors: vendors
					};


				}
			}
		}
	});
});
