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
            $Type : 'UI.DataField',
            Value : RfpNumber,
            Label : 'RfpNumber',
        },
        {
            $Type: 'UI.DataField',
            Label: 'BUORPurchasingGroup',
            Value: BUORPurchasingGroup,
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
        Description : {
            $Type : 'UI.DataField',
            Value : NfaNumber,
        },
    },
    UI.HeaderFacets : [
        
    ],
    UI.FieldGroup #NfaNumber : {
        $Type : 'UI.FieldGroupType',
        Data : [
            {
                $Type : 'UI.DataField',
                Value : RfpNumber,
                Label : 'RFP Number',
            },
            {
                $Type : 'UI.DataField',
                Value : NfaNumber,
                Label : 'NFA Number',
            },
            {
                $Type : 'UI.DataField',
                Value : BaseLineSpend,
                Label : 'BaseLineSpend',
            },
            {
                $Type : 'UI.DataField',
                Value : BaseLanguage,
                Label : 'BaseLanguage',
            },
            {
                $Type : 'UI.DataField',
                Value : Departments,
                Label : 'Departments',
            },
            {
                $Type : 'UI.DataField',
                Value : RfpPublishDate,
                Label : 'RfpPublishDate',
            },
            {
                $Type : 'UI.DataField',
                Value : Regions,
                Label : 'Regions',
            },
        ],
    },
    UI.DataPoint #Owner : {
        $Type : 'UI.DataPointType',
        Value : Owner,
        Title : 'Owner',
    },
    UI.DataPoint #NfaNumber : {
        $Type : 'UI.DataPointType',
        Value : NfaNumber,
        Title : 'NFA Number',
    },
    UI.FieldGroup #jhgj : {
        $Type : 'UI.FieldGroupType',
        Data : [
            {
                $Type : 'UI.DataField',
                Value : BaseLanguage,
                Label : 'BaseLanguage',
            },
            {
                $Type : 'UI.DataField',
                Value : BaseLineSpend,
                Label : 'BaseLineSpend',
            },
            {
                $Type : 'UI.DataField',
                Value : Origin,
                Label : 'Origin',
            },
            {
                $Type : 'UI.DataField',
                Value : Owner,
                Label : 'Owner',
            },
            {
                $Type : 'UI.DataField',
                Value : ProjectCurrencyORBaseCurrency,
                Label : 'ProjectCurrencyORBaseCurrency',
            },
            {
                $Type : 'UI.DataField',
                Value : ProjectDescription,
                Label : 'ProjectDescription',
            },
            {
                $Type : 'UI.DataField',
                Value : RfpPublishDate,
                Label : 'RfpPublishDate',
            },
            {
                $Type : 'UI.DataField',
                Value : TotalSpend,
                Label : 'TotalSpend',
            },
            {
                $Type : 'UI.DataField',
                Value : Version,
                Label : 'Version',
            },
            {
                $Type : 'UI.DataField',
                Value : LastModified,
                Label : 'LastModified',
            },
        ],
    },
    UI.FieldGroup #GeneralInformation : {
        $Type : 'UI.FieldGroupType',
        Data : [
            {
                $Type : 'UI.DataField',
                Value : BaseLanguage,
                Label : 'BaseLanguage',
            },
            {
                $Type : 'UI.DataField',
                Value : BaseLineSpend,
                Label : 'BaseLineSpend',
            },
            {
                $Type : 'UI.DataField',
                Value : ProjectCurrencyORBaseCurrency,
                Label : 'ProjectCurrencyORBaseCurrency',
            },
        ],
    },
    UI.FieldGroup #General : {
        $Type : 'UI.FieldGroupType',
        Data : [
            {
                $Type : 'UI.DataField',
                Value : BaseLanguage,
                Label : 'BaseLanguage',
            },
            {
                $Type : 'UI.DataField',
                Value : RfpPublishDate,
                Label : 'RfpPublishDate',
            },
        ],
    },
    UI.DataPoint #BaseLanguage : {
        $Type : 'UI.DataPointType',
        Value : BaseLanguage,
        Title : 'BaseLanguage',
    },
    UI.FieldGroup #Gen : {
        $Type : 'UI.FieldGroupType',
        Data : [
            {
                $Type : 'UI.DataField',
                Value : ApprovingPlant,
                Label : 'ApprovingPlant',
            },
            {
                $Type : 'UI.DataField',
                Value : AuctionDone,
                Label : 'AuctionDone',
            },
            {
                $Type : 'UI.DataField',
                Value : BaseLanguage,
                Label : 'BaseLanguage',
            },
            {
                $Type : 'UI.DataField',
                Value : BaseLineSpend,
                Label : 'BaseLineSpend',
            },
            {
                $Type : 'UI.DataField',
                Value : Comments,
                Label : 'Comments',
            },
            {
                $Type : 'UI.DataField',
                Value : Commodity,
                Label : 'Commodity',
            },
        ],
    },
);
