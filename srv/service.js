const cds = require('@sap/cds');

module.exports = cds.service.impl(async function () {
    let { NfaDetails, NfaVendorData, NfaVendorItemsDetails, NfaEventHistory, NfaVendorDueDeligenceDetails } = this.entities;

    this.on('nfaObjectPageData', async (req) => {
        // debugger

        console.log('Triggered', req.data);
        const NfaId = req.data.projectId;
        const nfaRecord = await SELECT.from(NfaDetails).where({ NfaNumber: NfaId });
        const nfaEventHistory = await SELECT.from(NfaEventHistory).where({ NfaNumber: NfaId });
        const vendorDataRecord = await SELECT.from(NfaVendorData).where({ NfaNumber: NfaId });
        const vendorDataItemRecord = await SELECT.from(NfaVendorItemsDetails).where({ NfaNumber: NfaId });
        const vendorDueDeligenceDetails = await SELECT.from(NfaVendorDueDeligenceDetails).where({ NfaNumber: NfaId });
        let result = [nfaRecord, nfaEventHistory, vendorDataRecord, vendorDataItemRecord, vendorDueDeligenceDetails];
        return JSON.stringify(result);
    })
})