// Generated from the rendered design HTML (Reports page, all tabs).
export type ReportTab = { id: string; t: string; h: string; chartTitle: string; cards: { t: string; v: string; s: string }[]; bars: { l: string; v: number; label: string }[]; head: { t: string; right: boolean }[]; rows: string[][] };

export const REPORT_TABS: ReportTab[] = [
 {
  "id": "revenue",
  "t": "Revenue",
  "h": "Revenue report",
  "chartTitle": "Net sales by month",
  "cards": [
   {
    "t": "Gross sales",
    "v": "₹84.16 L",
    "s": "Last 12 months"
   },
   {
    "t": "Discounts",
    "v": "−₹5.51 L",
    "s": "6.5% of gross"
   },
   {
    "t": "Refunds",
    "v": "−₹2.20 L",
    "s": "2.8% of net"
   },
   {
    "t": "Net sales",
    "v": "₹76.45 L",
    "s": "After discounts & refunds"
   }
  ],
  "bars": [
   {
    "l": "Dec",
    "v": 589000,
    "label": "₹5.89 L"
   },
   {
    "l": "Jan ’26",
    "v": 571000,
    "label": "₹5.71 L"
   },
   {
    "l": "Feb",
    "v": 522000,
    "label": "₹5.22 L"
   },
   {
    "l": "Mar",
    "v": 739000,
    "label": "₹7.39 L"
   },
   {
    "l": "Apr",
    "v": 616000,
    "label": "₹6.16 L"
   },
   {
    "l": "May",
    "v": 694000,
    "label": "₹6.94 L"
   },
   {
    "l": "Jun",
    "v": 584000,
    "label": "₹5.84 L"
   },
   {
    "l": "Jul",
    "v": 643000,
    "label": "₹6.43 L"
   },
   {
    "l": "Aug",
    "v": 773000,
    "label": "₹7.73 L"
   },
   {
    "l": "Sep",
    "v": 856000,
    "label": "₹8.56 L"
   },
   {
    "l": "Oct",
    "v": 1018000,
    "label": "₹10.18 L"
   },
   {
    "l": "Nov",
    "v": 41600,
    "label": "₹41.6k"
   }
  ],
  "head": [
   {
    "t": "Month",
    "right": false
   },
   {
    "t": "Orders",
    "right": true
   },
   {
    "t": "Gross",
    "right": true
   },
   {
    "t": "Discounts",
    "right": true
   },
   {
    "t": "Refunds",
    "right": true
   },
   {
    "t": "Net Sales",
    "right": true
   }
  ],
  "rows": [
   [
    "Nov 2026",
    "20",
    "₹45,817",
    "−₹2,997",
    "−₹1,199",
    "₹41,621"
   ],
   [
    "Oct 2026",
    "460",
    "₹11,20,290",
    "−₹73,290",
    "−₹29,316",
    "₹10,17,684"
   ],
   [
    "Sep 2026",
    "395",
    "₹9,42,120",
    "−₹61,634",
    "−₹24,654",
    "₹8,55,833"
   ],
   [
    "Aug 2026",
    "350",
    "₹8,51,019",
    "−₹55,674",
    "−₹22,270",
    "₹7,73,075"
   ],
   [
    "Jul 2026",
    "296",
    "₹7,07,418",
    "−₹46,280",
    "−₹18,512",
    "₹6,42,627"
   ],
   [
    "Jun 2026",
    "266",
    "₹6,43,277",
    "−₹42,084",
    "−₹16,833",
    "₹5,84,360"
   ],
   [
    "May 2026",
    "323",
    "₹7,63,561",
    "−₹49,953",
    "−₹19,981",
    "₹6,93,628"
   ],
   [
    "Apr 2026",
    "291",
    "₹6,77,871",
    "−₹44,347",
    "−₹17,739",
    "₹6,15,786"
   ],
   [
    "Mar 2026",
    "345",
    "₹8,13,472",
    "−₹53,218",
    "−₹21,287",
    "₹7,38,967"
   ],
   [
    "Feb 2026",
    "244",
    "₹5,74,429",
    "−₹37,579",
    "−₹15,032",
    "₹5,21,818"
   ],
   [
    "Jan 2026",
    "269",
    "₹6,28,537",
    "−₹41,119",
    "−₹16,448",
    "₹5,70,970"
   ],
   [
    "Dec 2025",
    "283",
    "₹6,48,175",
    "−₹42,404",
    "−₹16,962",
    "₹5,88,810"
   ]
  ]
 },
 {
  "id": "sales",
  "t": "Sales",
  "h": "Sales report",
  "chartTitle": "Orders by month",
  "cards": [
   {
    "t": "Orders",
    "v": "3,542",
    "s": "Last 12 months"
   },
   {
    "t": "Units sold",
    "v": "4,782",
    "s": "1.35 per order"
   },
   {
    "t": "Average order value",
    "v": "₹2,221",
    "s": ""
   },
   {
    "t": "Best month",
    "v": "Oct 2026",
    "s": "₹10.47 L"
   }
  ],
  "bars": [
   {
    "l": "Dec",
    "v": 283,
    "label": "283"
   },
   {
    "l": "Jan ’26",
    "v": 269,
    "label": "269"
   },
   {
    "l": "Feb",
    "v": 244,
    "label": "244"
   },
   {
    "l": "Mar",
    "v": 345,
    "label": "345"
   },
   {
    "l": "Apr",
    "v": 291,
    "label": "291"
   },
   {
    "l": "May",
    "v": 323,
    "label": "323"
   },
   {
    "l": "Jun",
    "v": 266,
    "label": "266"
   },
   {
    "l": "Jul",
    "v": 296,
    "label": "296"
   },
   {
    "l": "Aug",
    "v": 350,
    "label": "350"
   },
   {
    "l": "Sep",
    "v": 395,
    "label": "395"
   },
   {
    "l": "Oct",
    "v": 460,
    "label": "460"
   },
   {
    "l": "Nov",
    "v": 20,
    "label": "20"
   }
  ],
  "head": [
   {
    "t": "Month",
    "right": false
   },
   {
    "t": "Orders",
    "right": true
   },
   {
    "t": "Units",
    "right": true
   },
   {
    "t": "Revenue",
    "right": true
   },
   {
    "t": "Aov",
    "right": true
   }
  ],
  "rows": [
   [
    "Nov 2026",
    "20",
    "27",
    "₹42,820",
    "₹2,141"
   ],
   [
    "Oct 2026",
    "460",
    "621",
    "₹10,47,000",
    "₹2,276"
   ],
   [
    "Sep 2026",
    "395",
    "533",
    "₹8,80,486",
    "₹2,229"
   ],
   [
    "Aug 2026",
    "350",
    "473",
    "₹7,95,345",
    "₹2,272"
   ],
   [
    "Jul 2026",
    "296",
    "400",
    "₹6,61,139",
    "₹2,234"
   ],
   [
    "Jun 2026",
    "266",
    "359",
    "₹6,01,193",
    "₹2,260"
   ],
   [
    "May 2026",
    "323",
    "436",
    "₹7,13,609",
    "₹2,209"
   ],
   [
    "Apr 2026",
    "291",
    "393",
    "₹6,33,524",
    "₹2,177"
   ],
   [
    "Mar 2026",
    "345",
    "466",
    "₹7,60,254",
    "₹2,204"
   ],
   [
    "Feb 2026",
    "244",
    "329",
    "₹5,36,850",
    "₹2,200"
   ],
   [
    "Jan 2026",
    "269",
    "363",
    "₹5,87,417",
    "₹2,184"
   ],
   [
    "Dec 2025",
    "283",
    "382",
    "₹6,05,771",
    "₹2,141"
   ]
  ]
 },
 {
  "id": "products",
  "t": "Products",
  "h": "Products report",
  "chartTitle": "Revenue by product (top 8)",
  "cards": [
   {
    "t": "Products on sale",
    "v": "11",
    "s": ""
   },
   {
    "t": "Best seller",
    "v": "Bad Influence Tee",
    "s": "909 units"
   },
   {
    "t": "Units sold",
    "v": "4,782",
    "s": "Last 12 months"
   },
   {
    "t": "Average margin",
    "v": "65%",
    "s": "Before shipping & fees"
   }
  ],
  "bars": [
   {
    "l": "Bad",
    "v": 1635000,
    "label": "₹16.35 L"
   },
   {
    "l": "Good",
    "v": 1300000,
    "label": "₹13.00 L"
   },
   {
    "l": "Patron",
    "v": 1147000,
    "label": "₹11.47 L"
   },
   {
    "l": "Confession",
    "v": 1072000,
    "label": "₹10.72 L"
   },
   {
    "l": "Penance",
    "v": 938000,
    "label": "₹9.38 L"
   },
   {
    "l": "Afterlife",
    "v": 817000,
    "label": "₹8.17 L"
   },
   {
    "l": "Altar",
    "v": 631000,
    "label": "₹6.31 L"
   },
   {
    "l": "Halo",
    "v": 287000,
    "label": "₹2.87 L"
   }
  ],
  "head": [
   {
    "t": "Product",
    "right": false
   },
   {
    "t": "Category",
    "right": false
   },
   {
    "t": "Units",
    "right": true
   },
   {
    "t": "Revenue",
    "right": true
   },
   {
    "t": "Margin",
    "right": true
   },
   {
    "t": "In Stock",
    "right": true
   }
  ],
  "rows": [
   [
    "Bad Influence Tee",
    "T-shirts",
    "909",
    "₹16,35,291",
    "64%",
    "63"
   ],
   [
    "Good Intentions Tee",
    "T-shirts",
    "765",
    "₹12,99,735",
    "65%",
    "55"
   ],
   [
    "Patron of Nothing Tee",
    "T-shirts",
    "574",
    "₹11,47,426",
    "64%",
    "16"
   ],
   [
    "Confession Hoodie",
    "Hoodies",
    "383",
    "₹10,72,017",
    "55%",
    "17"
   ],
   [
    "Penance Crewneck",
    "Sweatshirts",
    "335",
    "₹9,37,665",
    "62%",
    "30"
   ],
   [
    "Afterlife Long Sleeve",
    "Long sleeves",
    "430",
    "₹8,16,570",
    "63%",
    "34"
   ],
   [
    "Altar Tee",
    "T-shirts",
    "526",
    "₹6,30,674",
    "57%",
    "69"
   ],
   [
    "Halo Cap",
    "Accessories",
    "287",
    "₹2,86,713",
    "69%",
    "42"
   ],
   [
    "Vow Shorts",
    "Bottoms",
    "143",
    "₹2,28,657",
    "65%",
    "25"
   ],
   [
    "Relic Tote",
    "Accessories",
    "143",
    "₹1,28,557",
    "71%",
    "35"
   ],
   [
    "Sinner Socks (2-pack)",
    "Accessories",
    "143",
    "₹78,507",
    "74%",
    "8"
   ],
   [
    "Martyr Beanie",
    "Accessories",
    "48",
    "₹38,352",
    "71%",
    "0"
   ]
  ]
 },
 {
  "id": "categories",
  "t": "Categories",
  "h": "Categories report",
  "chartTitle": "Revenue by category",
  "cards": [
   {
    "t": "Categories",
    "v": "6",
    "s": "Visible on storefront"
   },
   {
    "t": "Top category",
    "v": "T-shirts",
    "s": "47% of revenue"
   },
   {
    "t": "Fastest growing",
    "v": "Hoodies",
    "s": "↑ 34% vs last year"
   },
   {
    "t": "Smallest",
    "v": "Bottoms",
    "s": "4% of revenue"
   }
  ],
  "bars": [
   {
    "l": "T-shirts",
    "v": 3697000,
    "label": "₹36.97 L"
   },
   {
    "l": "Hoodies",
    "v": 1416000,
    "label": "₹14.16 L"
   },
   {
    "l": "Long sleeves",
    "v": 944000,
    "label": "₹9.44 L"
   },
   {
    "l": "Sweatshirts",
    "v": 787000,
    "label": "₹7.87 L"
   },
   {
    "l": "Accessories",
    "v": 708000,
    "label": "₹7.08 L"
   },
   {
    "l": "Bottoms",
    "v": 315000,
    "label": "₹3.15 L"
   }
  ],
  "head": [
   {
    "t": "Category",
    "right": false
   },
   {
    "t": "Products",
    "right": true
   },
   {
    "t": "Units",
    "right": true
   },
   {
    "t": "Revenue",
    "right": true
   },
   {
    "t": "Share",
    "right": true
   }
  ],
  "rows": [
   [
    "T-shirts",
    "4",
    "2,248",
    "₹36,96,742",
    "47%"
   ],
   [
    "Hoodies",
    "1",
    "861",
    "₹14,15,773",
    "18%"
   ],
   [
    "Long sleeves",
    "1",
    "574",
    "₹9,43,849",
    "12%"
   ],
   [
    "Sweatshirts",
    "1",
    "478",
    "₹7,86,541",
    "10%"
   ],
   [
    "Accessories",
    "4",
    "430",
    "₹7,07,887",
    "9%"
   ],
   [
    "Bottoms",
    "1",
    "191",
    "₹3,14,616",
    "4%"
   ]
  ]
 },
 {
  "id": "customers",
  "t": "Customers",
  "h": "Customers report",
  "chartTitle": "New customers by month",
  "cards": [
   {
    "t": "Total customers",
    "v": "1,286",
    "s": ""
   },
   {
    "t": "New (last 12 months)",
    "v": "1,098",
    "s": "First-time buyers"
   },
   {
    "t": "Returning rate",
    "v": "38%",
    "s": "Bought 2+ times"
   },
   {
    "t": "90-day retention",
    "v": "24%",
    "s": "Came back within 90 days"
   }
  ],
  "bars": [
   {
    "l": "Dec",
    "v": 88,
    "label": "88"
   },
   {
    "l": "Jan ’26",
    "v": 83,
    "label": "83"
   },
   {
    "l": "Feb",
    "v": 76,
    "label": "76"
   },
   {
    "l": "Mar",
    "v": 107,
    "label": "107"
   },
   {
    "l": "Apr",
    "v": 90,
    "label": "90"
   },
   {
    "l": "May",
    "v": 100,
    "label": "100"
   },
   {
    "l": "Jun",
    "v": 82,
    "label": "82"
   },
   {
    "l": "Jul",
    "v": 92,
    "label": "92"
   },
   {
    "l": "Aug",
    "v": 109,
    "label": "109"
   },
   {
    "l": "Sep",
    "v": 122,
    "label": "122"
   },
   {
    "l": "Oct",
    "v": 143,
    "label": "143"
   },
   {
    "l": "Nov",
    "v": 6,
    "label": "6"
   }
  ],
  "head": [
   {
    "t": "Month",
    "right": false
   },
   {
    "t": "New Customers",
    "right": true
   },
   {
    "t": "Repeat Orders",
    "right": true
   },
   {
    "t": "Repeat Share",
    "right": true
   }
  ],
  "rows": [
   [
    "Nov 2026",
    "6",
    "14",
    "70%"
   ],
   [
    "Oct 2026",
    "143",
    "317",
    "69%"
   ],
   [
    "Sep 2026",
    "122",
    "273",
    "69%"
   ],
   [
    "Aug 2026",
    "109",
    "241",
    "69%"
   ],
   [
    "Jul 2026",
    "92",
    "204",
    "69%"
   ],
   [
    "Jun 2026",
    "82",
    "184",
    "69%"
   ],
   [
    "May 2026",
    "100",
    "223",
    "69%"
   ],
   [
    "Apr 2026",
    "90",
    "201",
    "69%"
   ],
   [
    "Mar 2026",
    "107",
    "238",
    "69%"
   ],
   [
    "Feb 2026",
    "76",
    "168",
    "69%"
   ],
   [
    "Jan 2026",
    "83",
    "186",
    "69%"
   ],
   [
    "Dec 2025",
    "88",
    "195",
    "69%"
   ]
  ]
 },
 {
  "id": "inventory",
  "t": "Inventory",
  "h": "Inventory report",
  "chartTitle": "Units in stock by category",
  "cards": [
   {
    "t": "Units in stock",
    "v": "394",
    "s": ""
   },
   {
    "t": "Value at cost",
    "v": "₹2.34 L",
    "s": ""
   },
   {
    "t": "Low-stock variants",
    "v": "17",
    "s": ""
   },
   {
    "t": "Out of stock",
    "v": "5",
    "s": "variants"
   }
  ],
  "bars": [
   {
    "l": "T-shirts",
    "v": 203,
    "label": "203"
   },
   {
    "l": "Long sleeves",
    "v": 34,
    "label": "34"
   },
   {
    "l": "Hoodies",
    "v": 17,
    "label": "17"
   },
   {
    "l": "Sweatshirts",
    "v": 30,
    "label": "30"
   },
   {
    "l": "Bottoms",
    "v": 25,
    "label": "25"
   },
   {
    "l": "Accessories",
    "v": 85,
    "label": "85"
   }
  ],
  "head": [
   {
    "t": "Product",
    "right": false
   },
   {
    "t": "On Hand",
    "right": true
   },
   {
    "t": "Value At Cost",
    "right": true
   },
   {
    "t": "Sold (12 Mo.)",
    "right": true
   },
   {
    "t": "Weeks Of Cover",
    "right": true
   }
  ],
  "rows": [
   [
    "Bad Influence Tee",
    "63",
    "₹40,320",
    "909",
    "3.6"
   ],
   [
    "Good Intentions Tee",
    "55",
    "₹32,450",
    "765",
    "3.7"
   ],
   [
    "Patron of Nothing Tee",
    "16",
    "₹11,520",
    "574",
    "1.4"
   ],
   [
    "Afterlife Long Sleeve",
    "34",
    "₹23,800",
    "430",
    "4.1"
   ],
   [
    "Confession Hoodie",
    "17",
    "₹21,250",
    "383",
    "2.3"
   ],
   [
    "Altar Tee",
    "69",
    "₹35,880",
    "526",
    "6.8"
   ],
   [
    "Penance Crewneck",
    "30",
    "₹31,500",
    "335",
    "4.7"
   ],
   [
    "Halo Cap",
    "42",
    "₹13,020",
    "287",
    "7.6"
   ],
   [
    "Sinner Socks (2-pack)",
    "8",
    "₹1,120",
    "143",
    "2.9"
   ],
   [
    "Martyr Beanie",
    "0",
    "₹0",
    "48",
    "0.0"
   ],
   [
    "Relic Tote",
    "35",
    "₹9,100",
    "143",
    "12.7"
   ],
   [
    "Vow Shorts",
    "25",
    "₹14,000",
    "143",
    "9.1"
   ]
  ]
 },
 {
  "id": "orders",
  "t": "Orders",
  "h": "Orders report",
  "chartTitle": "Orders by outcome",
  "cards": [
   {
    "t": "Orders",
    "v": "3,542",
    "s": "Last 12 months"
   },
   {
    "t": "Cancellation rate",
    "v": "6.0%",
    "s": "Mostly unpaid COD"
   },
   {
    "t": "Return rate",
    "v": "4.1%",
    "s": "Size swaps lead"
   },
   {
    "t": "Avg. time to ship",
    "v": "1.3 days",
    "s": "Placed → shipped"
   }
  ],
  "bars": [
   {
    "l": "Delivered",
    "v": 2763,
    "label": "2,763"
   },
   {
    "l": "Shipped",
    "v": 248,
    "label": "248"
   },
   {
    "l": "Processing",
    "v": 142,
    "label": "142"
   },
   {
    "l": "Cancelled",
    "v": 213,
    "label": "213"
   },
   {
    "l": "Returned",
    "v": 142,
    "label": "142"
   },
   {
    "l": "Refunded",
    "v": 35,
    "label": "35"
   }
  ],
  "head": [
   {
    "t": "Outcome",
    "right": false
   },
   {
    "t": "Orders",
    "right": true
   },
   {
    "t": "Share",
    "right": true
   }
  ],
  "rows": [
   [
    "Delivered",
    "2,763",
    "78%"
   ],
   [
    "Shipped / in transit",
    "248",
    "7%"
   ],
   [
    "Processing",
    "142",
    "4%"
   ],
   [
    "Cancelled",
    "213",
    "6%"
   ],
   [
    "Returned",
    "142",
    "4%"
   ],
   [
    "Refunded",
    "35",
    "1%"
   ]
  ]
 },
 {
  "id": "payments",
  "t": "Payments",
  "h": "Payments report",
  "chartTitle": "Revenue by payment method",
  "cards": [
   {
    "t": "Collected",
    "v": "₹78.65 L",
    "s": "Last 12 months"
   },
   {
    "t": "Failure rate",
    "v": "3.6%",
    "s": "Across online methods"
   },
   {
    "t": "COD share",
    "v": "14%",
    "s": "Of revenue"
   },
   {
    "t": "Refunded",
    "v": "₹2.20 L",
    "s": ""
   }
  ],
  "bars": [
   {
    "l": "UPI",
    "v": 3618000,
    "label": "₹36.18 L"
   },
   {
    "l": "Card",
    "v": 2124000,
    "label": "₹21.24 L"
   },
   {
    "l": "Cash",
    "v": 1101000,
    "label": "₹11.01 L"
   },
   {
    "l": "Net",
    "v": 551000,
    "label": "₹5.51 L"
   },
   {
    "l": "Wallet",
    "v": 472000,
    "label": "₹4.72 L"
   }
  ],
  "head": [
   {
    "t": "Method",
    "right": false
   },
   {
    "t": "Transactions",
    "right": true
   },
   {
    "t": "Amount",
    "right": true
   },
   {
    "t": "Share",
    "right": true
   },
   {
    "t": "Failure Rate",
    "right": true
   }
  ],
  "rows": [
   [
    "UPI",
    "1,694",
    "₹36,18,088",
    "46%",
    "2.1%"
   ],
   [
    "Card",
    "995",
    "₹21,23,660",
    "27%",
    "4.8%"
   ],
   [
    "Cash on delivery",
    "516",
    "₹11,01,157",
    "14%",
    "9.0%"
   ],
   [
    "Net banking",
    "258",
    "₹5,50,579",
    "7%",
    "3.5%"
   ],
   [
    "Wallet",
    "221",
    "₹4,71,924",
    "6%",
    "1.8%"
   ]
  ]
 }
];
