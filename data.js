const REPORTING_DATA = {
  "rules": {
    "lastUpdated": "2025-12-31",
    "jurisdictions": {
      "CFTC": {
        "name": "United States - CFTC",
        "regulator": "Commodity Futures Trading Commission",
        "framework": "Dodd-Frank Act",
        "format": "FpML / ISO 20022 (Part 45)",
        "reportingTypes": {
          "part43": {
            "name": "Part 43 - Real-Time Public Reporting",
            "purpose": "Public dissemination of swap pricing data",
            "deadline": "As soon as technologically practicable",
            "notes": "Market transparency for price discovery"
          },
          "part45": {
            "name": "Part 45 - Regulatory Reporting",
            "purpose": "Swap Data Repository (SDR) reporting for regulatory oversight",
            "deadline": "Per SDR requirements",
            "notes": "Systemic risk monitoring"
          }
        },
        "products": {
          "FX_SPOT": {
            "reportable": false,
            "notes": "T+2 settlement exempt (bona fide spot transactions)"
          },
          "FX_FORWARD": {
            "reportable": true,
            "exemptions": "Window Forwards exempt as of April 2025",
            "identifiers": [
              "UTI",
              "UPI",
              "LEI"
            ]
          },
          "NDF": {
            "reportable": true,
            "identifiers": [
              "UTI",
              "UPI",
              "LEI"
            ]
          },
          "WINDOW_FORWARD": {
            "reportable": false,
            "notes": "Exempt from swap definition (April 2025 clarification)"
          },
          "FX_SWAP": {
            "reportable": true,
            "notes": "Subject to Part 45 SDR reporting and business conduct rules",
            "identifiers": [
              "UTI",
              "UPI",
              "LEI"
            ]
          }
        },
        "references": [
          "https://www.cftc.gov/LawRegulation/DoddFrankAct/index.htm",
          "https://www.cftc.gov/LawRegulation/CommodityExchangeAct/index.htm"
        ]
      },
      "ESMA": {
        "name": "European Union - ESMA/MiFIR",
        "regulator": "European Securities and Markets Authority",
        "framework": "MiFID II / MiFIR RTS 22",
        "reportingDeadline": "T+1 (next business day)",
        "format": "ISO 20022 XML (EMIR Refit)",
        "dataFields": "~65 fields",
        "products": {
          "FX_SPOT": {
            "reportable": false,
            "notes": "Generally exempt unless traded on venue"
          },
          "FX_FORWARD": {
            "reportable": true,
            "notes": "ToTV or OTC per MiFIR Review (March 2024)",
            "identifiers": [
              "LEI",
              "ISIN/UPI"
            ]
          },
          "NDF": {
            "reportable": true,
            "notes": "Covered under Article 8a(2) - mandatory regardless of venue",
            "identifiers": [
              "LEI",
              "ISIN/UPI"
            ]
          },
          "WINDOW_FORWARD": {
            "reportable": true,
            "notes": "Treated as FX Forward",
            "identifiers": [
              "LEI",
              "ISIN/UPI"
            ]
          },
          "FX_SWAP": {
            "reportable": true,
            "notes": "Proposed new fields for exchange rates under consultation",
            "identifiers": [
              "LEI",
              "ISIN/UPI"
            ]
          }
        },
        "recentChanges": "MiFIR Review (March 28, 2024) expanded OTC derivative reporting. ESMA consultation (Oct 2024) proposes amendments effective Sept 29, 2025.",
        "references": [
          "https://www.esma.europa.eu/policy-rules/mifid-ii-and-mifir",
          "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32014R0600"
        ]
      },
      "HKMA": {
        "name": "Hong Kong - HKMA",
        "regulator": "Hong Kong Monetary Authority",
        "framework": "OTC Derivatives Reporting Regime",
        "reportingDeadline": "T+2 (two business days)",
        "format": "ISO 20022 XML (Sept 2025)",
        "products": {
          "FX_SPOT": {
            "reportable": false,
            "notes": "Physically-settled within T+2 exempt"
          },
          "FX_FORWARD": {
            "reportable": true,
            "notes": "Mandatory since Phase 2 (July 1, 2017)",
            "identifiers": [
              "UTI",
              "UPI",
              "LEI"
            ]
          },
          "NDF": {
            "reportable": true,
            "notes": "Mandatory since Phase 1 (July 10, 2015)",
            "identifiers": [
              "UTI",
              "UPI",
              "LEI"
            ]
          },
          "WINDOW_FORWARD": {
            "reportable": true,
            "notes": "Treated as FX Forward",
            "identifiers": [
              "UTI",
              "UPI",
              "LEI"
            ]
          },
          "FX_SWAP": {
            "reportable": true,
            "exemptions": "Physically-settled FX swaps exempt from margin requirements (still reportable)",
            "identifiers": [
              "UTI",
              "UPI",
              "LEI"
            ]
          }
        },
        "recentChanges": "HKMA Rewrite effective September 29, 2025 - ISO 20022 XML, UTI/UPI mandatory, expanded CDEs",
        "references": [
          "https://www.hkma.gov.hk/eng/regulatory-resources/regulatory-guides/otc-derivatives-regulatory-regime/",
          "https://www.hktr.com/"
        ]
      },
      "ASIC": {
        "name": "Australia - ASIC",
        "regulator": "Australian Securities and Investments Commission",
        "framework": "Derivative Transaction Rules (Reporting) 2024",
        "reportingDeadline": "T+2 (two business days)",
        "format": "ISO 20022 XML (Oct 2024)",
        "threshold": "AUD $5 billion gross notional position",
        "products": {
          "FX_SPOT": {
            "reportable": false,
            "notes": "Spot FX (T+3 or less) generally exempt"
          },
          "FX_FORWARD": {
            "reportable": true,
            "notes": "Lifecycle reporting required (Oct 2024)",
            "identifiers": [
              "UTI",
              "UPI",
              "LEI"
            ]
          },
          "NDF": {
            "reportable": true,
            "notes": "Lifecycle reporting required",
            "identifiers": [
              "UTI",
              "UPI",
              "LEI"
            ]
          },
          "WINDOW_FORWARD": {
            "reportable": true,
            "notes": "Treated as FX Forward",
            "identifiers": [
              "UTI",
              "UPI",
              "LEI"
            ]
          },
          "FX_SWAP": {
            "reportable": true,
            "notes": "ISO 20022 XML format mandatory (Oct 2024)",
            "identifiers": [
              "UTI",
              "UPI",
              "LEI"
            ]
          }
        },
        "recentChanges": "Oct 21, 2024 - New rules with lifecycle reporting, T+2 deadline, removal of delegated reporting safe harbour. Oct 20, 2025 - Nexus derivative test becomes default.",
        "references": [
          "https://asic.gov.au/regulatory-resources/markets/otc-derivatives/derivative-transaction-reporting/",
          "https://download.asic.gov.au/media/5735309/rg251-published-30-september-2024.pdf"
        ]
      },
      "BOI": {
        "name": "Israel - Bank of Israel",
        "regulator": "Bank of Israel",
        "framework": "Order (Information Regarding Transactions in Foreign Currency Derivatives) 5776-2016",
        "format": "Proprietary / Excel / XML",
        "reportingDeadline": {
          "daily": "T+1 (next trading day)",
          "monthly": "End of month + 1 trading day"
        },
        "threshold": "USD $15 million average daily volume (preceding 12 months)",
        "products": {
          "FX_SPOT": {
            "reportable": true,
            "notes": "UNIQUE: Israel reports FX spots involving ILS",
            "identifiers": [
              "LEI"
            ]
          },
          "FX_FORWARD": {
            "reportable": true,
            "notes": "Must involve ILS as one currency",
            "identifiers": [
              "LEI"
            ]
          },
          "NDF": {
            "reportable": true,
            "notes": "Must involve ILS as one currency",
            "identifiers": [
              "LEI"
            ]
          },
          "WINDOW_FORWARD": {
            "reportable": true,
            "notes": "Treated as FX Forward if ILS-denominated",
            "identifiers": [
              "LEI"
            ]
          },
          "FX_SWAP": {
            "reportable": true,
            "notes": "Must involve ILS as one currency",
            "identifiers": [
              "LEI"
            ]
          }
        },
        "reportingEntities": "Non-Israeli residents, financial intermediaries (banks, portfolio managers, TASE members)",
        "references": [
          "https://www.boi.org.il/en/markets/foreign-exchange-and-capital-markets/derivatives-reporting/",
          "https://www.boi.org.il/en/legislation/orders-and-directives/"
        ]
      },
      "MAS": {
        "name": "Singapore - MAS",
        "regulator": "Monetary Authority of Singapore",
        "framework": "Securities and Futures Act Part 6A / SF(RDC)R 2013",
        "reportingDeadline": "T+2 (two business days)",
        "format": "ISO 20022 XML (Oct 2024)",
        "products": {
          "FX_SPOT": {
            "reportable": false,
            "notes": "Settled within T+2 by actual delivery exempt"
          },
          "FX_FORWARD": {
            "reportable": true,
            "notes": "ISO 20022 XML format (Oct 2024)",
            "identifiers": [
              "UTI",
              "UPI",
              "LEI"
            ]
          },
          "NDF": {
            "reportable": true,
            "notes": "Specified derivatives contract",
            "identifiers": [
              "UTI",
              "UPI",
              "LEI"
            ]
          },
          "WINDOW_FORWARD": {
            "reportable": true,
            "notes": "Treated as FX Forward",
            "identifiers": [
              "UTI",
              "UPI",
              "LEI"
            ]
          },
          "FX_SWAP": {
            "reportable": true,
            "notes": "Report as TWO distinct contracts linked by 'FX Swap Link ID'",
            "identifiers": [
              "UTI",
              "UPI",
              "LEI",
              "FX Swap Link ID"
            ]
          }
        },
        "recentChanges": "Oct 21, 2024 - UTI/UPI mandatory, ISO 20022 XML, re-reporting of contracts maturing after April 21, 2025",
        "references": [
          "https://www.mas.gov.sg/regulation/securities-futures-and-fund-management/otc-derivatives",
          "https://sso.agc.gov.sg/SL/SFA2001-S76-2013"
        ]
      },
      "OSC": {
        "name": "Canada - OSC/CSA",
        "regulator": "Ontario Securities Commission / Canadian Securities Administrators",
        "framework": "OSC Rule 91-507 Trade Repositories and Derivatives Data Reporting",
        "reportingDeadline": "Single-sided reporting",
        "format": "FpML / ISO 20022",
        "products": {
          "FX_SPOT": {
            "reportable": false,
            "notes": "Intent to take delivery within T+2 exempt"
          },
          "FX_FORWARD": {
            "reportable": true,
            "notes": "Mandatory since Oct 31, 2014",
            "identifiers": [
              "LEI"
            ]
          },
          "NDF": {
            "reportable": true,
            "identifiers": [
              "LEI"
            ]
          },
          "WINDOW_FORWARD": {
            "reportable": true,
            "notes": "Treated as FX Forward",
            "identifiers": [
              "LEI"
            ]
          },
          "FX_SWAP": {
            "reportable": true,
            "identifiers": [
              "LEI"
            ]
          }
        },
        "recentChanges": "Canada Rewrite effective July 25, 2025 - UTI/UPI mandatory, collateral reporting, expanded obligations to all participants",
        "references": [
          "https://www.osc.ca/en/securities-law/instruments-rules-policies/9/91-507",
          "https://www.securities-administrators.ca/derivatives/"
        ]
      },
      "JFSA": {
        "name": "Japan - JFSA",
        "regulator": "Japan Financial Services Agency",
        "framework": "Financial Instruments and Exchange Act",
        "reportingDeadline": "T+1 (next working day) - Daily",
        "format": "ISO 20022 XML (April 2024)",
        "dataFields": "139 fields",
        "reportingSides": "Dual-sided",
        "products": {
          "FX_SPOT": {
            "reportable": false,
            "notes": "Physically-settled FX spot exempt",
            "exemptions": "Certain physically-settled FX transactions"
          },
          "FX_FORWARD": {
            "reportable": true,
            "notes": "ISO 20022 XML (April 2024)",
            "identifiers": [
              "UPI",
              "LEI"
            ]
          },
          "NDF": {
            "reportable": true,
            "notes": "All OTC FX derivatives covered",
            "identifiers": [
              "UPI",
              "LEI"
            ]
          },
          "WINDOW_FORWARD": {
            "reportable": true,
            "notes": "Treated as FX Forward",
            "identifiers": [
              "UPI",
              "LEI"
            ]
          },
          "FX_SWAP": {
            "reportable": true,
            "exemptions": "Physically-settled FX swaps may be exempt",
            "identifiers": [
              "UPI",
              "LEI"
            ]
          }
        },
        "recentChanges": "April 1, 2024 - Major rewrite: T+1 daily (from weekly), 139 fields, ISO 20022 XML, trade repository mandatory (DDRL). UPI reporting by April 7, 2025.",
        "references": [
          "https://www.fsa.go.jp/en/",
          "https://www.dtcc.com/clearing-services/global-trade-repository-services/dtcc-derivatives-repository-japan"
        ]
      },
      "FINMA": {
        "name": "Switzerland - FINMA",
        "regulator": "Swiss Financial Market Supervisory Authority",
        "framework": "Financial Market Infrastructure Act (FMIA/FinfraG)",
        "reportingDeadline": "T+1 (next working day)",
        "reportingSides": "One-sided (reporting cascade)",
        "products": {
          "FX_SPOT": {
            "reportable": false,
            "notes": "Generally exempt"
          },
          "FX_FORWARD": {
            "reportable": true,
            "exemptions": "Physically-settled FX forwards exempt from margin (still reportable)",
            "identifiers": [
              "LEI"
            ]
          },
          "NDF": {
            "reportable": true,
            "identifiers": [
              "LEI"
            ]
          },
          "WINDOW_FORWARD": {
            "reportable": true,
            "notes": "Treated as FX Forward",
            "identifiers": [
              "LEI"
            ]
          },
          "FX_SWAP": {
            "reportable": true,
            "exemptions": "Physically-settled FX swaps exempt from margin (still reportable)",
            "notes": "Daily valuation reporting required (except small counterparties)",
            "identifiers": [
              "LEI"
            ]
          }
        },
        "reportingCascade": "1) CCP if cleared, 2) FC if FC vs NFC, 3) Non-small if vs small, 4) Seller if same category",
        "exemptions": "NFC- vs NFC- transactions exempt",
        "references": [
          "https://www.finma.ch/en/supervision/subject-areas/derivatives/",
          "https://www.admin.ch/opc/en/classified-compilation/20141779/index.html"
        ]
      }
    },
    "productDefinitions": {
      "FX_SPOT": "Foreign exchange transaction with settlement within T+2 (or customary spot window)",
      "FX_FORWARD": "Agreement to exchange currencies at a future date at a predetermined rate",
      "NDF": "Non-Deliverable Forward - cash-settled FX forward (no physical delivery)",
      "WINDOW_FORWARD": "FX forward with flexible settlement date within a specified window",
      "FX_SWAP": "Simultaneous purchase and sale of currencies with different value dates"
    }
  },
  "attributes": {
    "lastUpdated": "2025-12-31",
    "version": "2.0 - With Reportable Attributes",
    "commonDataElements": {
      "description": "CPMI-IOSCO harmonized Critical Data Elements (CDEs) - Global standard",
      "categories": {
        "counterpartyData": [
          {
            "field": "Reporting Counterparty ID",
            "format": "LEI (20 alphanumeric)",
            "standard": "ISO 17442",
            "example": "549300VBWWV6BYQOWM67",
            "required": true
          },
          {
            "field": "Other Counterparty ID",
            "format": "LEI (20 alphanumeric)",
            "standard": "ISO 17442",
            "example": "213800WAVVOPS85N2205",
            "required": true
          },
          {
            "field": "Counterparty Side",
            "format": "Enum: BUYER | SELLER",
            "example": "BUYER",
            "required": true
          }
        ],
        "transactionIdentification": [
          {
            "field": "Unique Transaction Identifier (UTI)",
            "format": "Alphanumeric (max 52 chars)",
            "standard": "CPMI-IOSCO UTI Guidance",
            "example": "O1234567890ABCDEFGHIJ1234567890ABCDEFGHIJ12345678",
            "required": true,
            "notes": "Replaces USI in CFTC, mandatory globally"
          },
          {
            "field": "Unique Product Identifier (UPI)",
            "format": "12 alphanumeric",
            "standard": "CPMI-IOSCO UPI Guidance / ANNA DSB",
            "example": "4A9876543210",
            "required": true,
            "notes": "Identifies product type"
          },
          {
            "field": "Prior UTI",
            "format": "Alphanumeric (max 52 chars)",
            "example": "O9876543210ZYXWVUTSRQ9876543210ZYXWVUTSRQ98765432",
            "required": false,
            "notes": "For lifecycle events (amendments, novations)"
          }
        ],
        "transactionDetails": [
          {
            "field": "Execution Timestamp",
            "format": "ISO 8601 (UTC)",
            "standard": "ISO 8601",
            "example": "2025-12-31T14:53:28Z",
            "required": true
          },
          {
            "field": "Effective Date",
            "format": "ISO 8601 Date",
            "standard": "ISO 8601",
            "example": "2026-01-02",
            "required": true
          },
          {
            "field": "Maturity Date",
            "format": "ISO 8601 Date",
            "standard": "ISO 8601",
            "example": "2027-01-02",
            "required": true
          },
          {
            "field": "Notional Amount",
            "format": "Decimal (2 decimals)",
            "example": "1000000.00",
            "required": true
          },
          {
            "field": "Notional Currency",
            "format": "ISO 4217 (3-letter code)",
            "standard": "ISO 4217",
            "example": "USD",
            "required": true
          },
          {
            "field": "Price / Rate",
            "format": "Decimal (up to 11 decimals for FX)",
            "example": "1.08500000000",
            "required": true,
            "notes": "Exchange rate for FX products"
          }
        ],
        "productClassification": [
          {
            "field": "Asset Class",
            "format": "Enum per CPMI-IOSCO",
            "example": "Foreign Exchange",
            "required": true,
            "allowedValues": [
              "Interest Rate",
              "Foreign Exchange",
              "Credit",
              "Equity",
              "Commodity"
            ]
          },
          {
            "field": "Product Type",
            "format": "Taxonomy per jurisdiction",
            "example": "Forward",
            "required": true,
            "notes": "FX Forward, FX Swap, NDF, etc."
          },
          {
            "field": "Underlying Currency Pair",
            "format": "ISO 4217 / ISO 4217",
            "standard": "ISO 4217",
            "example": "USD/EUR",
            "required": true,
            "notes": "For FX derivatives"
          }
        ],
        "valuationData": [
          {
            "field": "Valuation Amount",
            "format": "Decimal",
            "example": "15000.50",
            "required": "Varies by jurisdiction",
            "notes": "Mark-to-market value"
          },
          {
            "field": "Valuation Currency",
            "format": "ISO 4217",
            "standard": "ISO 4217",
            "example": "USD",
            "required": "Varies by jurisdiction"
          },
          {
            "field": "Valuation Timestamp",
            "format": "ISO 8601 (UTC)",
            "standard": "ISO 8601",
            "example": "2025-12-31T23:59:59Z",
            "required": "Varies by jurisdiction"
          }
        ],
        "collateralData": [
          {
            "field": "Collateralization",
            "format": "Enum: UNCOLLATERALIZED | PARTIALLY_COLLATERALIZED | ONE_WAY_COLLATERALIZED | FULLY_COLLATERALIZED",
            "example": "FULLY_COLLATERALIZED",
            "required": "Varies by jurisdiction"
          },
          {
            "field": "Initial Margin Posted",
            "format": "Decimal",
            "example": "50000.00",
            "required": false,
            "notes": "Required for uncleared swaps (CFTC, ESMA)"
          },
          {
            "field": "Variation Margin Posted",
            "format": "Decimal",
            "example": "2500.00",
            "required": false
          }
        ]
      }
    },
    "jurisdictionSpecificFields": {
      "CFTC": {
        "totalFields": 177,
        "framework": "Part 45 Appendix 1 + Part 43",
        "uniqueFields": [
          {
            "field": "Swap Category",
            "format": "Enum",
            "example": "Foreign Exchange:Forward:Cash",
            "required": true,
            "notes": "Hierarchical classification"
          },
          {
            "field": "Cleared",
            "format": "Boolean",
            "example": "false",
            "required": true
          },
          {
            "field": "Clearing Exception or Exemption",
            "format": "Enum",
            "example": "END_USER_EXCEPTION",
            "required": "If not cleared"
          },
          {
            "field": "Block Trade Election",
            "format": "Boolean",
            "example": "false",
            "required": true,
            "notes": "Part 43 specific"
          },
          {
            "field": "Execution Venue",
            "format": "Enum: SEF | DCM | OFF_FACILITY",
            "example": "OFF_FACILITY",
            "required": true
          },
          {
            "field": "Day Count Convention",
            "format": "Enum per ISDA",
            "example": "ACT/360",
            "required": true
          }
        ],
        "sampleReport": {
          "UTI": "O1234567890ABCDEFGHIJ1234567890ABCDEFGHIJ12345678",
          "UPI": "4A9876543210",
          "reportingCounterparty": "549300VBWWV6BYQOWM67",
          "otherCounterparty": "213800WAVVOPS85N2205",
          "executionTimestamp": "2025-12-31T14:53:28Z",
          "effectiveDate": "2026-01-02",
          "maturityDate": "2027-01-02",
          "assetClass": "Foreign Exchange",
          "productType": "Forward",
          "underlyingCurrencyPair": "USD/EUR",
          "notionalAmount": "1000000.00",
          "notionalCurrency": "USD",
          "price": "1.08500000000",
          "cleared": false,
          "executionVenue": "OFF_FACILITY"
        }
      },
      "ESMA": {
        "totalFields": 65,
        "framework": "MiFIR RTS 22 Annex I Table 2",
        "uniqueFields": [
          {
            "field": "Trading Venue Transaction Identification Code (TVTIC)",
            "format": "Alphanumeric (max 52 chars)",
            "example": "XLON20251231123456789",
            "required": "If traded on venue",
            "notes": "Venue-assigned ID"
          },
          {
            "field": "Executing Entity ID",
            "format": "LEI",
            "standard": "ISO 17442",
            "example": "549300VBWWV6BYQOWM67",
            "required": true
          },
          {
            "field": "Investment Decision Within Firm",
            "format": "LEI or National ID",
            "example": "NIDN-GB-123456789",
            "required": true,
            "notes": "Person/algo making decision"
          },
          {
            "field": "Execution Within Firm",
            "format": "LEI or National ID",
            "example": "NIDN-GB-987654321",
            "required": true
          },
          {
            "field": "Waiver Indicator",
            "format": "Enum: RFPT | NLIQ | OILQ | PRIC | SIZE",
            "example": "NLIQ",
            "required": "If applicable"
          },
          {
            "field": "Short Selling Indicator",
            "format": "Enum: SESH | SSEX | SELL",
            "example": "SELL",
            "required": true
          },
          {
            "field": "Commodity Derivative Indicator",
            "format": "Enum: C1 | C2 | C3 | C4 | N",
            "example": "N",
            "required": true
          }
        ],
        "sampleReport": {
          "reportStatus": "NEWT",
          "transactionReferenceNumber": "TR20251231-001",
          "TVTIC": "XLON20251231123456789",
          "executingEntity": "549300VBWWV6BYQOWM67",
          "buyerID": "213800WAVVOPS85N2205",
          "sellerID": "549300VBWWV6BYQOWM67",
          "tradingDateTime": "2025-12-31T14:53:28Z",
          "tradingCapacity": "DEAL",
          "quantity": "1000000.00",
          "quantityCurrency": "USD",
          "price": "1.08500000000",
          "venue": "XLON",
          "instrumentIdentificationCode": "4A9876543210"
        }
      },
      "HKMA": {
        "totalFields": "Expanded CDEs (Sept 2025 Rewrite)",
        "framework": "HKTR Reporting - ISO 20022 XML",
        "uniqueFields": [
          {
            "field": "Reporting Entity Type",
            "format": "Enum: AI | AMB | LC | RCH",
            "example": "AI",
            "required": true,
            "notes": "Authorized Institution, Approved Money Broker, Licensed Corporation, Recognized Clearing House"
          },
          {
            "field": "Counterparty Classification",
            "format": "Enum: FC | NFC",
            "example": "FC",
            "required": true,
            "notes": "Financial Counterparty or Non-Financial Counterparty"
          },
          {
            "field": "Direction",
            "format": "Enum: BUY | SELL",
            "example": "BUY",
            "required": true
          }
        ],
        "sampleReport": {
          "UTI": "O1234567890ABCDEFGHIJ1234567890ABCDEFGHIJ12345678",
          "UPI": "4A9876543210",
          "reportingEntity": "549300VBWWV6BYQOWM67",
          "reportingEntityType": "AI",
          "otherCounterparty": "213800WAVVOPS85N2205",
          "counterpartyClassification": "FC",
          "executionTimestamp": "2025-12-31T14:53:28Z",
          "effectiveDate": "2026-01-02",
          "maturityDate": "2027-01-02",
          "notionalAmount": "1000000.00",
          "notionalCurrency": "USD",
          "underlyingCurrencyPair": "USD/HKD"
        }
      },
      "ASIC": {
        "totalFields": "ISO 20022 XML Schema",
        "framework": "Derivative Transaction Rules (Reporting) 2024",
        "uniqueFields": [
          {
            "field": "Counterparty Nature",
            "format": "Enum: F | N",
            "example": "F",
            "required": true,
            "notes": "Financial or Non-Financial"
          },
          {
            "field": "Reporting Obligation",
            "format": "Enum: R | C",
            "example": "R",
            "required": true,
            "notes": "Reporting entity or Counterparty"
          },
          {
            "field": "Nexus Derivative",
            "format": "Boolean",
            "example": "true",
            "required": true,
            "notes": "Significant connection to Australian market"
          }
        ],
        "sampleReport": {
          "UTI": "O1234567890ABCDEFGHIJ1234567890ABCDEFGHIJ12345678",
          "UPI": "4A9876543210",
          "reportingCounterparty": "549300VBWWV6BYQOWM67",
          "counterpartyNature": "F",
          "otherCounterparty": "213800WAVVOPS85N2205",
          "executionTimestamp": "2025-12-31T14:53:28Z",
          "effectiveDate": "2026-01-02",
          "maturityDate": "2027-01-02",
          "notionalAmount": "1000000.00",
          "notionalCurrency": "AUD",
          "nexusDerivative": true
        }
      },
      "BOI": {
        "totalFields": "Daily + Monthly Reports",
        "framework": "Bank of Israel Order 5776-2016",
        "uniqueFields": [
          {
            "field": "Transaction Type",
            "format": "Enum: FX_SPOT | FX_FORWARD | FX_SWAP | FX_OPTION",
            "example": "FX_FORWARD",
            "required": true
          },
          {
            "field": "ILS Involvement",
            "format": "Boolean",
            "example": "true",
            "required": true,
            "notes": "Must involve ILS as one currency"
          },
          {
            "field": "Reporting Period",
            "format": "Enum: DAILY | MONTHLY",
            "example": "DAILY",
            "required": true
          },
          {
            "field": "Average Daily Volume (12M)",
            "format": "Decimal (USD)",
            "example": "20000000.00",
            "required": true,
            "notes": "Triggers reporting threshold"
          }
        ],
        "sampleReport": {
          "reportingEntity": "549300VBWWV6BYQOWM67",
          "otherCounterparty": "213800WAVVOPS85N2205",
          "transactionType": "FX_FORWARD",
          "executionDate": "2025-12-31",
          "settlementDate": "2026-01-02",
          "currencyPair": "USD/ILS",
          "notionalAmount": "1000000.00",
          "exchangeRate": "3.65000000000",
          "reportingPeriod": "DAILY"
        }
      },
      "MAS": {
        "totalFields": "ISO 20022 XML + FX Swap Link ID",
        "framework": "SF(RDC)R 2013 (Oct 2024 Update)",
        "uniqueFields": [
          {
            "field": "FX Swap Link ID",
            "format": "Alphanumeric (max 52 chars)",
            "example": "FXSWAP-2025-12-31-001",
            "required": "For FX Swaps only",
            "notes": "Links two legs of FX swap"
          },
          {
            "field": "Package Identifier",
            "format": "Alphanumeric (max 52 chars)",
            "example": "PKG-2025-12-31-001",
            "required": "For package trades",
            "notes": "Links related transactions"
          },
          {
            "field": "Reporting Entity Category",
            "format": "Enum: FIBO_TYPE1 | BANK | INSURANCE | OTHER",
            "example": "BANK",
            "required": true
          }
        ],
        "sampleReport": {
          "UTI": "O1234567890ABCDEFGHIJ1234567890ABCDEFGHIJ12345678",
          "UPI": "4A9876543210",
          "reportingEntity": "549300VBWWV6BYQOWM67",
          "reportingEntityCategory": "BANK",
          "otherCounterparty": "213800WAVVOPS85N2205",
          "executionTimestamp": "2025-12-31T14:53:28Z",
          "effectiveDate": "2026-01-02",
          "maturityDate": "2027-01-02",
          "notionalAmount": "1000000.00",
          "notionalCurrency": "SGD",
          "fxSwapLinkID": "FXSWAP-2025-12-31-001"
        }
      },
      "OSC": {
        "totalFields": "Expanding with July 2025 Rewrite",
        "framework": "OSC Rule 91-507 (Canada Rewrite)",
        "uniqueFields": [
          {
            "field": "Reporting Hierarchy",
            "format": "Enum: DERIVATIVES_DEALER | FINANCIAL_INSTITUTION | COUNTERPARTY",
            "example": "DERIVATIVES_DEALER",
            "required": true,
            "notes": "Determines reporting responsibility"
          },
          {
            "field": "Collateral Portfolio Code",
            "format": "Alphanumeric",
            "example": "COLL-PORT-001",
            "required": "Post-July 2025",
            "notes": "New collateral reporting requirement"
          }
        ],
        "sampleReport": {
          "UTI": "O1234567890ABCDEFGHIJ1234567890ABCDEFGHIJ12345678",
          "UPI": "4A9876543210",
          "reportingCounterparty": "549300VBWWV6BYQOWM67",
          "reportingHierarchy": "DERIVATIVES_DEALER",
          "otherCounterparty": "213800WAVVOPS85N2205",
          "executionTimestamp": "2025-12-31T14:53:28Z",
          "effectiveDate": "2026-01-02",
          "maturityDate": "2027-01-02",
          "notionalAmount": "1000000.00",
          "notionalCurrency": "CAD"
        }
      },
      "JFSA": {
        "totalFields": 139,
        "framework": "JFSA Rewrite (April 2024) - ISO 20022 XML",
        "uniqueFields": [
          {
            "field": "Reporting Side",
            "format": "Enum: BOTH_SIDES",
            "example": "BOTH_SIDES",
            "required": true,
            "notes": "Dual-sided reporting mandatory"
          },
          {
            "field": "Trade Repository",
            "format": "Enum: DDRL | OTHER",
            "example": "DDRL",
            "required": true,
            "notes": "DTCC Derivatives Repository Japan"
          },
          {
            "field": "Entity Type",
            "format": "Enum: TYPE1_FIBO | BANK | INSURANCE | OTHER",
            "example": "TYPE1_FIBO",
            "required": true
          }
        ],
        "sampleReport": {
          "UTI": "O1234567890ABCDEFGHIJ1234567890ABCDEFGHIJ12345678",
          "UPI": "4A9876543210",
          "reportingEntity": "549300VBWWV6BYQOWM67",
          "entityType": "TYPE1_FIBO",
          "otherCounterparty": "213800WAVVOPS85N2205",
          "reportingSide": "BOTH_SIDES",
          "executionTimestamp": "2025-12-31T14:53:28Z",
          "effectiveDate": "2026-01-02",
          "maturityDate": "2027-01-02",
          "notionalAmount": "1000000.00",
          "notionalCurrency": "JPY",
          "tradeRepository": "DDRL"
        }
      },
      "FINMA": {
        "totalFields": "FMIA Reporting Schema",
        "framework": "Financial Market Infrastructure Act",
        "uniqueFields": [
          {
            "field": "Reporting Cascade Position",
            "format": "Enum: CCP | FC | NON_SMALL | SELLER",
            "example": "FC",
            "required": true,
            "notes": "Determines one-sided reporting responsibility"
          },
          {
            "field": "Counterparty Category",
            "format": "Enum: FC+ | FC- | NFC+ | NFC-",
            "example": "FC+",
            "required": true,
            "notes": "Financial/Non-Financial, Small/Non-Small"
          },
          {
            "field": "Valuation Frequency",
            "format": "Enum: DAILY | EXEMPT",
            "example": "DAILY",
            "required": true,
            "notes": "Daily for non-small counterparties"
          }
        ],
        "sampleReport": {
          "reportingEntity": "549300VBWWV6BYQOWM67",
          "reportingCascadePosition": "FC",
          "counterpartyCategory": "FC+",
          "otherCounterparty": "213800WAVVOPS85N2205",
          "executionTimestamp": "2025-12-31T14:53:28Z",
          "effectiveDate": "2026-01-02",
          "maturityDate": "2027-01-02",
          "notionalAmount": "1000000.00",
          "notionalCurrency": "CHF",
          "valuationFrequency": "DAILY"
        }
      }
    },
    "formatStandards": {
      "LEI": {
        "standard": "ISO 17442",
        "format": "20 alphanumeric characters",
        "example": "549300VBWWV6BYQOWM67",
        "registry": "GLEIF (Global Legal Entity Identifier Foundation)"
      },
      "UTI": {
        "standard": "CPMI-IOSCO UTI Guidance",
        "format": "Max 52 alphanumeric characters",
        "structure": "Namespace (1 char) + Identifier (up to 51 chars)",
        "example": "O1234567890ABCDEFGHIJ1234567890ABCDEFGHIJ12345678"
      },
      "UPI": {
        "standard": "CPMI-IOSCO UPI Guidance / ANNA DSB",
        "format": "12 alphanumeric characters",
        "example": "4A9876543210",
        "registry": "ANNA DSB (Derivatives Service Bureau)"
      },
      "ISO8601": {
        "standard": "ISO 8601",
        "dateFormat": "YYYY-MM-DD",
        "dateTimeFormat": "YYYY-MM-DDTHH:MM:SSZ (UTC)",
        "exampleDate": "2025-12-31",
        "exampleDateTime": "2025-12-31T14:53:28Z"
      },
      "ISO4217": {
        "standard": "ISO 4217",
        "format": "3-letter currency code",
        "examples": [
          "USD",
          "EUR",
          "GBP",
          "JPY",
          "CHF",
          "CAD",
          "AUD",
          "HKD",
          "SGD",
          "ILS"
        ]
      }
    }
  },
  "exemptions": {
    "lastUpdated": "2025-12-31",
    "description": "Non-Reportable Trades and Reporting Exemptions by Jurisdiction",
    "tradeTypeDefinitions": {
      "INTRA_ENTITY": {
        "name": "Intra-Entity (Intra-Group) Trades",
        "description": "Derivatives executed between entities within the same corporate group/consolidation",
        "example": "Parent company executes FX forward with its wholly-owned subsidiary",
        "keyDistinction": "Both counterparties are part of same legal entity or consolidated group"
      },
      "INTER_ENTITY": {
        "name": "Inter-Entity Trades",
        "description": "Derivatives executed between separate, unrelated legal entities",
        "example": "Bank A executes FX swap with Bank B (unrelated institutions)",
        "keyDistinction": "Counterparties are independent entities - ALWAYS REPORTABLE"
      },
      "BACK_TO_BACK": {
        "name": "Back-to-Back Trades",
        "description": "Offsetting derivative positions where dealer executes mirror trades with different counterparties",
        "example": "Dealer buys USD/EUR forward from Client A, immediately sells identical USD/EUR forward to Client B",
        "keyDistinction": "Each leg is a separate legal contract - BOTH LEGS REPORTABLE"
      },
      "SPLIT_TRADE": {
        "name": "Split Trades",
        "description": "Single economic transaction divided into multiple legal contracts",
        "example": "$10M notional FX forward split into two $5M contracts for operational reasons",
        "keyDistinction": "Each contract is reportable separately with same economic terms"
      },
      "INTERNAL_BOOKING": {
        "name": "Internal Booking Transfers",
        "description": "Risk transfers between desks/books within same legal entity for internal risk management",
        "example": "Transfer of FX position from London desk to New York desk within same bank",
        "keyDistinction": "No external counterparty - generally NOT reportable"
      }
    },
    "exemptionsByJurisdiction": {
      "CFTC": {
        "jurisdiction": "United States - CFTC",
        "exemptions": [
          {
            "exemptionType": "Inter-Affiliate Swaps - Reporting Relief",
            "applicability": "Swaps between majority-owned affiliates",
            "conditions": [
              "Neither counterparty is registered as Swap Dealer (SD) or Major Swap Participant (MSP)",
              "Swap not executed on trading facility (SEF/DCM)",
              "All outward-facing swaps (with unaffiliated parties) must still be reported to SDR",
              "Affiliated counterparties must maintain records of intra-group swaps"
            ],
            "reportingRequirement": "NO-ACTION RELIEF from Part 45 reporting",
            "notes": "Part 43 real-time public reporting: Swaps between wholly-owned affiliates not considered 'at arm's length' and exempt from public dissemination",
            "reference": "CFTC No-Action Letters"
          },
          {
            "exemptionType": "Inter-Affiliate Swaps - Clearing Exemption",
            "applicability": "Swaps between majority-owned affiliates",
            "conditions": [
              "Counterparties are majority-owned affiliates",
              "Financial statements included in same consolidated statements",
              "Both counterparties elect not to clear",
              "Terms formally documented in swap trading relationship document"
            ],
            "reportingRequirement": "MUST STILL REPORT to SDR (indicating clearing exemption elected)",
            "notes": "Clearing exempt but NOT reporting exempt",
            "reference": "CFTC Final Rule - Inter-Affiliate Clearing Exemption"
          },
          {
            "exemptionType": "Back-to-Back Trades",
            "applicability": "Offsetting swaps with different counterparties",
            "reportingRequirement": "BOTH LEGS REPORTABLE",
            "notes": "Each leg is separate legal contract and must be reported independently"
          },
          {
            "exemptionType": "Internal Booking Transfers",
            "applicability": "Risk transfers within same legal entity",
            "reportingRequirement": "NOT REPORTABLE",
            "notes": "No external counterparty, purely internal risk management"
          }
        ]
      },
      "ESMA": {
        "jurisdiction": "European Union - ESMA/EMIR",
        "exemptions": [
          {
            "exemptionType": "Intra-Group Transactions - Reporting Exemption",
            "applicability": "Derivatives between entities in same consolidation",
            "conditions": [
              "Both counterparties included in same full consolidation",
              "Both counterparties subject to appropriate centralized risk evaluation, measurement, and control procedures",
              "Parent undertaking of group is NOT a financial counterparty (NFC parent required)",
              "Competent authorities notified and have not objected within 3 months"
            ],
            "reportingRequirement": "EXEMPT from EMIR reporting",
            "notes": "EMIR REFIT (Regulation 2019/834) - Exemption primarily for NFC groups. May not apply if parent in third country.",
            "reference": "EMIR Article 3, EMIR REFIT"
          },
          {
            "exemptionType": "Intra-Group Transactions - Clearing & Margin Exemption",
            "applicability": "Derivatives between entities in same group",
            "conditions": [
              "Similar to reporting exemption conditions",
              "EMIR III (Regulation 2024/2987) changed third-country rules from equivalence to blacklist criterion"
            ],
            "reportingRequirement": "MUST STILL REPORT if reporting exemption not granted",
            "notes": "Clearing/margin exempt but may still require reporting",
            "reference": "EMIR Article 4, EMIR III"
          },
          {
            "exemptionType": "Back-to-Back Trades",
            "applicability": "Offsetting derivatives with different counterparties",
            "reportingRequirement": "BOTH LEGS REPORTABLE (dual-sided)",
            "notes": "EMIR requires both counterparties to report each leg"
          },
          {
            "exemptionType": "Internal Risk Transfers",
            "applicability": "Transfers within same legal entity",
            "reportingRequirement": "NOT REPORTABLE",
            "notes": "No separate legal counterparty"
          }
        ]
      },
      "HKMA": {
        "jurisdiction": "Hong Kong - HKMA",
        "exemptions": [
          {
            "exemptionType": "Physically-Settled FX Forwards/Swaps",
            "applicability": "FX forwards and swaps with physical delivery",
            "reportingRequirement": "REPORTABLE (but exempt from margin requirements)",
            "notes": "Reporting still required despite margin exemption"
          },
          {
            "exemptionType": "Excluded Currency Contracts",
            "applicability": "Specific contracts defined as excluded",
            "reportingRequirement": "NOT REPORTABLE",
            "notes": "Narrow exemption for specific contract types"
          },
          {
            "exemptionType": "Back-to-Back Trades",
            "applicability": "Offsetting derivatives",
            "reportingRequirement": "BOTH LEGS REPORTABLE",
            "notes": "Two-sided reporting obligation"
          }
        ]
      },
      "ASIC": {
        "jurisdiction": "Australia - ASIC",
        "exemptions": [
          {
            "exemptionType": "Small-Scale Buy-Side Entities",
            "applicability": "Entities below AUD $5 billion gross notional threshold",
            "reportingRequirement": "SINGLE-SIDED REPORTING (counterparty reports)",
            "notes": "Entity below threshold not required to report if counterparty above threshold reports"
          },
          {
            "exemptionType": "FX Spot (T+3 or less)",
            "applicability": "FX contracts settled within 3 business days",
            "reportingRequirement": "NOT REPORTABLE",
            "notes": "Excluded by Corporations Regulations"
          },
          {
            "exemptionType": "NFC- vs NFC- Transactions",
            "applicability": "Two small non-financial counterparties",
            "reportingRequirement": "EXEMPT (from Oct 2025 nexus derivative rules)",
            "notes": "Both parties must be below threshold"
          },
          {
            "exemptionType": "Back-to-Back Trades",
            "applicability": "Offsetting derivatives",
            "reportingRequirement": "BOTH LEGS REPORTABLE",
            "notes": "Each leg is separate reportable transaction"
          }
        ]
      },
      "BOI": {
        "jurisdiction": "Israel - Bank of Israel",
        "exemptions": [
          {
            "exemptionType": "Below Threshold Entities",
            "applicability": "Entities below USD $15 million average daily volume (12-month period)",
            "reportingRequirement": "NOT REPORTABLE",
            "notes": "Threshold calculated on 250-day year basis"
          },
          {
            "exemptionType": "Non-ILS Transactions",
            "applicability": "FX derivatives NOT involving Israeli Shekel",
            "reportingRequirement": "NOT REPORTABLE",
            "notes": "UNIQUE: Israel only requires reporting if ILS is one of the currencies"
          },
          {
            "exemptionType": "Back-to-Back Trades",
            "applicability": "Offsetting FX derivatives",
            "reportingRequirement": "BOTH LEGS REPORTABLE (if ILS-denominated)",
            "notes": "Each leg reported separately in daily/monthly reports"
          }
        ]
      },
      "MAS": {
        "jurisdiction": "Singapore - MAS",
        "exemptions": [
          {
            "exemptionType": "FX Spot (T+2 Physical Delivery)",
            "applicability": "FX settled by actual delivery within 2 business days",
            "reportingRequirement": "NOT REPORTABLE",
            "notes": "Standard spot FX exemption"
          },
          {
            "exemptionType": "Exchange-Traded Derivatives",
            "applicability": "Derivatives traded on recognized exchanges",
            "reportingRequirement": "NOT REPORTABLE (exchange reports)",
            "notes": "Covered by exchange reporting"
          },
          {
            "exemptionType": "Retail Client Transactions",
            "applicability": "Derivatives with non-accredited/non-institutional investors",
            "reportingRequirement": "EXEMPT",
            "notes": "CMSL holder vs retail client transactions exempt"
          },
          {
            "exemptionType": "Back-to-Back Trades",
            "applicability": "Offsetting derivatives",
            "reportingRequirement": "BOTH LEGS REPORTABLE",
            "notes": "Two-sided reporting; use Package Identifier to link if part of strategy"
          }
        ]
      },
      "OSC": {
        "jurisdiction": "Canada - OSC/CSA",
        "exemptions": [
          {
            "exemptionType": "FX Spot (Intent to Deliver T+2)",
            "applicability": "FX with intent to take delivery within T+2",
            "reportingRequirement": "NOT REPORTABLE",
            "notes": "Standard spot exemption"
          },
          {
            "exemptionType": "Below Threshold Entities",
            "applicability": "Entities below reporting thresholds (varies by province)",
            "reportingRequirement": "SINGLE-SIDED (counterparty reports)",
            "notes": "Canada uses single-sided reporting hierarchy"
          },
          {
            "exemptionType": "Back-to-Back Trades",
            "applicability": "Offsetting derivatives",
            "reportingRequirement": "BOTH LEGS REPORTABLE (single-sided per leg)",
            "notes": "Reporting hierarchy determines which party reports each leg"
          }
        ]
      },
      "JFSA": {
        "jurisdiction": "Japan - JFSA",
        "exemptions": [
          {
            "exemptionType": "Physically-Settled FX Spot/Forward/Swap",
            "applicability": "Certain physically-settled FX transactions",
            "reportingRequirement": "MAY BE EXEMPT",
            "notes": "Specific exemptions for physical settlement, verify with JFSA guidance"
          },
          {
            "exemptionType": "Back-to-Back Trades",
            "applicability": "Offsetting derivatives",
            "reportingRequirement": "BOTH LEGS REPORTABLE (dual-sided)",
            "notes": "JFSA requires dual-sided reporting - both counterparties report each leg"
          },
          {
            "exemptionType": "Internal Transfers",
            "applicability": "Risk transfers within same legal entity",
            "reportingRequirement": "NOT REPORTABLE",
            "notes": "No external counterparty"
          }
        ]
      },
      "FINMA": {
        "jurisdiction": "Switzerland - FINMA/FMIA",
        "exemptions": [
          {
            "exemptionType": "NFC- vs NFC- Transactions",
            "applicability": "Two small non-financial counterparties",
            "reportingRequirement": "EXEMPT",
            "notes": "Both parties must be classified as NFC- (small)"
          },
          {
            "exemptionType": "Physically-Settled FX Forwards/Swaps",
            "applicability": "FX forwards and swaps with physical delivery",
            "reportingRequirement": "REPORTABLE (but exempt from margin)",
            "notes": "Reporting required, margin exemption only"
          },
          {
            "exemptionType": "Back-to-Back Trades",
            "applicability": "Offsetting derivatives",
            "reportingRequirement": "ONE LEG REPORTABLE (one-sided)",
            "notes": "Reporting cascade determines which party reports; other leg not reported by counterparty"
          },
          {
            "exemptionType": "Small Counterparty Valuation",
            "applicability": "Trades with NFC- or FC- counterparties",
            "reportingRequirement": "REPORTABLE (but daily valuation exempt)",
            "notes": "Reporting required, valuation frequency exemption only"
          }
        ]
      }
    },
    "commonExemptionPatterns": {
      "INTRA_ENTITY_SUMMARY": {
        "generalRule": "Inter-entity trades (between unrelated parties) are ALWAYS reportable. Intra-entity trades (within same group) MAY be exempt in some jurisdictions.",
        "jurisdictionsWithExemption": [
          "ESMA/EMIR (NFC parent groups)",
          "CFTC (no-action relief for non-SD/MSP affiliates)"
        ],
        "jurisdictionsWithoutExemption": [
          "HKMA",
          "ASIC",
          "MAS",
          "OSC",
          "JFSA",
          "FINMA",
          "Israel"
        ],
        "keyTakeaway": "Most jurisdictions still require reporting of intra-group trades. EMIR and CFTC offer limited exemptions under strict conditions."
      },
      "BACK_TO_BACK_SUMMARY": {
        "generalRule": "Back-to-back trades are REPORTABLE in ALL jurisdictions because each leg is a separate legal contract.",
        "reportingApproach": {
          "dualSided": [
            "ESMA/EMIR",
            "HKMA",
            "JFSA"
          ],
          "singleSided": [
            "CFTC",
            "ASIC",
            "MAS",
            "OSC",
            "FINMA"
          ],
          "hybrid": [
            "Israel (daily + monthly)"
          ]
        },
        "keyTakeaway": "Dealers must report BOTH legs of back-to-back trades. Use UTI/Package ID to link related transactions where supported."
      },
      "SPOT_FX_SUMMARY": {
        "generalRule": "FX Spot transactions (T+2 or less with physical delivery) are generally NOT reportable.",
        "exception": "Israel - Reports FX spots if ILS-denominated",
        "jurisdictionsExempt": [
          "CFTC",
          "ESMA",
          "HKMA",
          "ASIC",
          "MAS",
          "OSC",
          "JFSA",
          "FINMA"
        ],
        "keyTakeaway": "Standard spot FX exemption across most jurisdictions, except Israel's unique ILS requirement."
      },
      "THRESHOLD_EXEMPTIONS": {
        "jurisdictionsWithThresholds": {
          "ASIC": "AUD $5 billion gross notional",
          "Israel": "USD $15 million average daily (12 months)",
          "OSC": "Varies by province",
          "FINMA": "NFC-/FC- classification (small counterparties)"
        },
        "keyTakeaway": "Entities below thresholds may be exempt or qualify for single-sided reporting (counterparty reports)."
      }
    },
    "practicalGuidance": {
      "determiningReportability": [
        "1. Identify jurisdiction(s): Where are counterparties located? Which regulators have jurisdiction?",
        "2. Classify trade type: Inter-entity vs intra-entity? Back-to-back? Spot vs derivative?",
        "3. Check product type: FX Spot, Forward, NDF, Swap? Physically-settled?",
        "4. Verify thresholds: Does entity exceed gross notional/volume thresholds?",
        "5. Review exemptions: Does trade qualify for intra-group, clearing, or other exemption?",
        "6. Determine reporting side: Dual-sided (both report) or single-sided (hierarchy determines)?",
        "7. Notify if required: Some exemptions require advance notification to regulators (e.g., EMIR intra-group)"
      ],
      "commonMisconceptions": [
        "MYTH: Back-to-back trades are not reportable because they offset. REALITY: Each leg is a separate contract and MUST be reported.",
        "MYTH: Intra-group trades are never reportable. REALITY: Only exempt in EMIR (NFC groups) and CFTC (limited no-action relief). Most jurisdictions require reporting.",
        "MYTH: If one leg of back-to-back is reported, the other is covered. REALITY: Both legs must be reported independently (or by designated counterparty in single-sided regimes).",
        "MYTH: Clearing exemption = reporting exemption. REALITY: Clearing and reporting are separate obligations. Clearing-exempt trades often still require reporting."
      ]
    }
  },
  "shortDated": {
    "lastUpdated": "2025-12-31",
    "description": "Short-Dated FX Products - Reporting Treatment by Jurisdiction",
    "productDefinitions": {
      "TOM_NEXT": {
        "name": "Tom-Next (Tomorrow-Next) Swap",
        "description": "Overnight FX swap rolling position from T+1 to T+2 (tomorrow to next day)",
        "settlementDates": {
          "nearLeg": "T+1 (tomorrow)",
          "farLeg": "T+2 (spot date)"
        },
        "purpose": "Avoid physical settlement, maintain position overnight",
        "example": "Trader holds EUR/USD position, executes tom-next to roll from tomorrow to spot date"
      },
      "OVERNIGHT_SWAP": {
        "name": "Overnight (O/N) Swap",
        "description": "FX swap settling today and reversing tomorrow",
        "settlementDates": {
          "nearLeg": "T+0 (today)",
          "farLeg": "T+1 (tomorrow)"
        },
        "purpose": "Overnight funding, position management",
        "example": "Bank needs USD overnight, swaps EUR for USD today, reverses tomorrow"
      },
      "SHORT_DATED_FORWARD": {
        "name": "Short-Dated Forward (Broken Date)",
        "description": "FX forward with non-standard settlement date before standard spot (T+2)",
        "settlementDates": {
          "typical": "T+0, T+1, or other date < T+2"
        },
        "purpose": "Hedge specific cash flow timing",
        "example": "Company needs EUR in 1 day (T+1), not standard 2-day spot"
      },
      "SHORT_DATED_SWAP_SCENARIO1": {
        "name": "Short-Dated Swap - One Leg After Spot",
        "description": "FX swap where near leg settles before T+2, far leg settles after T+2",
        "settlementDates": {
          "nearLeg": "< T+2 (e.g., T+0, T+1)",
          "farLeg": "> T+2 (e.g., T+7, T+30)"
        },
        "classification": "Near leg may be spot, far leg is forward",
        "example": "Swap settling T+1 and T+7"
      },
      "SHORT_DATED_SWAP_SCENARIO2": {
        "name": "Short-Dated Swap - Both Legs Before Spot",
        "description": "FX swap where both legs settle before standard T+2 spot date",
        "settlementDates": {
          "nearLeg": "< T+2 (e.g., T+0)",
          "farLeg": "< T+2 (e.g., T+1)"
        },
        "classification": "Both legs may qualify as spot",
        "example": "Overnight swap (T+0 to T+1)"
      },
      "SHORT_DATED_SWAP_SCENARIO3": {
        "name": "Short-Dated Swap - Both Legs After Spot (Standard)",
        "description": "Standard FX swap where both legs settle after T+2",
        "settlementDates": {
          "nearLeg": "> T+2 (e.g., T+7)",
          "farLeg": "> T+2 (e.g., T+30)"
        },
        "classification": "Both legs are forwards - standard reportable swap",
        "example": "1-week vs 1-month swap"
      },
      "NDF_SWAP": {
        "name": "NDF Swap (Non-Deliverable Swap)",
        "description": "Swap of two NDF contracts with different maturities, cash-settled",
        "settlementDates": {
          "nearLeg": "Variable (cash-settled NDF)",
          "farLeg": "Variable (cash-settled NDF)"
        },
        "purpose": "Manage exposure to restricted currencies without physical delivery",
        "example": "Swap 3-month CNY NDF for 6-month CNY NDF"
      }
    },
    "reportingByJurisdiction": {
      "CFTC": {
        "jurisdiction": "United States - CFTC",
        "treatments": {
          "FX_SPOT": {
            "reportable": "NOT REPORTABLE",
            "classification": "Bona fide spot",
            "notes": "FX spot transactions settling within T+2 are excluded from the swap definition."
          },
          "TOM_NEXT": {
            "reportable": "GENERALLY NOT REPORTABLE (April 2025 Guidance)",
            "classification": "Packaged Spot Transactions",
            "conditions": [
              "Executed, confirmed, and settled as individual bona fide spot transactions",
              "Each leg settles within T+2 spot window",
              "Not structured as single swap contract"
            ],
            "exemptions": "Exempt from most swap regulations (clearing, margin, SD registration, Part 43 public reporting)",
            "stillRequired": "Certain trade reporting requirements, business conduct standards, anti-evasion authority",
            "reference": "CFTC April 2025 Guidance on Packaged FX Spot Transactions"
          },
          "OVERNIGHT_SWAP": {
            "reportable": "GENERALLY NOT REPORTABLE (April 2025 Guidance)",
            "classification": "Packaged Spot Transactions (if both legs < T+2)",
            "notes": "Same treatment as tom-next if structured as independent spot transactions"
          },
          "SHORT_DATED_FORWARD": {
            "reportable": "DEPENDS ON SETTLEMENT DATE",
            "scenarios": {
              "settlesWithinT2": "NOT REPORTABLE (bona fide spot)",
              "settlesBeyondT2": "REPORTABLE (FX forward)"
            },
            "notes": "T+2 or less = spot exemption applies"
          },
          "SHORT_DATED_SWAP_SCENARIO1": {
            "reportable": "REPORTABLE (far leg is forward)",
            "classification": "FX Swap (near leg spot, far leg forward)",
            "notes": "Far leg > T+2 makes this a reportable swap under Part 45"
          },
          "SHORT_DATED_SWAP_SCENARIO2": {
            "reportable": "GENERALLY NOT REPORTABLE (both legs spot)",
            "classification": "Packaged Spot Transactions (if both < T+2)",
            "notes": "April 2025 guidance: If structured as independent spots, exempt"
          },
          "SHORT_DATED_SWAP_SCENARIO3": {
            "reportable": "REPORTABLE",
            "classification": "Standard FX Swap",
            "notes": "Both legs > T+2 = standard reportable swap"
          },
          "NDF_SWAP": {
            "reportable": "REPORTABLE",
            "classification": "Swap (cash-settled derivatives)",
            "reportingRequirements": "Part 43 (real-time public) + Part 45 (SDR regulatory)",
            "notes": "NDFs are swaps regardless of maturity; NDF swaps fully reportable"
          }
        }
      },
      "ESMA": {
        "jurisdiction": "European Union - ESMA/EMIR",
        "treatments": {
          "FX_SPOT": {
            "reportable": "NOT REPORTABLE",
            "classification": "FX Spot (T+2 window)",
            "notes": "FX spot transactions are not subject to EMIR reporting obligations."
          },
          "TOM_NEXT": {
            "reportable": "DEPENDS ON STRUCTURE",
            "scenarios": {
              "singleContract": "Report as one FX Swap",
              "twoForwards": "Report each leg separately (if both > T+2)",
              "spotPlusFarward": "Report only far leg (if near leg \u00e2\u2030\u00a4 T+2, far leg > T+2)",
              "bothSpot": "NOT REPORTABLE (if both legs \u00e2\u2030\u00a4 T+2)"
            },
            "spotDefinition": "Generally T+2 for major pairs, but varies by jurisdiction (some use T+7 threshold)",
            "reference": "ESMA Q&A on FX Swaps, EMIR Refit"
          },
          "OVERNIGHT_SWAP": {
            "reportable": "GENERALLY NOT REPORTABLE",
            "classification": "Both legs are spot (T+0 to T+1, both < T+2)",
            "notes": "FX spot transactions not subject to EMIR obligations"
          },
          "SHORT_DATED_FORWARD": {
            "reportable": "DEPENDS ON SETTLEMENT",
            "scenarios": {
              "settlesT2orLess": "NOT REPORTABLE (FX spot)",
              "settlesT2toT7": "AMBIGUOUS (check counterparty jurisdiction interpretation)",
              "settlesBeyondT7": "REPORTABLE (FX forward)"
            },
            "notes": "EU lacks clear definition; T+2 generally spot, > T+7 generally forward"
          },
          "SHORT_DATED_SWAP_SCENARIO1": {
            "reportable": "REPORT FAR LEG ONLY (if near \u00e2\u2030\u00a4 T+2, far > T+2)",
            "classification": "Near leg = spot (exempt), Far leg = forward (reportable)",
            "notes": "ESMA Q&A: If near leg is spot, only far leg reported"
          },
          "SHORT_DATED_SWAP_SCENARIO2": {
            "reportable": "NOT REPORTABLE (both legs spot)",
            "classification": "Both legs \u00e2\u2030\u00a4 T+2 = both spot",
            "notes": "No EMIR reporting if both legs are spot transactions"
          },
          "SHORT_DATED_SWAP_SCENARIO3": {
            "reportable": "REPORTABLE",
            "classification": "Standard FX Swap (report as single instrument or two forwards)",
            "notes": "Both legs > T+2 = reportable under EMIR"
          },
          "NDF_SWAP": {
            "reportable": "REPORTABLE",
            "classification": "OTC Derivative",
            "reportingRequirements": "EMIR reporting to Trade Repository, potential clearing obligation (ESMA consultation)",
            "notes": "NDFs subject to EMIR; NDF swaps fully reportable, may require initial margin"
          }
        }
      },
      "HKMA": {
        "jurisdiction": "Hong Kong - HKMA",
        "treatments": {
          "TOM_NEXT": {
            "reportable": "DEPENDS ON STRUCTURE",
            "classification": "If structured as FX swap with legs > T+2, reportable",
            "notes": "Physically-settled FX swaps reportable (margin exempt)"
          },
          "OVERNIGHT_SWAP": {
            "reportable": "LIKELY NOT REPORTABLE",
            "classification": "Both legs within spot window (T+2)",
            "notes": "Spot FX (T+2 physical delivery) generally exempt"
          },
          "SHORT_DATED_FORWARD": {
            "reportable": "DEPENDS ON SETTLEMENT",
            "scenarios": {
              "settlesT2orLess": "NOT REPORTABLE (spot)",
              "settlesBeyondT2": "REPORTABLE (forward)"
            }
          },
          "SHORT_DATED_SWAP_SCENARIO1": {
            "reportable": "REPORTABLE",
            "notes": "If far leg > T+2, treated as FX swap"
          },
          "SHORT_DATED_SWAP_SCENARIO2": {
            "reportable": "NOT REPORTABLE",
            "notes": "Both legs spot (< T+2)"
          },
          "SHORT_DATED_SWAP_SCENARIO3": {
            "reportable": "REPORTABLE",
            "notes": "Standard FX swap reporting"
          },
          "NDF_SWAP": {
            "reportable": "REPORTABLE",
            "classification": "OTC Derivative (mandatory since Phase 1 for NDFs)",
            "reportingRequirements": "T+2 reporting to HKTR, ISO 20022 XML (Sept 2025 Rewrite)",
            "notes": "NDFs explicitly covered; NDF swaps reportable"
          }
        }
      },
      "ASIC": {
        "jurisdiction": "Australia - ASIC",
        "treatments": {
          "TOM_NEXT": {
            "reportable": "DEPENDS ON STRUCTURE",
            "classification": "Report as two separate legs with Package Identifier",
            "notes": "If both legs < T+3, may qualify as spot (exempt)"
          },
          "OVERNIGHT_SWAP": {
            "reportable": "NOT REPORTABLE",
            "classification": "FX spot (< T+3)",
            "notes": "Corporations Regulations exempt FX < T+3"
          },
          "SHORT_DATED_FORWARD": {
            "reportable": "DEPENDS ON SETTLEMENT",
            "scenarios": {
              "settlesT3orLess": "NOT REPORTABLE (spot)",
              "settlesBeyondT3": "REPORTABLE (forward)"
            },
            "notes": "Australia uses T+3 threshold (not T+2)"
          },
          "SHORT_DATED_SWAP_SCENARIO1": {
            "reportable": "REPORT FAR LEG (if > T+3)",
            "notes": "Near leg spot (exempt), far leg forward (reportable)"
          },
          "SHORT_DATED_SWAP_SCENARIO2": {
            "reportable": "NOT REPORTABLE",
            "notes": "Both legs < T+3 = spot"
          },
          "SHORT_DATED_SWAP_SCENARIO3": {
            "reportable": "REPORTABLE",
            "notes": "Report as two legs with Package Identifier"
          },
          "NDF_SWAP": {
            "reportable": "REPORTABLE",
            "classification": "OTC Derivative",
            "reportingRequirements": "T+2 reporting, ISO 20022 XML, lifecycle reporting",
            "notes": "NDFs explicitly covered; NDF swaps reportable"
          }
        }
      },
      "MAS": {
        "jurisdiction": "Singapore - MAS",
        "treatments": {
          "TOM_NEXT": {
            "reportable": "DEPENDS ON STRUCTURE",
            "classification": "If both legs < T+2 physical delivery, NOT reportable (spot)",
            "notes": "FX swaps reported as two contracts with FX Swap Link ID"
          },
          "OVERNIGHT_SWAP": {
            "reportable": "NOT REPORTABLE",
            "classification": "Spot FX (T+2 actual delivery exempt)"
          },
          "SHORT_DATED_FORWARD": {
            "reportable": "DEPENDS ON SETTLEMENT",
            "scenarios": {
              "settlesT2orLessPhysical": "NOT REPORTABLE (spot)",
              "settlesBeyondT2": "REPORTABLE (forward)"
            }
          },
          "SHORT_DATED_SWAP_SCENARIO1": {
            "reportable": "REPORT FAR LEG",
            "notes": "Near leg spot (exempt), far leg forward (reportable)"
          },
          "SHORT_DATED_SWAP_SCENARIO2": {
            "reportable": "NOT REPORTABLE",
            "notes": "Both legs spot"
          },
          "SHORT_DATED_SWAP_SCENARIO3": {
            "reportable": "REPORTABLE",
            "notes": "Report as two contracts with FX Swap Link ID"
          },
          "NDF_SWAP": {
            "reportable": "REPORTABLE",
            "classification": "Specified Derivatives Contract",
            "reportingRequirements": "T+2 reporting, ISO 20022 XML, UTI/UPI mandatory",
            "notes": "NDFs explicitly covered"
          }
        }
      },
      "OSC": {
        "jurisdiction": "Canada - OSC/CSA",
        "treatments": {
          "TOM_NEXT": {
            "reportable": "DEPENDS ON STRUCTURE",
            "classification": "If intent to deliver within T+2, NOT reportable (spot)"
          },
          "OVERNIGHT_SWAP": {
            "reportable": "NOT REPORTABLE",
            "classification": "Spot FX (intent to deliver T+2)"
          },
          "SHORT_DATED_FORWARD": {
            "reportable": "DEPENDS ON INTENT",
            "scenarios": {
              "intentToDeliverT2": "NOT REPORTABLE (spot)",
              "noIntentOrBeyondT2": "REPORTABLE (forward)"
            }
          },
          "SHORT_DATED_SWAP_SCENARIO1": {
            "reportable": "REPORT FAR LEG",
            "notes": "Near leg spot (exempt), far leg forward (reportable)"
          },
          "SHORT_DATED_SWAP_SCENARIO2": {
            "reportable": "NOT REPORTABLE",
            "notes": "Both legs spot"
          },
          "SHORT_DATED_SWAP_SCENARIO3": {
            "reportable": "REPORTABLE",
            "notes": "Single-sided reporting (hierarchy determines)"
          },
          "NDF_SWAP": {
            "reportable": "REPORTABLE",
            "classification": "OTC Derivative",
            "reportingRequirements": "Single-sided reporting, UTI/UPI (July 2025 Rewrite)",
            "notes": "NDFs reportable since Oct 2014"
          }
        }
      },
      "JFSA": {
        "jurisdiction": "Japan - JFSA",
        "treatments": {
          "TOM_NEXT": {
            "reportable": "DEPENDS ON PHYSICAL SETTLEMENT",
            "classification": "Physically-settled FX swaps may be exempt",
            "notes": "Verify with JFSA guidance for specific exemptions"
          },
          "OVERNIGHT_SWAP": {
            "reportable": "LIKELY EXEMPT",
            "classification": "Physically-settled FX spot"
          },
          "SHORT_DATED_FORWARD": {
            "reportable": "DEPENDS ON SETTLEMENT",
            "scenarios": {
              "physicallySettledSpot": "EXEMPT",
              "cashSettledOrForward": "REPORTABLE"
            }
          },
          "SHORT_DATED_SWAP_SCENARIO1": {
            "reportable": "REPORTABLE (if far leg is derivative)",
            "notes": "Dual-sided reporting"
          },
          "SHORT_DATED_SWAP_SCENARIO2": {
            "reportable": "LIKELY EXEMPT",
            "notes": "Both legs physically-settled spot"
          },
          "SHORT_DATED_SWAP_SCENARIO3": {
            "reportable": "REPORTABLE",
            "notes": "Dual-sided, T+1 daily, 139 fields"
          },
          "NDF_SWAP": {
            "reportable": "REPORTABLE",
            "classification": "OTC FX Derivative",
            "reportingRequirements": "T+1 daily, dual-sided, 139 fields, ISO 20022 XML",
            "notes": "All OTC FX derivatives covered"
          }
        }
      },
      "FINMA": {
        "jurisdiction": "Switzerland - FINMA/FMIA",
        "treatments": {
          "TOM_NEXT": {
            "reportable": "REPORTABLE (but margin exempt)",
            "classification": "Physically-settled FX swap",
            "notes": "Reporting required, margin exemption only"
          },
          "OVERNIGHT_SWAP": {
            "reportable": "REPORTABLE (but margin exempt)",
            "classification": "Physically-settled FX swap",
            "notes": "One-sided reporting (cascade determines)"
          },
          "SHORT_DATED_FORWARD": {
            "reportable": "REPORTABLE (if derivative)",
            "classification": "FX forward (margin exempt if physically-settled)"
          },
          "SHORT_DATED_SWAP_SCENARIO1": {
            "reportable": "REPORTABLE",
            "notes": "One-sided reporting, T+1 deadline"
          },
          "SHORT_DATED_SWAP_SCENARIO2": {
            "reportable": "REPORTABLE (but margin exempt)",
            "notes": "Physically-settled FX swaps reportable"
          },
          "SHORT_DATED_SWAP_SCENARIO3": {
            "reportable": "REPORTABLE",
            "notes": "Standard FX swap reporting"
          },
          "NDF_SWAP": {
            "reportable": "REPORTABLE",
            "classification": "OTC Derivative",
            "reportingRequirements": "T+1 one-sided reporting, daily valuation (non-small counterparties)",
            "notes": "NDFs fully reportable"
          }
        }
      },
      "BOI": {
        "jurisdiction": "Israel - Bank of Israel",
        "treatments": {
          "FX_SPOT": {
            "reportable": "REPORTABLE (if ILS-denominated)",
            "classification": "FX Spot (ILS involved)",
            "notes": "UNIQUE: Israel requires reporting for even spot FX transactions if ILS is part of the pair."
          },
          "TOM_NEXT": {
            "reportable": "REPORTABLE (if ILS-denominated)",
            "classification": "FX swap involving ILS",
            "notes": "UNIQUE: Israel reports even spot FX if ILS involved"
          },
          "OVERNIGHT_SWAP": {
            "reportable": "REPORTABLE (if ILS-denominated)",
            "classification": "FX spot/swap involving ILS",
            "notes": "Israel reports FX spots - unique among jurisdictions"
          },
          "SHORT_DATED_FORWARD": {
            "reportable": "REPORTABLE (if ILS-denominated)",
            "classification": "FX forward involving ILS"
          },
          "SHORT_DATED_SWAP_SCENARIO1": {
            "reportable": "REPORTABLE (if ILS-denominated)",
            "notes": "T+1 daily + monthly reporting"
          },
          "SHORT_DATED_SWAP_SCENARIO2": {
            "reportable": "REPORTABLE (if ILS-denominated)",
            "notes": "Even spot transactions reported if ILS involved"
          },
          "SHORT_DATED_SWAP_SCENARIO3": {
            "reportable": "REPORTABLE (if ILS-denominated)",
            "notes": "Standard reporting if ILS involved"
          },
          "NDF_SWAP": {
            "reportable": "REPORTABLE (if ILS-denominated)",
            "classification": "FX derivative involving ILS",
            "reportingRequirements": "T+1 daily + monthly, USD $15M threshold",
            "notes": "NDFs reportable if ILS is one currency"
          }
        }
      }
    },
    "keyTakeaways": {
      "spotDefinitionVariance": {
        "summary": "Spot FX definition varies by jurisdiction",
        "thresholds": {
          "CFTC": "T+2 or less (bona fide spot)",
          "ESMA": "T+2 generally, but T+2 to T+7 ambiguous",
          "HKMA": "T+2 physical delivery",
          "ASIC": "T+3 or less (unique threshold)",
          "MAS": "T+2 actual delivery",
          "OSC": "Intent to deliver within T+2",
          "JFSA": "Physically-settled spot (verify guidance)",
          "FINMA": "Generally exempt from margin, not reporting",
          "Israel": "REPORTS EVEN SPOTS if ILS-denominated"
        }
      },
      "tomNextTreatment": {
        "summary": "Tom-next swaps have divergent treatment",
        "CFTC": "NOT reportable (April 2025: packaged spots)",
        "EMIR": "NOT reportable if both legs \u00e2\u2030\u00a4 T+2 (both spot)",
        "mostOthers": "Depends on structure and settlement dates"
      },
      "ndfSwaps": {
        "summary": "NDF swaps are REPORTABLE in ALL jurisdictions",
        "reasoning": "Cash-settled derivatives, not physical FX",
        "notes": "No spot exemption applies to NDFs"
      },
      "shortDatedSwapScenarios": {
        "scenario1": "One leg after spot - Report far leg (or both if structured as swap)",
        "scenario2": "Both legs before spot - Generally NOT reportable (both spot)",
        "scenario3": "Both legs after spot - REPORTABLE (standard swap)"
      }
    },
    "practicalGuidance": {
      "determiningReportability": [
        "1. Identify settlement dates: When does each leg settle?",
        "2. Compare to spot threshold: Is it T+0, T+1, T+2, T+3, or beyond?",
        "3. Check jurisdiction: Different thresholds (ASIC uses T+3, others T+2)",
        "4. Determine structure: Single swap contract or package of independent transactions?",
        "5. Physical vs cash settlement: Physically-settled may have exemptions (margin, not reporting)",
        "6. Check for ILS: If Israel jurisdiction and ILS involved, ALWAYS reportable (even spots)",
        "7. NDF check: If cash-settled (NDF), ALWAYS reportable regardless of maturity"
      ],
      "commonPitfalls": [
        "Assuming all tom-next swaps are exempt (only true for CFTC post-April 2025 and EMIR if both legs spot)",
        "Forgetting ASIC uses T+3 threshold (not T+2 like most jurisdictions)",
        "Not recognizing Israel reports FX spots if ILS-denominated",
        "Treating NDF swaps like physically-settled swaps (NDFs ALWAYS reportable)",
        "Assuming margin exemption = reporting exemption (FINMA, HKMA: margin exempt but still reportable)"
      ]
    }
  },
  "allocations": {
    "lastUpdated": "2025-12-31",
    "description": "Block Trades, Allocations, Execution Timestamps, and CCP Reporting",
    "allocationIndicators": {
      "description": "Allocation indicators show whether a trade is unallocated, pre-allocated, or post-allocated",
      "CPMI_IOSCO_Standard": {
        "fieldName": "Allocation Indicator",
        "purpose": "Indicates allocation status of block trade",
        "allowedValues": {
          "PREA": {
            "name": "Pre-Allocated",
            "description": "Trade allocated to specific accounts BEFORE execution",
            "example": "Fund manager pre-allocates order to Fund A (60%) and Fund B (40%) before sending to broker",
            "reportingImplication": "Report at allocation level (multiple reports for each allocation)",
            "timestamp": "Execution timestamp same for all allocations"
          },
          "POST": {
            "name": "Post-Allocated",
            "description": "Block trade executed first, then allocated to accounts AFTER execution",
            "example": "Broker executes 10,000 lot block, then allocates 6,000 to Fund A, 4,000 to Fund B",
            "reportingImplication": "Report block trade first, then allocation details",
            "timestamp": "Execution timestamp for block, allocation timestamp for post-allocation"
          },
          "UNAL": {
            "name": "Unallocated",
            "description": "Trade not allocated to specific accounts (principal trade or pending allocation)",
            "example": "Dealer executes proprietary trade for own book",
            "reportingImplication": "Report as single trade, no allocation details",
            "timestamp": "Execution timestamp only"
          }
        }
      },
      "jurisdictionTreatment": {
        "EMIR": {
          "allocationReporting": "Both counterparties report; allocation details may be required",
          "blockTrades": "Each resulting transaction from block must be reported",
          "notes": "If block leads to multiple transactions, report each separately"
        },
        "MiFIR": {
          "allocationReporting": "Report at block OR allocation level depending on confirmation",
          "decision": "If counterparty confirms entire block \u00e2\u2020\u2019 report block. If confirms each allocation \u00e2\u2020\u2019 report allocations",
          "postTradeTransparency": "Allocations NOT subject to post-trade transparency (only market-facing block)",
          "notes": "Use 'INTC' code for client aggregate account linking internal allocations to market trades"
        },
        "CFTC": {
          "allocationReporting": "Report allocated trades to SDR",
          "blockTrades": "Block trade election indicator required for Part 43 public reporting",
          "notes": "Allocation details captured in continuation data"
        },
        "ASIC": {
          "allocationReporting": "Report allocated trades with lifecycle events",
          "notes": "Lifecycle reporting (Oct 2024) captures allocation as modification"
        },
        "JFSA": {
          "allocationReporting": "Report allocated trades",
          "notes": "139 fields include allocation details"
        }
      }
    },
    "executionTimestamps": {
      "description": "Critical timestamps in trade lifecycle",
      "timestamps": {
        "EXECUTION_TIMESTAMP": {
          "definition": "Precise moment trade is executed/filled",
          "granularity": {
            "MiFID_II": "Microsecond (\u00ce\u00bcs) or nanosecond (ns) for high-frequency trading",
            "CFTC_CAT": "Millisecond (ms) minimum, nanosecond if system supports",
            "EMIR": "UTC timestamp to second, microsecond for HFT",
            "ASIC": "ISO 8601 UTC",
            "MAS": "ISO 8601 UTC",
            "JFSA": "ISO 8601 UTC"
          },
          "format": "ISO 8601: YYYY-MM-DDTHH:MM:SS.ssssssZ (UTC)",
          "example": "2025-12-31T15:16:56.123456Z",
          "purpose": "Regulatory compliance, market surveillance, best execution demonstration",
          "critical": "Must match time captured by execution system"
        },
        "TRADE_TIMESTAMP": {
          "definition": "Often synonymous with execution timestamp in reporting context",
          "notes": "In reporting, 'trade timestamp' typically refers to execution timestamp, not just trade date"
        },
        "ALLOCATION_TIMESTAMP": {
          "definition": "Time when post-allocation occurs",
          "applicability": "POST-allocated trades only",
          "example": "Block executed at 15:16:56, allocated at 15:45:30",
          "notes": "Separate from execution timestamp for post-allocated trades"
        },
        "CLEARING_TIMESTAMP": {
          "definition": "Time when trade is accepted by CCP for clearing",
          "applicability": "Cleared derivatives",
          "reportingRequirement": "ASIC requires reporting of clearing timestamp"
        },
        "REPORTING_TIMESTAMP": {
          "definition": "Time when report is submitted to trade repository",
          "generation": "Generated by trade repository upon receipt",
          "purpose": "Audit trail for reporting timeliness"
        }
      },
      "synchronization": {
        "requirement": "All timestamps must be synchronized to UTC",
        "clockSynchronization": "Trading systems must sync clocks to authoritative time source (e.g., GPS, NTP)",
        "auditTrail": "Regulators require ability to reconstruct exact sequence of events"
      }
    },
    "ccpReporting": {
      "description": "Central Counterparty (CCP) role in cleared derivatives reporting",
      "utiGeneration": {
        "responsibility": "CCP generates UTI for cleared trades",
        "format": "CCP LEI + unique identifier (up to 32 chars)",
        "example": {
          "CCP_LEI": "549300VBWWV6BYQOWM67",
          "UTI": "549300VBWWV6BYQOWM671234567890ABCDEFGHIJ"
        },
        "process": [
          "1. Clearing member submits trade to CCP",
          "2. CCP accepts trade for clearing",
          "3. CCP generates UTI using CCP's LEI as prefix",
          "4. CCP reports to trade repository with CCP-generated UTI",
          "5. Clearing member uses same UTI for their reporting"
        ],
        "notes": "CCP UTI ensures unique identification and pairing of cleared trades"
      },
      "reportingHierarchy": {
        "EMIR": {
          "clearedTrades": "CCP reports continuation data (valuations, lifecycle events)",
          "clearingMembers": "Report creation data and may report continuation data",
          "notes": "Both CCP and clearing members have reporting obligations"
        },
        "CFTC": {
          "clearedTrades": "DCO (Derivatives Clearing Organization) reports continuation data",
          "clearingMembers": "Report creation data (PET + confirmation)",
          "notes": "DCO responsible for valuation reporting"
        },
        "ASIC": {
          "clearedTrades": "CCP reports if centrally cleared",
          "notes": "Clearing timestamp required in reporting"
        },
        "JFSA": {
          "clearedTrades": "Dual-sided reporting (both CCP and clearing member)",
          "notes": "CCP reports to DDRL (DTCC Japan)"
        }
      },
      "ccpIdentification": {
        "fieldName": "Central Counterparty LEI",
        "format": "ISO 17442 LEI (20 alphanumeric)",
        "example": "549300VBWWV6BYQOWM67",
        "purpose": "Identify CCP in cleared trades",
        "reportingRequirement": "Mandatory for cleared derivatives across all jurisdictions"
      }
    },
    "blockTradeScenarios": {
      "scenario1_PREA": {
        "name": "Pre-Allocated Block Trade",
        "description": "Fund manager pre-allocates order before execution",
        "workflow": [
          "1. Fund manager creates order: Buy 10,000 EUR/USD forward",
          "2. Pre-allocates: Fund A (6,000), Fund B (4,000)",
          "3. Sends to broker with pre-allocation instructions",
          "4. Broker executes as single block at 1.0850",
          "5. Execution timestamp: 2025-12-31T15:16:56.123456Z"
        ],
        "reporting": {
          "MiFIR": "Report 2 transactions (Fund A: 6,000, Fund B: 4,000) with same execution timestamp",
          "EMIR": "Report 2 derivative contracts with same execution timestamp",
          "CFTC": "Report 2 swaps to SDR with allocation indicator PREA",
          "allocationIndicator": "PREA"
        },
        "keyPoint": "All allocations share same execution timestamp"
      },
      "scenario2_POST": {
        "name": "Post-Allocated Block Trade",
        "description": "Broker executes block, then allocates to clients",
        "workflow": [
          "1. Broker receives order: Buy 10,000 EUR/USD forward",
          "2. Executes block at 1.0850",
          "3. Execution timestamp: 2025-12-31T15:16:56.123456Z",
          "4. Post-allocates 30 minutes later: Fund A (6,000), Fund B (4,000)",
          "5. Allocation timestamp: 2025-12-31T15:45:30.000000Z"
        ],
        "reporting": {
          "MiFIR": "Report block trade first (10,000), then allocations if confirmed separately",
          "EMIR": "Report 2 derivative contracts (Fund A, Fund B) with execution timestamp",
          "CFTC": "Report block to SDR, then allocation details in continuation data",
          "allocationIndicator": "POST"
        },
        "keyPoint": "Execution timestamp for block, allocation timestamp for post-allocation event"
      },
      "scenario3_UNAL": {
        "name": "Unallocated Trade (Principal)",
        "description": "Dealer executes proprietary trade",
        "workflow": [
          "1. Dealer executes FX swap for own book",
          "2. Execution timestamp: 2025-12-31T15:16:56.123456Z",
          "3. No allocation (principal trade)"
        ],
        "reporting": {
          "MiFIR": "Report single transaction",
          "EMIR": "Report single derivative contract",
          "CFTC": "Report single swap to SDR",
          "allocationIndicator": "UNAL"
        },
        "keyPoint": "No allocation details required"
      },
      "scenario4_ClearedBlock": {
        "name": "Cleared Block Trade with CCP",
        "description": "Block trade submitted to CCP for clearing",
        "workflow": [
          "1. Clearing member executes block: 10,000 EUR/USD NDF",
          "2. Execution timestamp: 2025-12-31T15:16:56.123456Z",
          "3. Submits to CCP for clearing",
          "4. CCP accepts and generates UTI using CCP LEI",
          "5. Clearing timestamp: 2025-12-31T15:17:02.000000Z",
          "6. CCP UTI: 549300VBWWV6BYQOWM671234567890ABCDEFGHIJ"
        ],
        "reporting": {
          "EMIR": "CCP reports continuation data, clearing member reports creation data",
          "CFTC": "DCO reports valuations, clearing member reports PET",
          "utiSource": "CCP-generated UTI",
          "ccpLEI": "549300VBWWV6BYQOWM67"
        },
        "keyPoint": "CCP generates UTI, both CCP and clearing member report"
      }
    },
    "practicalGuidance": {
      "determiningAllocationIndicator": [
        "1. Was allocation decided BEFORE execution? \u00e2\u2020\u2019 PREA",
        "2. Was trade executed as block, THEN allocated? \u00e2\u2020\u2019 POST",
        "3. Is trade unallocated (principal/proprietary)? \u00e2\u2020\u2019 UNAL"
      ],
      "timestampBestPractices": [
        "1. Synchronize all trading system clocks to UTC (GPS/NTP)",
        "2. Capture execution timestamp at point of fill (not order entry)",
        "3. Use microsecond/nanosecond granularity for HFT (MiFID II requirement)",
        "4. Maintain audit trail of all timestamps (execution, allocation, clearing, reporting)",
        "5. For post-allocated trades, capture separate allocation timestamp",
        "6. Ensure execution timestamp matches internal system time (FINRA/CAT requirement)"
      ],
      "ccpReportingBestPractices": [
        "1. Use CCP-generated UTI for all cleared trades",
        "2. Include CCP LEI in all cleared derivative reports",
        "3. Coordinate with CCP on reporting responsibilities (creation vs continuation data)",
        "4. Report clearing timestamp where required (ASIC)",
        "5. Ensure UTI pairing between clearing member and CCP reports"
      ],
      "blockTradeReporting": [
        "1. MiFIR: Determine if reporting at block or allocation level (depends on confirmation)",
        "2. EMIR: Report each resulting transaction from block separately",
        "3. CFTC: Use block trade election indicator for Part 43 public reporting",
        "4. For pre-allocated: All allocations share same execution timestamp",
        "5. For post-allocated: Block has execution timestamp, allocations have allocation timestamp",
        "6. Link related allocations using Package Identifier or similar field where supported"
      ]
    },
    "commonPitfalls": {
      "allocationErrors": [
        "Reporting block trade without allocation details when allocations are confirmed separately",
        "Using different execution timestamps for pre-allocated trades (should be identical)",
        "Forgetting to report allocation timestamp for post-allocated trades",
        "Not using allocation indicator field (PREA/POST/UNAL)"
      ],
      "timestampErrors": [
        "Using order entry time instead of execution time",
        "Insufficient granularity (using seconds when microseconds required for HFT)",
        "Not synchronizing clocks to UTC",
        "Mismatching timestamps between internal system and reported timestamp"
      ],
      "ccpErrors": [
        "Using clearing member LEI instead of CCP LEI for UTI generation",
        "Not coordinating UTI with CCP (using different UTI than CCP-generated)",
        "Forgetting to report CCP LEI for cleared trades",
        "Unclear division of reporting responsibility (creation vs continuation data)"
      ]
    },
    "sampleReports": {
      "preAllocatedBlock": {
        "description": "Pre-allocated block trade (PREA)",
        "allocation1": {
          "allocationIndicator": "PREA",
          "UTI": "O1234567890ABCDEFGHIJ1234567890ABCDEFGHIJ12345678",
          "executionTimestamp": "2025-12-31T15:16:56.123456Z",
          "reportingCounterparty": "549300VBWWV6BYQOWM67",
          "otherCounterparty": "213800WAVVOPS85N2205",
          "beneficiary": "FUND_A_LEI_123456789012",
          "notionalAmount": "6000000.00",
          "notionalCurrency": "USD"
        },
        "allocation2": {
          "allocationIndicator": "PREA",
          "UTI": "O9876543210ZYXWVUTSRQ9876543210ZYXWVUTSRQ98765432",
          "executionTimestamp": "2025-12-31T15:16:56.123456Z",
          "reportingCounterparty": "549300VBWWV6BYQOWM67",
          "otherCounterparty": "213800WAVVOPS85N2205",
          "beneficiary": "FUND_B_LEI_987654321098",
          "notionalAmount": "4000000.00",
          "notionalCurrency": "USD"
        }
      },
      "clearedTradeWithCCP": {
        "description": "Cleared derivative with CCP-generated UTI",
        "UTI": "549300VBWWV6BYQOWM671234567890ABCDEFGHIJ",
        "utiPrefix": "CCP LEI (549300VBWWV6BYQOWM67)",
        "executionTimestamp": "2025-12-31T15:16:56.123456Z",
        "clearingTimestamp": "2025-12-31T15:17:02.000000Z",
        "reportingCounterparty": "CLEARING_MEMBER_LEI",
        "centralCounterparty": "549300VBWWV6BYQOWM67",
        "cleared": true,
        "notionalAmount": "10000000.00",
        "notionalCurrency": "USD"
      }
    }
  },
  "responsibility": {
    "lastUpdated": "2025-12-31",
    "description": "Reporting Responsibility - Who Reports What Trade",
    "reportingSides": {
      "DUAL_SIDED": {
        "description": "Both counterparties must report the same transaction",
        "jurisdictions": [
          "EMIR",
          "JFSA"
        ],
        "advantage": "Redundancy, data validation through pairing",
        "challenge": "Potential mismatches between counterparty reports",
        "reconciliation": "Trade repositories pair reports using UTI"
      },
      "SINGLE_SIDED": {
        "description": "Only one counterparty reports (determined by hierarchy)",
        "jurisdictions": [
          "CFTC",
          "ASIC",
          "MAS",
          "OSC",
          "FINMA"
        ],
        "advantage": "Reduced reporting burden, fewer mismatches",
        "challenge": "Determining correct reporting party",
        "hierarchy": "Defined by regulation (varies by jurisdiction)"
      },
      "HYBRID": {
        "description": "Mix of dual and single-sided depending on scenario",
        "jurisdictions": [
          "Israel (daily + monthly)",
          "HKMA"
        ],
        "notes": "May vary based on entity type or transaction characteristics"
      }
    },
    "reportingHierarchies": {
      "CFTC": {
        "jurisdiction": "United States - CFTC",
        "reportingSide": "SINGLE-SIDED",
        "hierarchy": [
          "1. Swap Dealer (SD) or Major Swap Participant (MSP) - if one party is SD/MSP, they report",
          "2. If both are SD/MSP, or neither is SD/MSP:",
          "   a) For swaps executed on SEF/DCM: SEF/DCM reports (Part 43 public)",
          "   b) For off-facility swaps: Reporting counterparty determined by agreement or:",
          "      - Financial entity reports (if one is financial, one is non-financial)",
          "      - Seller reports (if both same type)",
          "3. For cleared swaps: DCO (CCP) reports continuation data, clearing member reports creation data"
        ],
        "specialCases": {
          "interAffiliate": "No-action relief available (non-SD/MSP affiliates, off-facility)",
          "part43Public": "SEF/DCM reports public data; off-facility may have block trade election",
          "part45Regulatory": "Reporting counterparty per hierarchy reports to SDR"
        },
        "reference": "CFTC Part 45.8, Part 43"
      },
      "ESMA": {
        "jurisdiction": "European Union - ESMA/EMIR",
        "reportingSide": "DUAL-SIDED",
        "hierarchy": [
          "BOTH counterparties must report to Trade Repository",
          "Each counterparty reports their side of the transaction",
          "Reports paired using UTI for reconciliation"
        ],
        "specialCases": {
          "intraGroup": "Exemption available (NFC parent, same consolidation, notify authorities)",
          "clearedTrades": "CCP reports continuation data, both counterparties report creation data",
          "delegatedReporting": "Counterparty may delegate but remains responsible for accuracy"
        },
        "reference": "EMIR Article 9, EMIR REFIT"
      },
      "HKMA": {
        "jurisdiction": "Hong Kong - HKMA",
        "reportingSide": "TWO-SIDED (both report)",
        "hierarchy": [
          "Both counterparties report to HKTR",
          "Reporting entities: AI, AMB, LC, RCH",
          "Non-reporting entities: Counterparty's reporting entity reports on their behalf"
        ],
        "entityTypes": {
          "AI": "Authorized Institution",
          "AMB": "Approved Money Broker",
          "LC": "Licensed Corporation",
          "RCH": "Recognized Clearing House"
        },
        "specialCases": {
          "nonReportingCounterparty": "Reporting entity reports on behalf of non-reporting counterparty"
        },
        "reference": "HKMA OTC Derivatives Reporting Rules"
      },
      "ASIC": {
        "jurisdiction": "Australia - ASIC",
        "reportingSide": "SINGLE-SIDED (with threshold exemptions)",
        "hierarchy": [
          "1. If one party is above AUD $5B threshold, other is below: Party above threshold reports",
          "2. If both above threshold:",
          "   a) Reporting entity (R) reports (vs Counterparty C)",
          "   b) If both R or both C: Financial counterparty reports",
          "   c) If both financial or both non-financial: Seller reports",
          "3. For cleared trades: CCP reports if centrally cleared"
        ],
        "threshold": "AUD $5 billion gross notional position",
        "specialCases": {
          "belowThreshold": "Entity below $5B exempt if counterparty above threshold reports",
          "nexusDerivative": "From Oct 2025, nexus derivative test determines Australian reporting obligation",
          "nfcVsNfc": "Two small NFCs (NFC-) exempt"
        },
        "reference": "ASIC Derivative Transaction Rules (Reporting) 2024, RG 251"
      },
      "BOI": {
        "jurisdiction": "Israel - Bank of Israel",
        "reportingSide": "ENTITY-BASED (threshold-driven)",
        "hierarchy": [
          "Reporting entities: Non-Israeli residents, financial intermediaries (banks, portfolio managers, TASE members)",
          "Threshold: USD $15 million average daily volume (12-month period, 250-day year)",
          "If above threshold: Report daily (T+1) + monthly"
        ],
        "reportingTypes": {
          "daily": "T+1 (next trading day after execution)",
          "monthly": "End of month + 1 trading day"
        },
        "specialCases": {
          "belowThreshold": "Not required to report",
          "nonILS": "Only ILS-denominated FX derivatives reportable"
        },
        "reference": "Bank of Israel Order 5776-2016"
      },
      "MAS": {
        "jurisdiction": "Singapore - MAS",
        "reportingSide": "TWO-SIDED (with exemptions)",
        "hierarchy": [
          "Reporting entities: Specified financial institutions, significant derivatives holders",
          "If both have reporting obligation: Both report",
          "If only one has obligation: That party reports"
        ],
        "exemptions": {
          "retailClients": "Derivatives with non-accredited/non-institutional investors exempt",
          "exchangeTraded": "Exchange-traded derivatives exempt (exchange reports)"
        },
        "specialCases": {
          "fxSwaps": "Report as two contracts linked by FX Swap Link ID"
        },
        "reference": "SF(RDC)R 2013, MAS Guidelines"
      },
      "OSC": {
        "jurisdiction": "Canada - OSC/CSA",
        "reportingSide": "SINGLE-SIDED",
        "hierarchy": [
          "1. Derivatives dealer reports (highest priority)",
          "2. If no derivatives dealer: Financial institution reports",
          "3. If neither: Counterparty as agreed or seller reports"
        ],
        "reportingHierarchyLevels": {
          "level1": "Derivatives Dealer",
          "level2": "Financial Institution (bank, insurance, pension fund)",
          "level3": "Other counterparty (by agreement or seller)"
        },
        "specialCases": {
          "julyRewrite": "July 25, 2025 rewrite updates hierarchy, adds collateral reporting"
        },
        "reference": "OSC Rule 91-507, CSA harmonized rules"
      },
      "JFSA": {
        "jurisdiction": "Japan - JFSA",
        "reportingSide": "DUAL-SIDED",
        "hierarchy": [
          "BOTH counterparties must report to trade repository (DDRL)",
          "Reporting entities: Type 1 FIBOs, banks, insurance companies, specified entities",
          "Each party reports their side"
        ],
        "specialCases": {
          "tradeRepository": "Must report to DDRL (DTCC Japan) as of April 2024",
          "dualSided": "Both sides report same transaction with same UTI"
        },
        "reference": "JFSA Derivatives Reporting Rules (April 2024 Rewrite)"
      },
      "FINMA": {
        "jurisdiction": "Switzerland - FINMA/FMIA",
        "reportingSide": "ONE-SIDED (reporting cascade)",
        "hierarchy": [
          "1. CCP reports (if centrally cleared)",
          "2. If not cleared and FC vs NFC: Financial Counterparty (FC) reports",
          "3. If both FC or both NFC:",
          "   a) Non-small counterparty reports (FC+ or NFC+ vs FC- or NFC-)",
          "   b) If both same size: Seller reports (unless otherwise agreed)"
        ],
        "counterpartyClassification": {
          "FC+": "Financial Counterparty (non-small)",
          "FC-": "Financial Counterparty (small)",
          "NFC+": "Non-Financial Counterparty (non-small)",
          "NFC-": "Non-Financial Counterparty (small)"
        },
        "exemptions": {
          "nfcVsNfc": "NFC- vs NFC- transactions exempt from reporting"
        },
        "reference": "FMIA, FINMA guidance"
      }
    },
    "decisionTrees": {
      "CFTC_ReportingDecision": {
        "question1": "Is one party a Swap Dealer (SD) or Major Swap Participant (MSP)?",
        "yes": "Financial entity reports",
        "no": "Seller reports (or as agreed)",
        "question2": "Is the swap executed on SEF or DCM?",
        "question3": "Is the swap cleared by a DCO?",
        "question4": "Is one party a financial entity, the other non-financial?"
      },
      "EMIR_ReportingDecision": {
        "question1": "Is this an intra-group transaction with NFC parent?",
        "yes": "Check if exemption granted (notify authorities, wait 3 months)",
        "exemptionGranted": "EXEMPT from reporting",
        "exemptionNotGranted": "BOTH counterparties report",
        "no": "BOTH counterparties report to Trade Repository"
      },
      "ASIC_ReportingDecision": {
        "question1": "Is one party above AUD $5B threshold, other below?",
        "yes": "EXEMPT",
        "no": "Determine based on nexus derivative test (Oct 2025)",
        "question2": "Are both parties above AUD $5B threshold?",
        "question3": "Who is the reporting entity (R) vs counterparty (C)?",
        "reportingEntity": "Reporting entity reports",
        "bothSame": "Financial counterparty reports; if both same type, seller reports",
        "question4": "Are both parties below threshold and both NFC-?"
      },
      "FINMA_ReportingCascade": {
        "step1": "Is trade centrally cleared?",
        "yes": "EXEMPT",
        "no": "Seller reports (unless otherwise agreed)",
        "step2": "Is one party FC, the other NFC?",
        "step3": "Is one party non-small (FC+ or NFC+), the other small (FC- or NFC-)?",
        "step4": "Are both parties NFC-?"
      }
    },
    "practicalExamples": {
      "example1_CFTC": {
        "scenario": "US bank (SD) trades FX swap with corporate client (non-SD)",
        "counterparty1": "US Bank (Swap Dealer)",
        "counterparty2": "Corporate Client",
        "reportingParty": "US Bank (SD)",
        "reasoning": "SD always reports when one party is SD/MSP"
      },
      "example2_EMIR": {
        "scenario": "EU bank trades NDF with EU hedge fund",
        "counterparty1": "EU Bank (FC)",
        "counterparty2": "EU Hedge Fund (FC)",
        "reportingParty": "BOTH",
        "reasoning": "EMIR requires dual-sided reporting"
      },
      "example3_ASIC": {
        "scenario": "Australian bank (above $5B) trades with small corporate (below $5B)",
        "counterparty1": "Australian Bank (above threshold)",
        "counterparty2": "Small Corporate (below threshold)",
        "reportingParty": "Australian Bank",
        "reasoning": "Party above threshold reports when other is below"
      },
      "example4_FINMA": {
        "scenario": "Swiss FC+ trades with Swiss NFC-",
        "counterparty1": "Swiss Bank (FC+)",
        "counterparty2": "Small Swiss Corporate (NFC-)",
        "reportingParty": "Swiss Bank (FC+)",
        "reasoning": "Non-small counterparty reports (FC+ vs NFC-)"
      },
      "example5_Cleared": {
        "scenario": "Cleared FX NDF through CCP",
        "counterparty1": "Clearing Member A",
        "counterparty2": "Clearing Member B",
        "CCP": "Central Counterparty",
        "reportingParty_EMIR": "CCP reports continuation data, both clearing members report creation data",
        "reportingParty_CFTC": "DCO reports continuation data, clearing members report creation data",
        "reasoning": "CCP/DCO handles valuation reporting for cleared trades"
      }
    },
    "commonPitfalls": {
      "incorrectReportingParty": [
        "Assuming seller always reports (only true in some jurisdictions as fallback)",
        "Not checking if one party is SD/MSP (CFTC hierarchy)",
        "Forgetting dual-sided requirement (EMIR, JFSA)",
        "Not applying threshold exemptions (ASIC $5B, Israel $15M)",
        "Ignoring reporting cascade (FINMA: CCP \u00e2\u2020\u2019 FC \u00e2\u2020\u2019 Non-small \u00e2\u2020\u2019 Seller)"
      ],
      "delegationMisunderstandings": [
        "Thinking delegation removes responsibility (delegating party still responsible for accuracy)",
        "Not coordinating UTI with delegate",
        "Assuming EMIR safe harbour for delegated reporting (removed in 2024 rules)"
      ],
      "clearedTradeConfusion": [
        "Not understanding CCP reports continuation data (valuations), clearing member reports creation data",
        "Using clearing member LEI instead of CCP LEI for UTI generation",
        "Forgetting both CCP and clearing member have reporting obligations"
      ]
    },
    "keyTakeaways": {
      "dualVsSingle": {
        "dualSided": "EMIR, JFSA - both counterparties report",
        "singleSided": "CFTC, ASIC, MAS, OSC, FINMA - hierarchy determines single reporting party",
        "hybrid": "Israel (threshold-based), HKMA (entity-based)"
      },
      "hierarchyPriority": {
        "CFTC": "SD/MSP \u00e2\u2020\u2019 SEF/DCM \u00e2\u2020\u2019 DCO \u00e2\u2020\u2019 Financial entity \u00e2\u2020\u2019 Seller",
        "ASIC": "Above threshold \u00e2\u2020\u2019 Reporting entity \u00e2\u2020\u2019 Financial \u00e2\u2020\u2019 Seller",
        "OSC": "Derivatives dealer \u00e2\u2020\u2019 Financial institution \u00e2\u2020\u2019 Seller",
        "FINMA": "CCP \u00e2\u2020\u2019 FC \u00e2\u2020\u2019 Non-small \u00e2\u2020\u2019 Seller"
      },
      "thresholdExemptions": {
        "ASIC": "Below AUD $5B exempt if counterparty above reports",
        "Israel": "Below USD $15M average daily exempt",
        "FINMA": "NFC- vs NFC- exempt"
      }
    }
  },
  "jurisdictionMap": {
    "jurisdictions": {
      "CFTC": {
        "name": "CFTC (United States)",
        "regulator": "Commodity Futures Trading Commission",
        "countries": [
          "United States"
        ],
        "color": "#1e40af",
        "coordinates": {
          "lat": 38.9072,
          "lng": -77.0369
        }
      },
      "ESMA": {
        "name": "ESMA (European Union)",
        "regulator": "European Securities and Markets Authority",
        "countries": [
          "Austria",
          "Belgium",
          "Bulgaria",
          "Croatia",
          "Cyprus",
          "Czech Republic",
          "Denmark",
          "Estonia",
          "Finland",
          "France",
          "Germany",
          "Greece",
          "Hungary",
          "Ireland",
          "Italy",
          "Latvia",
          "Lithuania",
          "Luxembourg",
          "Malta",
          "Netherlands",
          "Poland",
          "Portugal",
          "Romania",
          "Slovakia",
          "Slovenia",
          "Spain",
          "Sweden"
        ],
        "color": "#0891b2",
        "coordinates": {
          "lat": 48.8566,
          "lng": 2.3522
        }
      },
      "HKMA": {
        "name": "HKMA (Hong Kong)",
        "regulator": "Hong Kong Monetary Authority",
        "countries": [
          "Hong Kong"
        ],
        "color": "#059669",
        "coordinates": {
          "lat": 22.3193,
          "lng": 114.1694
        }
      },
      "ASIC": {
        "name": "ASIC (Australia)",
        "regulator": "Australian Securities and Investments Commission",
        "countries": [
          "Australia"
        ],
        "color": "#dc2626",
        "coordinates": {
          "lat": -35.2809,
          "lng": 149.13
        }
      },
      "MAS": {
        "name": "MAS (Singapore)",
        "regulator": "Monetary Authority of Singapore",
        "countries": [
          "Singapore"
        ],
        "color": "#7c3aed",
        "coordinates": {
          "lat": 1.3521,
          "lng": 103.8198
        }
      },
      "JFSA": {
        "name": "JFSA (Japan)",
        "regulator": "Japan Financial Services Agency",
        "countries": [
          "Japan"
        ],
        "color": "#ea580c",
        "coordinates": {
          "lat": 35.6762,
          "lng": 139.6503
        }
      },
      "OSC": {
        "name": "OSC (Canada)",
        "regulator": "Ontario Securities Commission / CSA",
        "countries": [
          "Canada"
        ],
        "color": "#be123c",
        "coordinates": {
          "lat": 45.4215,
          "lng": -75.6972
        }
      },
      "FINMA": {
        "name": "FINMA (Switzerland)",
        "regulator": "Swiss Financial Market Supervisory Authority",
        "countries": [
          "Switzerland"
        ],
        "color": "#0d9488",
        "coordinates": {
          "lat": 46.948,
          "lng": 7.4474
        }
      },
      "BOI": {
        "name": "BOI (Israel)",
        "regulator": "Bank of Israel",
        "countries": [
          "Israel"
        ],
        "color": "#4338ca",
        "coordinates": {
          "lat": 31.7683,
          "lng": 35.2137
        }
      }
    }
  },
  "definitions": {
    "productDefinitions": {
      "FX_SPOT": {
        "name": "FX Spot",
        "definition": "A foreign exchange transaction where the parties agree to exchange two currencies at the current market rate for settlement typically within two business days (T+2).",
        "example": "Exchange 1M EUR for USD at 1.0850, settling in 2 days",
        "reportingNotes": "Generally EXEMPT from derivatives reporting in most jurisdictions (CFTC, ESMA, ASIC) but may be reportable in specific regions like Israel (BOI) if ILS is involved."
      },
      "FX_SWAP": {
        "name": "FX Swap",
        "definition": "A foreign exchange swap is a simultaneous purchase and sale of identical amounts of one currency for another with two different value dates (normally spot to forward).",
        "example": "Buy EUR/USD spot at 1.1000, sell EUR/USD 1-month forward at 1.1050",
        "reportingNotes": "Generally reportable unless both legs settle within spot window (varies by jurisdiction: T+2 or T+3)"
      },
      "FX_FORWARD": {
        "name": "FX Forward",
        "definition": "An agreement to exchange currencies at a specified future date at a rate agreed upon today.",
        "example": "Agree today to exchange $1M USD for EUR in 3 months at rate 1.1000",
        "reportingNotes": "Reportable if settlement beyond spot date threshold"
      },
      "NDF": {
        "name": "Non-Deliverable Forward (NDF)",
        "definition": "A cash-settled forward contract on a restricted or non-convertible currency, settled in a freely traded currency (usually USD).",
        "example": "3-month USD/CNY NDF settled in USD based on fixing rate",
        "reportingNotes": "ALWAYS reportable - no spot exemption applies to cash-settled derivatives"
      },
      "TOM_NEXT": {
        "name": "Tom-Next Swap",
        "definition": "An overnight FX swap rolling a position from tomorrow (T+1) to the next day (T+2, spot date).",
        "example": "Swap EUR/USD from T+1 to T+2 to avoid taking delivery",
        "reportingNotes": "Treatment varies: CFTC (not reportable post-April 2025), EMIR (not reportable if both legs \u00e2\u2030\u00a4 T+2)"
      },
      "OVERNIGHT_SWAP": {
        "name": "Overnight (O/N) Swap",
        "definition": "An FX swap settling today (T+0) and reversing tomorrow (T+1).",
        "example": "Swap USD for EUR today, reverse tomorrow for overnight funding",
        "reportingNotes": "Generally not reportable (both legs within spot window)"
      },
      "IRS": {
        "name": "Interest Rate Swap (IRS)",
        "definition": "An agreement to exchange interest rate cash flows (typically fixed for floating) based on a notional principal amount.",
        "example": "Pay fixed 3% on $10M, receive 3-month SOFR",
        "reportingNotes": "Reportable in all jurisdictions"
      },
      "CDS": {
        "name": "Credit Default Swap (CDS)",
        "definition": "A derivative contract where the buyer pays periodic premiums in exchange for protection against credit events (default, bankruptcy) on a reference entity.",
        "example": "Buy protection on $5M of XYZ Corp bonds, pay 200bps annually",
        "reportingNotes": "Reportable in all jurisdictions, subject to clearing mandates in some"
      },
      "EQUITY_SWAP": {
        "name": "Equity Swap",
        "definition": "An agreement to exchange cash flows based on the return of an equity index or single stock versus a floating or fixed rate.",
        "example": "Receive S&P 500 total return, pay SOFR + 50bps on $10M notional",
        "reportingNotes": "Reportable in most jurisdictions"
      },
      "COMMODITY_SWAP": {
        "name": "Commodity Swap",
        "definition": "An agreement to exchange cash flows based on commodity prices (e.g., oil, gold) versus a fixed or floating price.",
        "example": "Receive WTI crude oil spot price, pay fixed $70/barrel on 1,000 barrels/month",
        "reportingNotes": "Reportable, especially under CFTC jurisdiction"
      }
    },
    "attributeDefinitions": {
      "UTI": {
        "name": "Unique Transaction Identifier (UTI)",
        "definition": "A globally unique code that identifies a derivatives transaction, generated by the reporting counterparty or a third party.",
        "format": "52 alphanumeric characters (ISO 23897)",
        "example": "O2RNE8IBXP4R0TD8PU41202203011234567890ABCDEFGHIJKLM",
        "importance": "Critical for transaction pairing and lifecycle tracking across jurisdictions"
      },
      "UPI": {
        "name": "Unique Product Identifier (UPI)",
        "definition": "A standardized code that identifies the product type of a derivative, maintained by ANNA-DSB.",
        "format": "12 alphanumeric characters",
        "example": "UPIXXXSWPFXU",
        "importance": "Enables product-level aggregation and analysis across markets"
      },
      "LEI": {
        "name": "Legal Entity Identifier (LEI)",
        "definition": "A 20-character alphanumeric code that uniquely identifies legally distinct entities engaged in financial transactions.",
        "format": "20 alphanumeric characters (ISO 17442)",
        "example": "549300ABCDEFGHIJKL12",
        "importance": "Mandatory for counterparty identification in all jurisdictions"
      },
      "NOTIONAL": {
        "name": "Notional Amount",
        "definition": "The nominal or face amount used to calculate payments on a derivative contract. Not exchanged except in certain products.",
        "format": "Numeric with currency code",
        "example": "10000000 USD",
        "importance": "Key metric for exposure calculation and regulatory thresholds"
      },
      "EXECUTION_TIMESTAMP": {
        "name": "Execution Timestamp",
        "definition": "The date and time when the parties agreed to the terms of the derivative transaction.",
        "format": "ISO 8601 (YYYY-MM-DDTHH:MM:SSZ)",
        "example": "2024-03-15T14:30:00Z",
        "importance": "Determines reporting deadline (T+1, T+2, etc.)"
      },
      "MATURITY_DATE": {
        "name": "Maturity Date",
        "definition": "The date on which the derivative contract expires or settles.",
        "format": "ISO 8601 (YYYY-MM-DD)",
        "example": "2025-03-15",
        "importance": "Used to classify products (short-dated vs long-dated) and calculate risk metrics"
      },
      "CLEARING_OBLIGATION": {
        "name": "Clearing Obligation",
        "definition": "Indicates whether the derivative is subject to mandatory central clearing under applicable regulations.",
        "format": "Boolean or enumeration",
        "example": "true / CLBC (Cleared by CCP)",
        "importance": "Determines reporting party and margin requirements"
      },
      "COLLATERAL": {
        "name": "Collateral",
        "definition": "Assets pledged to secure the obligations under a derivative contract, including initial margin and variation margin.",
        "format": "Varies (amount, currency, type)",
        "example": "Initial Margin: 500000 USD, Variation Margin: 25000 USD",
        "importance": "Required for uncleared swaps under margin rules (CFTC, EMIR, etc.)"
      }
    }
  },
  "reportableEvents": {
    "reportableEventsByJurisdiction": {
      "CFTC": {
        "jurisdiction": "United States - CFTC",
        "events": [
          {
            "event": "New Trade (Execution)",
            "reportingDeadline": "Part 43: As soon as technologically practicable (real-time), Part 45: T+1 by 9am CT",
            "requiredAction": "Report all economic terms, UTI, LEI, execution timestamp",
            "notes": "Part 43 is public dissemination, Part 45 is regulatory reporting to SDR"
          },
          {
            "event": "Modification (Amendment)",
            "reportingDeadline": "T+1 by 9am CT",
            "requiredAction": "Report modified fields with event type 'MODI', maintain original UTI",
            "notes": "Includes notional changes, rate resets, maturity extensions"
          },
          {
            "event": "Termination (Full or Partial)",
            "reportingDeadline": "T+1 by 9am CT",
            "requiredAction": "Report event type 'ETRM' (early termination) or 'PTRL' (partial termination)",
            "notes": "Include termination date, remaining notional if partial"
          },
          {
            "event": "Valuation Update",
            "reportingDeadline": "Daily by T+1",
            "requiredAction": "Report mark-to-market value, collateral posted/received",
            "notes": "Required for uncleared swaps under margin rules"
          },
          {
            "event": "Clearing",
            "reportingDeadline": "T+1 by 9am CT",
            "requiredAction": "Report clearing timestamp, CCP LEI, clearing member LEI",
            "notes": "Original bilateral swap is terminated, two new swaps created with CCP"
          },
          {
            "event": "Allocation",
            "reportingDeadline": "T+1 by 9am CT",
            "requiredAction": "Report allocation indicator, link to block trade via UTI",
            "notes": "Block trade and allocations reported separately with linkage"
          },
          {
            "event": "Compression",
            "reportingDeadline": "T+1 by 9am CT",
            "requiredAction": "Terminate old swaps, report new compressed swap",
            "notes": "Portfolio compression to reduce notional outstanding"
          },
          {
            "event": "Error Correction",
            "reportingDeadline": "As soon as technologically practicable",
            "requiredAction": "Report corrected data with event type 'EROR'",
            "notes": "Must correct errors promptly upon discovery"
          }
        ]
      },
      "ESMA": {
        "jurisdiction": "European Union - ESMA/EMIR",
        "events": [
          {
            "event": "New Trade (Execution)",
            "reportingDeadline": "T+1 by end of day",
            "requiredAction": "Report all Table 1 & 2 fields, UTI, LEI, execution timestamp",
            "notes": "EMIR Refit: dual-sided reporting, both counterparties report"
          },
          {
            "event": "Modification",
            "reportingDeadline": "T+1 by end of day",
            "requiredAction": "Report action type 'MODI', update modified fields",
            "notes": "Lifecycle events include novations, compressions, amendments"
          },
          {
            "event": "Termination",
            "reportingDeadline": "T+1 by end of day",
            "requiredAction": "Report action type 'ETRM', termination date",
            "notes": "Includes early termination and maturity"
          },
          {
            "event": "Valuation Update",
            "reportingDeadline": "Daily (T+1 for uncleared, quarterly for cleared)",
            "requiredAction": "Report mark-to-market or mark-to-model valuation",
            "notes": "Valuation methodology must be consistent"
          },
          {
            "event": "Collateral Update",
            "reportingDeadline": "Daily for uncleared swaps",
            "requiredAction": "Report initial margin, variation margin posted/received",
            "notes": "Required under EMIR margin rules (RTS 2016/2251)"
          },
          {
            "event": "Clearing",
            "reportingDeadline": "T+1 by end of day",
            "requiredAction": "Report CCP LEI, clearing timestamp, clearing member",
            "notes": "Original trade terminated, new trades with CCP created"
          },
          {
            "event": "Novation",
            "reportingDeadline": "T+1 by end of day",
            "requiredAction": "Terminate old contract, report new contract with new counterparty",
            "notes": "Common in portfolio transfers"
          },
          {
            "event": "Error Correction",
            "reportingDeadline": "Without delay",
            "requiredAction": "Report action type 'EROR', correct all affected fields",
            "notes": "Must be corrected as soon as error is identified"
          }
        ]
      },
      "HKMA": {
        "jurisdiction": "Hong Kong - HKMA",
        "events": [
          {
            "event": "New Trade",
            "reportingDeadline": "T+2 by end of day (T+1 post-Sept 2025 Rewrite)",
            "requiredAction": "Report to HKTR, ISO 20022 XML format",
            "notes": "Reporting deadline reduced to T+1 under Phase 3 Rewrite"
          },
          {
            "event": "Modification",
            "reportingDeadline": "T+2 (T+1 post-Sept 2025)",
            "requiredAction": "Report lifecycle event with event type, updated fields",
            "notes": "Includes amendments, novations, compressions"
          },
          {
            "event": "Termination",
            "reportingDeadline": "T+2 (T+1 post-Sept 2025)",
            "requiredAction": "Report termination event, final valuation",
            "notes": "Early termination or maturity"
          },
          {
            "event": "Valuation Update",
            "reportingDeadline": "Daily",
            "requiredAction": "Report mark-to-market value",
            "notes": "Required for outstanding positions"
          },
          {
            "event": "Error Correction",
            "reportingDeadline": "As soon as practicable",
            "requiredAction": "Submit corrected report",
            "notes": "Errors must be corrected promptly"
          }
        ]
      },
      "ASIC": {
        "jurisdiction": "Australia - ASIC",
        "events": [
          {
            "event": "New Trade",
            "reportingDeadline": "T+2 by end of day",
            "requiredAction": "Report to ASIC-licensed TR, ISO 20022 XML",
            "notes": "Single-sided reporting (hierarchy determines reporter)"
          },
          {
            "event": "Modification",
            "reportingDeadline": "T+2",
            "requiredAction": "Report lifecycle event, updated terms",
            "notes": "Includes amendments, novations"
          },
          {
            "event": "Termination",
            "reportingDeadline": "T+2",
            "requiredAction": "Report termination event",
            "notes": "Early termination or maturity"
          },
          {
            "event": "Valuation Update",
            "reportingDeadline": "Daily",
            "requiredAction": "Report current valuation",
            "notes": "Mark-to-market or mark-to-model"
          },
          {
            "event": "Position Reporting",
            "reportingDeadline": "Daily",
            "requiredAction": "Report outstanding positions",
            "notes": "Snapshot of all open derivatives"
          }
        ]
      },
      "MAS": {
        "jurisdiction": "Singapore - MAS",
        "events": [
          {
            "event": "New Trade",
            "reportingDeadline": "T+2 by end of day",
            "requiredAction": "Report to MAS-approved TR, ISO 20022 XML, UTI/UPI mandatory",
            "notes": "Single-sided reporting based on hierarchy"
          },
          {
            "event": "Modification",
            "reportingDeadline": "T+2",
            "requiredAction": "Report lifecycle event type, modified fields",
            "notes": "Amendments, novations, compressions"
          },
          {
            "event": "Termination",
            "reportingDeadline": "T+2",
            "requiredAction": "Report termination, final settlement",
            "notes": "Includes early termination and maturity"
          },
          {
            "event": "Valuation Update",
            "reportingDeadline": "Daily",
            "requiredAction": "Report mark-to-market value",
            "notes": "Required for risk monitoring"
          },
          {
            "event": "Error Correction",
            "reportingDeadline": "As soon as practicable",
            "requiredAction": "Submit corrected report",
            "notes": "Errors must be rectified promptly"
          }
        ]
      },
      "JFSA": {
        "jurisdiction": "Japan - JFSA",
        "events": [
          {
            "event": "New Trade",
            "reportingDeadline": "T+1 by end of day",
            "requiredAction": "Dual-sided reporting, ISO 20022 XML, 139 fields",
            "notes": "Both counterparties must report"
          },
          {
            "event": "Modification",
            "reportingDeadline": "T+1",
            "requiredAction": "Report lifecycle event, updated terms",
            "notes": "Amendments, novations, compressions"
          },
          {
            "event": "Termination",
            "reportingDeadline": "T+1",
            "requiredAction": "Report termination event",
            "notes": "Early termination or maturity"
          },
          {
            "event": "Valuation Update",
            "reportingDeadline": "Daily",
            "requiredAction": "Report current valuation",
            "notes": "Mark-to-market required"
          },
          {
            "event": "Collateral Update",
            "reportingDeadline": "Daily",
            "requiredAction": "Report margin posted/received",
            "notes": "Initial and variation margin"
          }
        ]
      },
      "OSC": {
        "jurisdiction": "Canada - OSC/CSA",
        "events": [
          {
            "event": "New Trade",
            "reportingDeadline": "T+2 by end of day (T+1 post-July 2025 Rewrite)",
            "requiredAction": "Single-sided reporting, ISO 20022 XML, UTI/UPI mandatory",
            "notes": "Hierarchy determines reporting party"
          },
          {
            "event": "Modification",
            "reportingDeadline": "T+2 (T+1 post-July 2025)",
            "requiredAction": "Report lifecycle event, updated fields",
            "notes": "Amendments, novations"
          },
          {
            "event": "Termination",
            "reportingDeadline": "T+2 (T+1 post-July 2025)",
            "requiredAction": "Report termination event",
            "notes": "Early termination or maturity"
          },
          {
            "event": "Valuation Update",
            "reportingDeadline": "Daily",
            "requiredAction": "Report mark-to-market value",
            "notes": "Required for outstanding positions"
          },
          {
            "event": "Error Correction",
            "reportingDeadline": "As soon as practicable",
            "requiredAction": "Submit corrected report",
            "notes": "Errors must be corrected promptly"
          }
        ]
      },
      "FINMA": {
        "jurisdiction": "Switzerland - FINMA/FMIA",
        "events": [
          {
            "event": "New Trade",
            "reportingDeadline": "T+1 by end of day",
            "requiredAction": "One-sided reporting (cascade determines), ISO 20022 XML",
            "notes": "Reporting obligation follows cascade hierarchy"
          },
          {
            "event": "Modification",
            "reportingDeadline": "T+1",
            "requiredAction": "Report lifecycle event, updated terms",
            "notes": "Amendments, novations, compressions"
          },
          {
            "event": "Termination",
            "reportingDeadline": "T+1",
            "requiredAction": "Report termination event",
            "notes": "Early termination or maturity"
          },
          {
            "event": "Valuation Update",
            "reportingDeadline": "Daily (for non-small counterparties)",
            "requiredAction": "Report current valuation",
            "notes": "Small counterparties exempt from daily valuation"
          },
          {
            "event": "Error Correction",
            "reportingDeadline": "Without delay",
            "requiredAction": "Submit corrected report",
            "notes": "Errors must be rectified as soon as identified"
          }
        ]
      },
      "BOI": {
        "jurisdiction": "Israel - Bank of Israel",
        "events": [
          {
            "event": "New Trade",
            "reportingDeadline": "T+1 daily + monthly summary",
            "requiredAction": "Report if ILS-denominated and notional \u00e2\u2030\u00a5 $15M",
            "notes": "Unique: Israel reports FX spots if ILS involved"
          },
          {
            "event": "Modification",
            "reportingDeadline": "T+1 + monthly",
            "requiredAction": "Report updated terms",
            "notes": "Amendments, novations"
          },
          {
            "event": "Termination",
            "reportingDeadline": "T+1 + monthly",
            "requiredAction": "Report termination",
            "notes": "Early termination or maturity"
          },
          {
            "event": "Monthly Summary",
            "reportingDeadline": "Monthly by 15th of following month",
            "requiredAction": "Aggregate report of all ILS derivatives activity",
            "notes": "Comprehensive monthly reporting required"
          }
        ]
      }
    }
  }
};