// Generated from the rendered design HTML. Re-run the extractor to refresh.
import type { ListSpec } from "@/components/list-page";

export const discountsCoupons: ListSpec = {
 "title": "Discounts & coupons",
 "sub": "Codes customers enter at checkout. Percentage, fixed amount and free-shipping discounts, for everything or specific products and categories.",
 "acts": [
  {
   "t": "Create coupon",
   "pri": true,
   "d": "M12 5v14M5 12h14",
   "tip": "Create coupon"
  }
 ],
 "note": "",
 "stats": [
  {
   "t": "Active coupons",
   "v": "5",
   "s": "1 scheduled",
   "sCls": "text-tx2",
   "d": "M19 5L5 19M6.5 9a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM17.5 20a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z",
   "iCls": "bg-prs text-prx"
  },
  {
   "t": "Redemptions",
   "v": "2,415",
   "s": "All time, all codes",
   "sCls": "text-tx2",
   "d": "M20 6L9 17l-5-5",
   "iCls": "bg-oks text-okt"
  },
  {
   "t": "Most used",
   "v": "WELCOME12",
   "s": "893 uses",
   "sCls": "text-tx2",
   "d": "M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z",
   "iCls": "bg-infos text-infot"
  }
 ],
 "ph": "Search codes",
 "filters": [
  {
   "lab": "Type",
   "opts": [
    "Any type",
    "Percentage",
    "Fixed amount",
    "Free shipping"
   ]
  }
 ],
 "count": "coupons",
 "selectable": false,
 "head": [
  {
   "t": "CODE",
   "al": "left",
   "sort": true,
   "dir": ""
  },
  {
   "t": "DISCOUNT",
   "al": "left",
   "sort": true,
   "dir": ""
  },
  {
   "t": "APPLIES TO",
   "al": "left",
   "sort": false,
   "dir": ""
  },
  {
   "t": "USAGE",
   "al": "left",
   "sort": true,
   "dir": ""
  },
  {
   "t": "VALID",
   "al": "left",
   "sort": true,
   "dir": ""
  },
  {
   "t": "STATUS",
   "al": "left",
   "sort": true,
   "dir": ""
  },
  {
   "t": "ACTIONS",
   "al": "right",
   "sort": false,
   "dir": ""
  }
 ],
 "tabs": [
  {
   "t": "All",
   "n": "8",
   "rows": [
    {
     "cells": [
      {
       "al": "left",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "SAINTS10",
           "link": true,
           "cls": "text-prx font-semibold"
          },
          {
           "t": "10% off orders over ₹1,500",
           "link": false,
           "cls": "text-tx2 text-[12.5px]"
          }
         ]
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "10% off",
           "link": false,
           "cls": "text-tx1 font-medium"
          },
          {
           "t": "Min. ₹1,500 · max ₹500",
           "link": false,
           "cls": "text-tx2 text-[12.5px]"
          }
         ]
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "All products",
           "link": false,
           "cls": "text-tx1"
          }
         ]
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "312 / 1,000",
           "link": false,
           "cls": "text-tx1 font-medium"
          },
          {
           "t": "1 per customer",
           "link": false,
           "cls": "text-tx2 text-[12.5px]"
          }
         ]
        },
        {
         "k": "bar",
         "w": "31.2%",
         "cls": "bg-pr"
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "18 Sep – 31 Dec 2026",
           "link": false,
           "cls": "text-tx2"
          }
         ]
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "pill",
         "t": "Active",
         "dot": true,
         "cls": "bg-oks text-okt"
        }
       ]
      },
      {
       "al": "right",
       "parts": [
        {
         "k": "acts",
         "items": [
          {
           "tip": "Edit coupon",
           "d": "M17 3a2.8 2.8 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5z",
           "cls": "text-tx2"
          },
          {
           "tip": "Deactivate",
           "d": "M18 6L6 18M6 6l12 12",
           "cls": "text-tx2"
          },
          {
           "tip": "Delete coupon",
           "d": "M3 6h18M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6M10 11v6M14 11v6M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2",
           "cls": "text-dgt"
          }
         ]
        }
       ]
      }
     ]
    },
    {
     "cells": [
      {
       "al": "left",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "DROP01",
           "link": true,
           "cls": "text-prx font-semibold"
          },
          {
           "t": "₹200 off Drop 01 pieces",
           "link": false,
           "cls": "text-tx2 text-[12.5px]"
          }
         ]
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "₹200 off",
           "link": false,
           "cls": "text-tx1 font-medium"
          },
          {
           "t": "Min. ₹2,000",
           "link": false,
           "cls": "text-tx2 text-[12.5px]"
          }
         ]
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "Collection: Drop 01",
           "link": false,
           "cls": "text-tx1"
          }
         ]
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "188 / 500",
           "link": false,
           "cls": "text-tx1 font-medium"
          },
          {
           "t": "1 per customer",
           "link": false,
           "cls": "text-tx2 text-[12.5px]"
          }
         ]
        },
        {
         "k": "bar",
         "w": "37.6%",
         "cls": "bg-pr"
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "18 Sep – 30 Nov 2026",
           "link": false,
           "cls": "text-tx2"
          }
         ]
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "pill",
         "t": "Active",
         "dot": true,
         "cls": "bg-oks text-okt"
        }
       ]
      },
      {
       "al": "right",
       "parts": [
        {
         "k": "acts",
         "items": [
          {
           "tip": "Edit coupon",
           "d": "M17 3a2.8 2.8 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5z",
           "cls": "text-tx2"
          },
          {
           "tip": "Deactivate",
           "d": "M18 6L6 18M6 6l12 12",
           "cls": "text-tx2"
          },
          {
           "tip": "Delete coupon",
           "d": "M3 6h18M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6M10 11v6M14 11v6M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2",
           "cls": "text-dgt"
          }
         ]
        }
       ]
      }
     ]
    },
    {
     "cells": [
      {
       "al": "left",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "FREESHIP",
           "link": true,
           "cls": "text-prx font-semibold"
          },
          {
           "t": "Free standard shipping",
           "link": false,
           "cls": "text-tx2 text-[12.5px]"
          }
         ]
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "Free shipping",
           "link": false,
           "cls": "text-tx1 font-medium"
          },
          {
           "t": "Min. ₹999",
           "link": false,
           "cls": "text-tx2 text-[12.5px]"
          }
         ]
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "All products",
           "link": false,
           "cls": "text-tx1"
          }
         ]
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "540",
           "link": false,
           "cls": "text-tx1 font-medium"
          },
          {
           "t": "3 per customer",
           "link": false,
           "cls": "text-tx2 text-[12.5px]"
          }
         ]
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "1 Jan – 31 Dec 2026",
           "link": false,
           "cls": "text-tx2"
          }
         ]
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "pill",
         "t": "Active",
         "dot": true,
         "cls": "bg-oks text-okt"
        }
       ]
      },
      {
       "al": "right",
       "parts": [
        {
         "k": "acts",
         "items": [
          {
           "tip": "Edit coupon",
           "d": "M17 3a2.8 2.8 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5z",
           "cls": "text-tx2"
          },
          {
           "tip": "Deactivate",
           "d": "M18 6L6 18M6 6l12 12",
           "cls": "text-tx2"
          },
          {
           "tip": "Delete coupon",
           "d": "M3 6h18M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6M10 11v6M14 11v6M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2",
           "cls": "text-dgt"
          }
         ]
        }
       ]
      }
     ]
    },
    {
     "cells": [
      {
       "al": "left",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "HOODIE15",
           "link": true,
           "cls": "text-prx font-semibold"
          },
          {
           "t": "15% off hoodies",
           "link": false,
           "cls": "text-tx2 text-[12.5px]"
          }
         ]
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "15% off",
           "link": false,
           "cls": "text-tx1 font-medium"
          },
          {
           "t": "No minimum · max ₹750",
           "link": false,
           "cls": "text-tx2 text-[12.5px]"
          }
         ]
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "Category: Hoodies",
           "link": false,
           "cls": "text-tx1"
          }
         ]
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "61 / 200",
           "link": false,
           "cls": "text-tx1 font-medium"
          },
          {
           "t": "1 per customer",
           "link": false,
           "cls": "text-tx2 text-[12.5px]"
          }
         ]
        },
        {
         "k": "bar",
         "w": "30.5%",
         "cls": "bg-pr"
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "15 Oct – 15 Nov 2026",
           "link": false,
           "cls": "text-tx2"
          }
         ]
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "pill",
         "t": "Active",
         "dot": true,
         "cls": "bg-oks text-okt"
        }
       ]
      },
      {
       "al": "right",
       "parts": [
        {
         "k": "acts",
         "items": [
          {
           "tip": "Edit coupon",
           "d": "M17 3a2.8 2.8 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5z",
           "cls": "text-tx2"
          },
          {
           "tip": "Deactivate",
           "d": "M18 6L6 18M6 6l12 12",
           "cls": "text-tx2"
          },
          {
           "tip": "Delete coupon",
           "d": "M3 6h18M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6M10 11v6M14 11v6M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2",
           "cls": "text-dgt"
          }
         ]
        }
       ]
      }
     ]
    },
    {
     "cells": [
      {
       "al": "left",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "WELCOME12",
           "link": true,
           "cls": "text-prx font-semibold"
          },
          {
           "t": "12% off a first order",
           "link": false,
           "cls": "text-tx2 text-[12.5px]"
          }
         ]
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "12% off",
           "link": false,
           "cls": "text-tx1 font-medium"
          },
          {
           "t": "Min. ₹1,000 · max ₹400",
           "link": false,
           "cls": "text-tx2 text-[12.5px]"
          }
         ]
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "First order",
           "link": false,
           "cls": "text-tx1"
          }
         ]
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "893",
           "link": false,
           "cls": "text-tx1 font-medium"
          },
          {
           "t": "1 per customer",
           "link": false,
           "cls": "text-tx2 text-[12.5px]"
          }
         ]
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "1 Jan – no end",
           "link": false,
           "cls": "text-tx2"
          }
         ]
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "pill",
         "t": "Active",
         "dot": true,
         "cls": "bg-oks text-okt"
        }
       ]
      },
      {
       "al": "right",
       "parts": [
        {
         "k": "acts",
         "items": [
          {
           "tip": "Edit coupon",
           "d": "M17 3a2.8 2.8 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5z",
           "cls": "text-tx2"
          },
          {
           "tip": "Deactivate",
           "d": "M18 6L6 18M6 6l12 12",
           "cls": "text-tx2"
          },
          {
           "tip": "Delete coupon",
           "d": "M3 6h18M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6M10 11v6M14 11v6M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2",
           "cls": "text-dgt"
          }
         ]
        }
       ]
      }
     ]
    },
    {
     "cells": [
      {
       "al": "left",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "HALO99",
           "link": true,
           "cls": "text-prx font-semibold"
          },
          {
           "t": "₹99 off the Halo Cap",
           "link": false,
           "cls": "text-tx2 text-[12.5px]"
          }
         ]
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "₹99 off",
           "link": false,
           "cls": "text-tx1 font-medium"
          },
          {
           "t": "No minimum",
           "link": false,
           "cls": "text-tx2 text-[12.5px]"
          }
         ]
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "Product: Halo Cap",
           "link": false,
           "cls": "text-tx1"
          }
         ]
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "44 / 300",
           "link": false,
           "cls": "text-tx1 font-medium"
          },
          {
           "t": "1 per customer",
           "link": false,
           "cls": "text-tx2 text-[12.5px]"
          }
         ]
        },
        {
         "k": "bar",
         "w": "14.6667%",
         "cls": "bg-pr"
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "1 Jun – 31 Dec 2026",
           "link": false,
           "cls": "text-tx2"
          }
         ]
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "pill",
         "t": "Inactive",
         "dot": true,
         "cls": "bg-nts text-ntt"
        }
       ]
      },
      {
       "al": "right",
       "parts": [
        {
         "k": "acts",
         "items": [
          {
           "tip": "Edit coupon",
           "d": "M17 3a2.8 2.8 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5z",
           "cls": "text-tx2"
          },
          {
           "tip": "Activate",
           "d": "M20 6L9 17l-5-5",
           "cls": "text-tx2"
          },
          {
           "tip": "Delete coupon",
           "d": "M3 6h18M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6M10 11v6M14 11v6M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2",
           "cls": "text-dgt"
          }
         ]
        }
       ]
      }
     ]
    },
    {
     "cells": [
      {
       "al": "left",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "DIWALI20",
           "link": true,
           "cls": "text-prx font-semibold"
          },
          {
           "t": "20% off sitewide, Diwali weekend",
           "link": false,
           "cls": "text-tx2 text-[12.5px]"
          }
         ]
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "20% off",
           "link": false,
           "cls": "text-tx1 font-medium"
          },
          {
           "t": "Min. ₹2,500 · max ₹1,000",
           "link": false,
           "cls": "text-tx2 text-[12.5px]"
          }
         ]
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "All products",
           "link": false,
           "cls": "text-tx1"
          }
         ]
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "0 / 1,500",
           "link": false,
           "cls": "text-tx1 font-medium"
          },
          {
           "t": "1 per customer",
           "link": false,
           "cls": "text-tx2 text-[12.5px]"
          }
         ]
        },
        {
         "k": "bar",
         "w": "0%",
         "cls": "bg-pr"
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "6 Nov – 9 Nov 2026",
           "link": false,
           "cls": "text-tx2"
          }
         ]
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "pill",
         "t": "Scheduled",
         "dot": true,
         "cls": "bg-infos text-infot"
        }
       ]
      },
      {
       "al": "right",
       "parts": [
        {
         "k": "acts",
         "items": [
          {
           "tip": "Edit coupon",
           "d": "M17 3a2.8 2.8 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5z",
           "cls": "text-tx2"
          },
          {
           "tip": "Deactivate",
           "d": "M18 6L6 18M6 6l12 12",
           "cls": "text-tx2"
          },
          {
           "tip": "Delete coupon",
           "d": "M3 6h18M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6M10 11v6M14 11v6M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2",
           "cls": "text-dgt"
          }
         ]
        }
       ]
      }
     ]
    },
    {
     "cells": [
      {
       "al": "left",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "FALLEN500",
           "link": true,
           "cls": "text-prx font-semibold"
          },
          {
           "t": "₹500 off orders over ₹3,000",
           "link": false,
           "cls": "text-tx2 text-[12.5px]"
          }
         ]
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "₹500 off",
           "link": false,
           "cls": "text-tx1 font-medium"
          },
          {
           "t": "Min. ₹3,000",
           "link": false,
           "cls": "text-tx2 text-[12.5px]"
          }
         ]
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "All products",
           "link": false,
           "cls": "text-tx1"
          }
         ]
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "377 / 400",
           "link": false,
           "cls": "text-tx1 font-medium"
          },
          {
           "t": "1 per customer",
           "link": false,
           "cls": "text-tx2 text-[12.5px]"
          }
         ]
        },
        {
         "k": "bar",
         "w": "94.25%",
         "cls": "bg-wn"
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "1 Jun – 31 Aug 2026",
           "link": false,
           "cls": "text-tx2"
          }
         ]
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "pill",
         "t": "Expired",
         "dot": true,
         "cls": "bg-nts text-ntt"
        }
       ]
      },
      {
       "al": "right",
       "parts": [
        {
         "k": "acts",
         "items": [
          {
           "tip": "Edit coupon",
           "d": "M17 3a2.8 2.8 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5z",
           "cls": "text-tx2"
          },
          {
           "tip": "Deactivate",
           "d": "M18 6L6 18M6 6l12 12",
           "cls": "text-tx2"
          },
          {
           "tip": "Delete coupon",
           "d": "M3 6h18M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6M10 11v6M14 11v6M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2",
           "cls": "text-dgt"
          }
         ]
        }
       ]
      }
     ]
    }
   ]
  },
  {
   "t": "Active",
   "n": "5",
   "rows": [
    {
     "cells": [
      {
       "al": "left",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "SAINTS10",
           "link": true,
           "cls": "text-prx font-semibold"
          },
          {
           "t": "10% off orders over ₹1,500",
           "link": false,
           "cls": "text-tx2 text-[12.5px]"
          }
         ]
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "10% off",
           "link": false,
           "cls": "text-tx1 font-medium"
          },
          {
           "t": "Min. ₹1,500 · max ₹500",
           "link": false,
           "cls": "text-tx2 text-[12.5px]"
          }
         ]
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "All products",
           "link": false,
           "cls": "text-tx1"
          }
         ]
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "312 / 1,000",
           "link": false,
           "cls": "text-tx1 font-medium"
          },
          {
           "t": "1 per customer",
           "link": false,
           "cls": "text-tx2 text-[12.5px]"
          }
         ]
        },
        {
         "k": "bar",
         "w": "31.2%",
         "cls": "bg-pr"
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "18 Sep – 31 Dec 2026",
           "link": false,
           "cls": "text-tx2"
          }
         ]
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "pill",
         "t": "Active",
         "dot": true,
         "cls": "bg-oks text-okt"
        }
       ]
      },
      {
       "al": "right",
       "parts": [
        {
         "k": "acts",
         "items": [
          {
           "tip": "Edit coupon",
           "d": "M17 3a2.8 2.8 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5z",
           "cls": "text-tx2"
          },
          {
           "tip": "Deactivate",
           "d": "M18 6L6 18M6 6l12 12",
           "cls": "text-tx2"
          },
          {
           "tip": "Delete coupon",
           "d": "M3 6h18M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6M10 11v6M14 11v6M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2",
           "cls": "text-dgt"
          }
         ]
        }
       ]
      }
     ]
    },
    {
     "cells": [
      {
       "al": "left",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "DROP01",
           "link": true,
           "cls": "text-prx font-semibold"
          },
          {
           "t": "₹200 off Drop 01 pieces",
           "link": false,
           "cls": "text-tx2 text-[12.5px]"
          }
         ]
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "₹200 off",
           "link": false,
           "cls": "text-tx1 font-medium"
          },
          {
           "t": "Min. ₹2,000",
           "link": false,
           "cls": "text-tx2 text-[12.5px]"
          }
         ]
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "Collection: Drop 01",
           "link": false,
           "cls": "text-tx1"
          }
         ]
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "188 / 500",
           "link": false,
           "cls": "text-tx1 font-medium"
          },
          {
           "t": "1 per customer",
           "link": false,
           "cls": "text-tx2 text-[12.5px]"
          }
         ]
        },
        {
         "k": "bar",
         "w": "37.6%",
         "cls": "bg-pr"
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "18 Sep – 30 Nov 2026",
           "link": false,
           "cls": "text-tx2"
          }
         ]
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "pill",
         "t": "Active",
         "dot": true,
         "cls": "bg-oks text-okt"
        }
       ]
      },
      {
       "al": "right",
       "parts": [
        {
         "k": "acts",
         "items": [
          {
           "tip": "Edit coupon",
           "d": "M17 3a2.8 2.8 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5z",
           "cls": "text-tx2"
          },
          {
           "tip": "Deactivate",
           "d": "M18 6L6 18M6 6l12 12",
           "cls": "text-tx2"
          },
          {
           "tip": "Delete coupon",
           "d": "M3 6h18M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6M10 11v6M14 11v6M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2",
           "cls": "text-dgt"
          }
         ]
        }
       ]
      }
     ]
    },
    {
     "cells": [
      {
       "al": "left",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "FREESHIP",
           "link": true,
           "cls": "text-prx font-semibold"
          },
          {
           "t": "Free standard shipping",
           "link": false,
           "cls": "text-tx2 text-[12.5px]"
          }
         ]
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "Free shipping",
           "link": false,
           "cls": "text-tx1 font-medium"
          },
          {
           "t": "Min. ₹999",
           "link": false,
           "cls": "text-tx2 text-[12.5px]"
          }
         ]
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "All products",
           "link": false,
           "cls": "text-tx1"
          }
         ]
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "540",
           "link": false,
           "cls": "text-tx1 font-medium"
          },
          {
           "t": "3 per customer",
           "link": false,
           "cls": "text-tx2 text-[12.5px]"
          }
         ]
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "1 Jan – 31 Dec 2026",
           "link": false,
           "cls": "text-tx2"
          }
         ]
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "pill",
         "t": "Active",
         "dot": true,
         "cls": "bg-oks text-okt"
        }
       ]
      },
      {
       "al": "right",
       "parts": [
        {
         "k": "acts",
         "items": [
          {
           "tip": "Edit coupon",
           "d": "M17 3a2.8 2.8 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5z",
           "cls": "text-tx2"
          },
          {
           "tip": "Deactivate",
           "d": "M18 6L6 18M6 6l12 12",
           "cls": "text-tx2"
          },
          {
           "tip": "Delete coupon",
           "d": "M3 6h18M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6M10 11v6M14 11v6M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2",
           "cls": "text-dgt"
          }
         ]
        }
       ]
      }
     ]
    },
    {
     "cells": [
      {
       "al": "left",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "HOODIE15",
           "link": true,
           "cls": "text-prx font-semibold"
          },
          {
           "t": "15% off hoodies",
           "link": false,
           "cls": "text-tx2 text-[12.5px]"
          }
         ]
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "15% off",
           "link": false,
           "cls": "text-tx1 font-medium"
          },
          {
           "t": "No minimum · max ₹750",
           "link": false,
           "cls": "text-tx2 text-[12.5px]"
          }
         ]
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "Category: Hoodies",
           "link": false,
           "cls": "text-tx1"
          }
         ]
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "61 / 200",
           "link": false,
           "cls": "text-tx1 font-medium"
          },
          {
           "t": "1 per customer",
           "link": false,
           "cls": "text-tx2 text-[12.5px]"
          }
         ]
        },
        {
         "k": "bar",
         "w": "30.5%",
         "cls": "bg-pr"
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "15 Oct – 15 Nov 2026",
           "link": false,
           "cls": "text-tx2"
          }
         ]
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "pill",
         "t": "Active",
         "dot": true,
         "cls": "bg-oks text-okt"
        }
       ]
      },
      {
       "al": "right",
       "parts": [
        {
         "k": "acts",
         "items": [
          {
           "tip": "Edit coupon",
           "d": "M17 3a2.8 2.8 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5z",
           "cls": "text-tx2"
          },
          {
           "tip": "Deactivate",
           "d": "M18 6L6 18M6 6l12 12",
           "cls": "text-tx2"
          },
          {
           "tip": "Delete coupon",
           "d": "M3 6h18M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6M10 11v6M14 11v6M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2",
           "cls": "text-dgt"
          }
         ]
        }
       ]
      }
     ]
    },
    {
     "cells": [
      {
       "al": "left",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "WELCOME12",
           "link": true,
           "cls": "text-prx font-semibold"
          },
          {
           "t": "12% off a first order",
           "link": false,
           "cls": "text-tx2 text-[12.5px]"
          }
         ]
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "12% off",
           "link": false,
           "cls": "text-tx1 font-medium"
          },
          {
           "t": "Min. ₹1,000 · max ₹400",
           "link": false,
           "cls": "text-tx2 text-[12.5px]"
          }
         ]
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "First order",
           "link": false,
           "cls": "text-tx1"
          }
         ]
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "893",
           "link": false,
           "cls": "text-tx1 font-medium"
          },
          {
           "t": "1 per customer",
           "link": false,
           "cls": "text-tx2 text-[12.5px]"
          }
         ]
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "1 Jan – no end",
           "link": false,
           "cls": "text-tx2"
          }
         ]
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "pill",
         "t": "Active",
         "dot": true,
         "cls": "bg-oks text-okt"
        }
       ]
      },
      {
       "al": "right",
       "parts": [
        {
         "k": "acts",
         "items": [
          {
           "tip": "Edit coupon",
           "d": "M17 3a2.8 2.8 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5z",
           "cls": "text-tx2"
          },
          {
           "tip": "Deactivate",
           "d": "M18 6L6 18M6 6l12 12",
           "cls": "text-tx2"
          },
          {
           "tip": "Delete coupon",
           "d": "M3 6h18M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6M10 11v6M14 11v6M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2",
           "cls": "text-dgt"
          }
         ]
        }
       ]
      }
     ]
    }
   ]
  },
  {
   "t": "Scheduled",
   "n": "1",
   "rows": [
    {
     "cells": [
      {
       "al": "left",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "HALO99",
           "link": true,
           "cls": "text-prx font-semibold"
          },
          {
           "t": "₹99 off the Halo Cap",
           "link": false,
           "cls": "text-tx2 text-[12.5px]"
          }
         ]
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "₹99 off",
           "link": false,
           "cls": "text-tx1 font-medium"
          },
          {
           "t": "No minimum",
           "link": false,
           "cls": "text-tx2 text-[12.5px]"
          }
         ]
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "Product: Halo Cap",
           "link": false,
           "cls": "text-tx1"
          }
         ]
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "44 / 300",
           "link": false,
           "cls": "text-tx1 font-medium"
          },
          {
           "t": "1 per customer",
           "link": false,
           "cls": "text-tx2 text-[12.5px]"
          }
         ]
        },
        {
         "k": "bar",
         "w": "14.6667%",
         "cls": "bg-pr"
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "1 Jun – 31 Dec 2026",
           "link": false,
           "cls": "text-tx2"
          }
         ]
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "pill",
         "t": "Inactive",
         "dot": true,
         "cls": "bg-nts text-ntt"
        }
       ]
      },
      {
       "al": "right",
       "parts": [
        {
         "k": "acts",
         "items": [
          {
           "tip": "Edit coupon",
           "d": "M17 3a2.8 2.8 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5z",
           "cls": "text-tx2"
          },
          {
           "tip": "Activate",
           "d": "M20 6L9 17l-5-5",
           "cls": "text-tx2"
          },
          {
           "tip": "Delete coupon",
           "d": "M3 6h18M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6M10 11v6M14 11v6M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2",
           "cls": "text-dgt"
          }
         ]
        }
       ]
      }
     ]
    }
   ]
  },
  {
   "t": "Expired",
   "n": "1",
   "rows": [
    {
     "cells": [
      {
       "al": "left",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "HALO99",
           "link": true,
           "cls": "text-prx font-semibold"
          },
          {
           "t": "₹99 off the Halo Cap",
           "link": false,
           "cls": "text-tx2 text-[12.5px]"
          }
         ]
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "₹99 off",
           "link": false,
           "cls": "text-tx1 font-medium"
          },
          {
           "t": "No minimum",
           "link": false,
           "cls": "text-tx2 text-[12.5px]"
          }
         ]
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "Product: Halo Cap",
           "link": false,
           "cls": "text-tx1"
          }
         ]
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "44 / 300",
           "link": false,
           "cls": "text-tx1 font-medium"
          },
          {
           "t": "1 per customer",
           "link": false,
           "cls": "text-tx2 text-[12.5px]"
          }
         ]
        },
        {
         "k": "bar",
         "w": "14.6667%",
         "cls": "bg-pr"
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "1 Jun – 31 Dec 2026",
           "link": false,
           "cls": "text-tx2"
          }
         ]
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "pill",
         "t": "Inactive",
         "dot": true,
         "cls": "bg-nts text-ntt"
        }
       ]
      },
      {
       "al": "right",
       "parts": [
        {
         "k": "acts",
         "items": [
          {
           "tip": "Edit coupon",
           "d": "M17 3a2.8 2.8 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5z",
           "cls": "text-tx2"
          },
          {
           "tip": "Activate",
           "d": "M20 6L9 17l-5-5",
           "cls": "text-tx2"
          },
          {
           "tip": "Delete coupon",
           "d": "M3 6h18M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6M10 11v6M14 11v6M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2",
           "cls": "text-dgt"
          }
         ]
        }
       ]
      }
     ]
    }
   ]
  },
  {
   "t": "Inactive",
   "n": "1",
   "rows": [
    {
     "cells": [
      {
       "al": "left",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "HALO99",
           "link": true,
           "cls": "text-prx font-semibold"
          },
          {
           "t": "₹99 off the Halo Cap",
           "link": false,
           "cls": "text-tx2 text-[12.5px]"
          }
         ]
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "₹99 off",
           "link": false,
           "cls": "text-tx1 font-medium"
          },
          {
           "t": "No minimum",
           "link": false,
           "cls": "text-tx2 text-[12.5px]"
          }
         ]
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "Product: Halo Cap",
           "link": false,
           "cls": "text-tx1"
          }
         ]
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "44 / 300",
           "link": false,
           "cls": "text-tx1 font-medium"
          },
          {
           "t": "1 per customer",
           "link": false,
           "cls": "text-tx2 text-[12.5px]"
          }
         ]
        },
        {
         "k": "bar",
         "w": "14.6667%",
         "cls": "bg-pr"
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "1 Jun – 31 Dec 2026",
           "link": false,
           "cls": "text-tx2"
          }
         ]
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "pill",
         "t": "Inactive",
         "dot": true,
         "cls": "bg-nts text-ntt"
        }
       ]
      },
      {
       "al": "right",
       "parts": [
        {
         "k": "acts",
         "items": [
          {
           "tip": "Edit coupon",
           "d": "M17 3a2.8 2.8 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5z",
           "cls": "text-tx2"
          },
          {
           "tip": "Activate",
           "d": "M20 6L9 17l-5-5",
           "cls": "text-tx2"
          },
          {
           "tip": "Delete coupon",
           "d": "M3 6h18M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6M10 11v6M14 11v6M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2",
           "cls": "text-dgt"
          }
         ]
        }
       ]
      }
     ]
    }
   ]
  }
 ],
 "rows": [],
 "defaultTab": 0
};
