using NfaForm as service from '../../srv/service';

annotate service.NfaDetails with @(
    UI.FieldGroup #GeneratedGroup: {
        $Type: 'UI.FieldGroupType',
        Data : [
            {
                $Type: 'UI.DataField',
                Label: 'NfaNumber',
                Value: NfaNumber,
            },
            {
                $Type: 'UI.DataField',
                Label: 'BUORPurchasingGroup',
                Value: BUORPurchasingGroup,
            },
            {
                $Type: 'UI.DataField',
                Label: 'PlantCode',
                Value: PlantCode,
            },
            {
                $Type: 'UI.DataField',
                Label: 'Status',
                Value: Status,
            },
            {
                $Type: 'UI.DataField',
                Label: 'SBUUnitLocation',
                Value: SBUUnitLocation,
            },
            {
                $Type: 'UI.DataField',
                Label: 'AmendmentInExistingPoArcContract',
                Value: AmendmentInExistingPoArcContract,
            },
            {
                $Type: 'UI.DataField',
                Label: 'PricingInBusinessPlanIfApplicable',
                Value: PricingInBusinessPlanIfApplicable,
            },
            {
                $Type: 'UI.DataField',
                Label: 'PriceJustification',
                Value: PriceJustification,
            },
            {
                $Type: 'UI.DataField',
                Label: 'DeviationsfromGroupPhilosophyCardinalRules',
                Value: DeviationsfromGroupPhilosophyCardinalRules,
            },
            {
                $Type: 'UI.DataField',
                Label: 'ListOfDeviation',
                Value: ListOfDeviation,
            },
            {
                $Type: 'UI.DataField',
                Label: 'PenaltyClauseForQuality',
                Value: PenaltyClauseForQuality,
            },
            {
                $Type: 'UI.DataField',
                Label: 'PenaltyCriteria',
                Value: PenaltyCriteria,
            },
            {
                $Type: 'UI.DataField',
                Label: 'RationaleIfNotL1',
                Value: RationaleIfNotL1,
            },
            {
                $Type: 'UI.DataField',
                Label: 'NFAID',
                Value: NFAID,
            },
            {
                $Type: 'UI.DataField',
                Label: 'ApprovingPlant',
                Value: ApprovingPlant,
            },
            {
                $Type: 'UI.DataField',
                Label: 'ExistingPoNumber',
                Value: ExistingPoNumber,
            },
            {
                $Type: 'UI.DataField',
                Label: 'AmendmentValueTotalNfaAmount',
                Value: AmendmentValueTotalNfaAmount,
            },
            {
                $Type: 'UI.DataField',
                Label: 'Budget',
                Value: Budget,
            },
            {
                $Type: 'UI.DataField',
                Label: 'RationalForNotDoingAuction',
                Value: RationalForNotDoingAuction,
            },
            {
                $Type: 'UI.DataField',
                Label: 'IsAnyNewInitiativeBestpractices',
                Value: IsAnyNewInitiativeBestpractices,
            },
            {
                $Type: 'UI.DataField',
                Label: 'NegotiationCommittee',
                Value: NegotiationCommittee,
            },
            {
                $Type: 'UI.DataField',
                Label: 'IsThereAnyImportSupplyUnderThisProposal',
                Value: IsThereAnyImportSupplyUnderThisProposal,
            },
            {
                $Type: 'UI.DataField',
                Label: 'LastPurchasePriceClpp',
                Value: LastPurchasePriceClpp,
            },
            {
                $Type: 'UI.DataField',
                Label: 'SavingIncreaseAmountOnLpp',
                Value: SavingIncreaseAmountOnLpp,
            },
            {
                $Type: 'UI.DataField',
                Label: 'PricesAre',
                Value: PricesAre,
            },
            {
                $Type: 'UI.DataField',
                Label: 'Comments',
                Value: Comments,
            },
            {
                $Type: 'UI.DataField',
                Label: 'StatusInd',
                Value: StatusInd,
            },
            {
                $Type: 'UI.DataField',
                Label: 'CreatedBy',
                Value: CreatedBy,
            },
            {
                $Type: 'UI.DataField',
                Label: 'TaskId',
                Value: TaskId,
            },
        ],
    },
    UI.Facets                    : [

    ],
    UI.LineItem                  : [
        {
            $Type: 'UI.DataField',
            Label: 'NfaNumber',
            Value: NfaNumber,
        },
        {
            $Type: 'UI.DataField',
            Label: 'BUORPurchasingGroup',
            Value: BUORPurchasingGroup,
        },
        {
            $Type: 'UI.DataField',
            Label: 'PlantCode',
            Value: PlantCode,
        },
        {
            $Type: 'UI.DataField',
            Label: 'Status',
            Value: Status,
        },
        {
            $Type: 'UI.DataField',
            Label: 'SBUUnitLocation',
            Value: SBUUnitLocation,
        },
    ],
    UI.HeaderInfo                : {
        Title         : {
            $Type      : 'UI.DataField',
            Value      : {
                $Type : 'Edm.String',
                $value: 'Comparative Statement'
            },
            Description: {
                $Type: 'UI.DataField',
                Value: {$Path: 'NfaNumber'}
            },
        },
        TypeName      : '',
        TypeNamePlural: '',
    },
);
