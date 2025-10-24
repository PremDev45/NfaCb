const cds = require('@sap/cds');
const { generateNfaExcel } = require('./excel_utils'); // ✅ Import added

module.exports = cds.service.impl(async function () {
  const { NfaDetails, NfaVendorData, NfaVendorItemsDetails, NfaEventHistory, NfaVendorDueDeligenceDetails } = this.entities;

  this.on('nfaObjectPageData', async (req) => {
    console.log('Triggered', req.data);
    const NfaId = req.data.projectId;

    const nfaRecord = await SELECT.from(NfaDetails).where({ NfaNumber: NfaId });
    const nfaEventHistory = await SELECT.from(NfaEventHistory).where({ NfaNumber: NfaId });
    const vendorDataRecord = await SELECT.from(NfaVendorData).where({ NfaNumber: NfaId });
    const vendorDataItemRecord = await SELECT.from(NfaVendorItemsDetails).where({ NfaNumber: NfaId });
    const vendorDueDeligenceDetails = await SELECT.from(NfaVendorDueDeligenceDetails).where({ NfaNumber: NfaId });

    return JSON.stringify([
      nfaRecord,
      nfaEventHistory,
      vendorDataRecord,
      vendorDataItemRecord,
      vendorDueDeligenceDetails
    ]);
  });

  this.on("generateExcel", async (req) => {
    try {
      const NfaNumber = req.data.DocId;
      if (!NfaNumber) return req.error(400, "Missing NFA Number");

      // --- Fetch Data ---
      const nfaDetails = await SELECT.from(NfaDetails).where({ NfaNumber });
      const vendorData = await SELECT.from(NfaVendorData).where({ NfaNumber });
      const nfavendorduedeligenceDetails = await SELECT.from(NfaVendorDueDeligenceDetails).where({ NfaNumber });
      const itemDetails = await SELECT.from(NfaVendorItemsDetails).where({ NfaNumber });

      // --- Merge Risk Scores ---
      for (const v of vendorData) {
        const matched = nfavendorduedeligenceDetails.find(
          (item) => item.ProposedVendorCode === v.ProposedVendorCode
        );
        v.RiskScore = matched ? matched.RiskScore : null;
      }

      // --- Generate Excel ---
      const workbook = await generateNfaExcel(
        { nfaDetails, vendorDetails: vendorData, itemDetails },
        NfaNumber
      );
      const buffer = await workbook.xlsx.writeBuffer();

      // --- Send File as Response ---
      req.res.setHeader(
        "Content-Disposition",
        `attachment; filename="NFA_${NfaNumber}.xlsx"`
      );
      req.res.setHeader(
        "Content-Type",
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
      );
      req.res.end(buffer);
    } catch (err) {
      console.error("❌ Excel generation failed:", err);
      req.error(500, `Excel generation failed: ${err.message}`);
    }
  });
});
