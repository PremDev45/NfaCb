sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"nfacba/test/integration/pages/NfaDetailsList",
	"nfacba/test/integration/pages/NfaDetailsObjectPage"
], function (JourneyRunner, NfaDetailsList, NfaDetailsObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('nfacba') + '/test/flp.html#app-preview',
        pages: {
			onTheNfaDetailsList: NfaDetailsList,
			onTheNfaDetailsObjectPage: NfaDetailsObjectPage
        },
        async: true
    });

    return runner;
});

