// Generated from the rendered design HTML. Re-run the extractor to refresh.
import type { ListSpec } from "@/components/list-page";

export const orders: ListSpec = {
 "title": "Orders",
 "sub": "5 to fulfil · 1 COD order needs a confirmation call. Click any order to manage it.",
 "acts": [
  {
   "t": "Export CSV",
   "pri": false,
   "d": "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3",
   "tip": "Download the filtered list as CSV"
  },
  {
   "t": "Print",
   "pri": false,
   "d": "M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2M6 14h12v8H6z",
   "tip": "Print the filtered list"
  },
  {
   "t": "Create order",
   "pri": true,
   "d": "M12 5v14M5 12h14",
   "tip": "Create order"
  }
 ],
 "note": "",
 "stats": [],
 "ph": "Order number, customer, email or phone",
 "filters": [
  {
   "lab": "Order status",
   "opts": [
    "Any order status",
    "Pending",
    "Confirmed",
    "Processing",
    "Packed",
    "Shipped",
    "Out for Delivery",
    "Delivered",
    "Cancelled",
    "Returned",
    "Refunded"
   ]
  },
  {
   "lab": "Payment status",
   "opts": [
    "Any payment status",
    "Unpaid",
    "Pending",
    "Paid",
    "Partially Paid",
    "Failed",
    "Refunded"
   ]
  },
  {
   "lab": "Date",
   "opts": [
    "Any date",
    "Today",
    "Last 7 days",
    "Last 30 days"
   ]
  },
  {
   "lab": "Customer",
   "opts": [
    "Any customer",
    "Aarav Mehta",
    "Ananya Das",
    "Arjun Singh",
    "Bombay Closet Co.",
    "Diya Sharma",
    "Ishita Nair",
    "Kabir Rao",
    "Meera Iyer",
    "Neel Bhatt",
    "Rohan Kapoor",
    "Tara Menon",
    "Vikram Joshi",
    "Zara Khan"
   ]
  }
 ],
 "count": "orders",
 "selectable": true,
 "head": [
  {
   "t": "ORDER",
   "al": "left",
   "sort": true,
   "dir": ""
  },
  {
   "t": "CUSTOMER",
   "al": "left",
   "sort": true,
   "dir": ""
  },
  {
   "t": "DATE",
   "al": "left",
   "sort": true,
   "dir": "desc"
  },
  {
   "t": "ITEMS",
   "al": "right",
   "sort": true,
   "dir": ""
  },
  {
   "t": "TOTAL",
   "al": "right",
   "sort": true,
   "dir": ""
  },
  {
   "t": "PAYMENT",
   "al": "left",
   "sort": true,
   "dir": ""
  },
  {
   "t": "FULFILLMENT",
   "al": "left",
   "sort": true,
   "dir": ""
  },
  {
   "t": "SHIPPING",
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
   "n": "21",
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
           "t": "FS-10482",
           "link": true,
           "cls": "text-prx font-semibold"
          }
         ]
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "av",
         "t": "AM",
         "cls": "bg-prs text-prx"
        },
        {
         "k": "text",
         "lines": [
          {
           "t": "Aarav Mehta",
           "link": false,
           "cls": "text-tx1 font-medium"
          },
          {
           "t": "Mumbai",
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
           "t": "1 Nov, 10:42",
           "link": false,
           "cls": "text-tx2"
          }
         ]
        }
       ]
      },
      {
       "al": "right",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "2",
           "link": false,
           "cls": "text-tx1 font-medium"
          }
         ]
        }
       ]
      },
      {
       "al": "right",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "₹3,047",
           "link": false,
           "cls": "text-tx1 font-semibold"
          },
          {
           "t": "UPI",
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
         "k": "pill",
         "t": "Paid",
         "dot": true,
         "cls": "bg-oks text-okt"
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "pill",
         "t": "Pending",
         "dot": true,
         "cls": "bg-wns text-wnt"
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
           "t": "Express",
           "link": false,
           "cls": "text-tx2"
          }
         ]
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
           "tip": "View order",
           "d": "M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
           "cls": "text-tx2"
          },
          {
           "tip": "Packing slip",
           "d": "M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2M6 14h12v8H6z",
           "cls": "text-tx2"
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
           "t": "FS-10481",
           "link": true,
           "cls": "text-prx font-semibold"
          }
         ]
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "av",
         "t": "IN",
         "cls": "bg-prs text-prx"
        },
        {
         "k": "text",
         "lines": [
          {
           "t": "Ishita Nair",
           "link": false,
           "cls": "text-tx1 font-medium"
          },
          {
           "t": "Kochi",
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
           "t": "1 Nov, 09:15",
           "link": false,
           "cls": "text-tx2"
          }
         ]
        }
       ]
      },
      {
       "al": "right",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "1",
           "link": false,
           "cls": "text-tx1 font-medium"
          }
         ]
        }
       ]
      },
      {
       "al": "right",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "₹1,898",
           "link": false,
           "cls": "text-tx1 font-semibold"
          },
          {
           "t": "Card",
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
         "k": "pill",
         "t": "Paid",
         "dot": true,
         "cls": "bg-oks text-okt"
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "pill",
         "t": "Confirmed",
         "dot": true,
         "cls": "bg-infos text-infot"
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
           "t": "Standard",
           "link": false,
           "cls": "text-tx2"
          }
         ]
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
           "tip": "View order",
           "d": "M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
           "cls": "text-tx2"
          },
          {
           "tip": "Packing slip",
           "d": "M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2M6 14h12v8H6z",
           "cls": "text-tx2"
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
           "t": "FS-10480",
           "link": true,
           "cls": "text-prx font-semibold"
          }
         ]
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "av",
         "t": "ZK",
         "cls": "bg-prs text-prx"
        },
        {
         "k": "text",
         "lines": [
          {
           "t": "Zara Khan",
           "link": false,
           "cls": "text-tx1 font-medium"
          },
          {
           "t": "Hyderabad",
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
           "t": "31 Oct, 21:08",
           "link": false,
           "cls": "text-tx2"
          }
         ]
        }
       ]
      },
      {
       "al": "right",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "2",
           "link": false,
           "cls": "text-tx1 font-medium"
          }
         ]
        }
       ]
      },
      {
       "al": "right",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "₹3,398",
           "link": false,
           "cls": "text-tx1 font-semibold"
          },
          {
           "t": "COD",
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
         "k": "pill",
         "t": "Unpaid",
         "dot": true,
         "cls": "bg-wns text-wnt"
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "pill",
         "t": "Pending",
         "dot": true,
         "cls": "bg-wns text-wnt"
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
           "t": "Standard",
           "link": false,
           "cls": "text-tx2"
          }
         ]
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
           "tip": "View order",
           "d": "M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
           "cls": "text-tx2"
          },
          {
           "tip": "Packing slip",
           "d": "M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2M6 14h12v8H6z",
           "cls": "text-tx2"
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
           "t": "FS-10479",
           "link": true,
           "cls": "text-prx font-semibold"
          }
         ]
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "av",
         "t": "BC",
         "cls": "bg-prs text-prx"
        },
        {
         "k": "text",
         "lines": [
          {
           "t": "Bombay Closet Co.",
           "link": false,
           "cls": "text-tx1 font-medium"
          },
          {
           "t": "Mumbai",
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
           "t": "31 Oct, 16:30",
           "link": false,
           "cls": "text-tx2"
          }
         ]
        }
       ]
      },
      {
       "al": "right",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "26",
           "link": false,
           "cls": "text-tx1 font-medium"
          }
         ]
        }
       ]
      },
      {
       "al": "right",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "₹25,544",
           "link": false,
           "cls": "text-tx1 font-semibold"
          },
          {
           "t": "Net banking",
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
         "k": "pill",
         "t": "Partially Paid",
         "dot": true,
         "cls": "bg-infos text-infot"
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "pill",
         "t": "Processing",
         "dot": true,
         "cls": "bg-infos text-infot"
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
           "t": "Standard",
           "link": false,
           "cls": "text-tx2"
          }
         ]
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
           "tip": "View order",
           "d": "M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
           "cls": "text-tx2"
          },
          {
           "tip": "Packing slip",
           "d": "M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2M6 14h12v8H6z",
           "cls": "text-tx2"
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
           "t": "FS-10478",
           "link": true,
           "cls": "text-prx font-semibold"
          }
         ]
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "av",
         "t": "DS",
         "cls": "bg-prs text-prx"
        },
        {
         "k": "text",
         "lines": [
          {
           "t": "Diya Sharma",
           "link": false,
           "cls": "text-tx1 font-medium"
          },
          {
           "t": "New Delhi",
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
           "t": "31 Oct, 13:02",
           "link": false,
           "cls": "text-tx2"
          }
         ]
        }
       ]
      },
      {
       "al": "right",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "1",
           "link": false,
           "cls": "text-tx1 font-medium"
          }
         ]
        }
       ]
      },
      {
       "al": "right",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "₹2,628",
           "link": false,
           "cls": "text-tx1 font-semibold"
          },
          {
           "t": "Card",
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
         "k": "pill",
         "t": "Paid",
         "dot": true,
         "cls": "bg-oks text-okt"
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "pill",
         "t": "Packed",
         "dot": true,
         "cls": "bg-prs text-prx"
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
           "t": "Express",
           "link": false,
           "cls": "text-tx2"
          }
         ]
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
           "tip": "View order",
           "d": "M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
           "cls": "text-tx2"
          },
          {
           "tip": "Packing slip",
           "d": "M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2M6 14h12v8H6z",
           "cls": "text-tx2"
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
           "t": "FS-10477",
           "link": true,
           "cls": "text-prx font-semibold"
          }
         ]
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "av",
         "t": "RK",
         "cls": "bg-prs text-prx"
        },
        {
         "k": "text",
         "lines": [
          {
           "t": "Rohan Kapoor",
           "link": false,
           "cls": "text-tx1 font-medium"
          },
          {
           "t": "Pune",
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
           "t": "30 Oct, 19:44",
           "link": false,
           "cls": "text-tx2"
          }
         ]
        }
       ]
      },
      {
       "al": "right",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "3",
           "link": false,
           "cls": "text-tx1 font-medium"
          }
         ]
        }
       ]
      },
      {
       "al": "right",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "₹2,997",
           "link": false,
           "cls": "text-tx1 font-semibold"
          },
          {
           "t": "UPI",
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
         "k": "pill",
         "t": "Paid",
         "dot": true,
         "cls": "bg-oks text-okt"
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "pill",
         "t": "Shipped",
         "dot": true,
         "cls": "bg-prs text-prx"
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
           "t": "Standard",
           "link": false,
           "cls": "text-tx2"
          }
         ]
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
           "tip": "View order",
           "d": "M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
           "cls": "text-tx2"
          },
          {
           "tip": "Packing slip",
           "d": "M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2M6 14h12v8H6z",
           "cls": "text-tx2"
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
           "t": "FS-10476",
           "link": true,
           "cls": "text-prx font-semibold"
          }
         ]
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "av",
         "t": "AD",
         "cls": "bg-prs text-prx"
        },
        {
         "k": "text",
         "lines": [
          {
           "t": "Ananya Das",
           "link": false,
           "cls": "text-tx1 font-medium"
          },
          {
           "t": "Kolkata",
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
           "t": "30 Oct, 11:20",
           "link": false,
           "cls": "text-tx2"
          }
         ]
        }
       ]
      },
      {
       "al": "right",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "2",
           "link": false,
           "cls": "text-tx1 font-medium"
          }
         ]
        }
       ]
      },
      {
       "al": "right",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "₹2,698",
           "link": false,
           "cls": "text-tx1 font-semibold"
          },
          {
           "t": "Wallet",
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
         "k": "pill",
         "t": "Paid",
         "dot": true,
         "cls": "bg-oks text-okt"
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "pill",
         "t": "Out for Delivery",
         "dot": true,
         "cls": "bg-prs text-prx"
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
           "t": "Standard",
           "link": false,
           "cls": "text-tx2"
          }
         ]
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
           "tip": "View order",
           "d": "M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
           "cls": "text-tx2"
          },
          {
           "tip": "Packing slip",
           "d": "M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2M6 14h12v8H6z",
           "cls": "text-tx2"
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
           "t": "FS-10475",
           "link": true,
           "cls": "text-prx font-semibold"
          }
         ]
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "av",
         "t": "KR",
         "cls": "bg-prs text-prx"
        },
        {
         "k": "text",
         "lines": [
          {
           "t": "Kabir Rao",
           "link": false,
           "cls": "text-tx1 font-medium"
          },
          {
           "t": "Bengaluru",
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
           "t": "29 Oct, 22:51",
           "link": false,
           "cls": "text-tx2"
          }
         ]
        }
       ]
      },
      {
       "al": "right",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "2",
           "link": false,
           "cls": "text-tx1 font-medium"
          }
         ]
        }
       ]
      },
      {
       "al": "right",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "₹2,497",
           "link": false,
           "cls": "text-tx1 font-semibold"
          },
          {
           "t": "Card",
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
         "k": "pill",
         "t": "Failed",
         "dot": true,
         "cls": "bg-dgs text-dgt"
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "pill",
         "t": "Cancelled",
         "dot": true,
         "cls": "bg-nts text-ntt"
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
           "t": "Standard",
           "link": false,
           "cls": "text-tx2"
          }
         ]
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
           "tip": "View order",
           "d": "M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
           "cls": "text-tx2"
          },
          {
           "tip": "Packing slip",
           "d": "M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2M6 14h12v8H6z",
           "cls": "text-tx2"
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
           "t": "FS-10474",
           "link": true,
           "cls": "text-prx font-semibold"
          }
         ]
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "av",
         "t": "MI",
         "cls": "bg-prs text-prx"
        },
        {
         "k": "text",
         "lines": [
          {
           "t": "Meera Iyer",
           "link": false,
           "cls": "text-tx1 font-medium"
          },
          {
           "t": "Chennai",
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
           "t": "29 Oct, 15:33",
           "link": false,
           "cls": "text-tx2"
          }
         ]
        }
       ]
      },
      {
       "al": "right",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "2",
           "link": false,
           "cls": "text-tx1 font-medium"
          }
         ]
        }
       ]
      },
      {
       "al": "right",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "₹3,747",
           "link": false,
           "cls": "text-tx1 font-semibold"
          },
          {
           "t": "UPI",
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
         "k": "pill",
         "t": "Paid",
         "dot": true,
         "cls": "bg-oks text-okt"
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "pill",
         "t": "Delivered",
         "dot": true,
         "cls": "bg-oks text-okt"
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
           "t": "Express",
           "link": false,
           "cls": "text-tx2"
          }
         ]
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
           "tip": "View order",
           "d": "M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
           "cls": "text-tx2"
          },
          {
           "tip": "Packing slip",
           "d": "M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2M6 14h12v8H6z",
           "cls": "text-tx2"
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
           "t": "FS-10473",
           "link": true,
           "cls": "text-prx font-semibold"
          }
         ]
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "av",
         "t": "NB",
         "cls": "bg-prs text-prx"
        },
        {
         "k": "text",
         "lines": [
          {
           "t": "Neel Bhatt",
           "link": false,
           "cls": "text-tx1 font-medium"
          },
          {
           "t": "Jaipur",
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
           "t": "28 Oct, 18:05",
           "link": false,
           "cls": "text-tx2"
          }
         ]
        }
       ]
      },
      {
       "al": "right",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "1",
           "link": false,
           "cls": "text-tx1 font-medium"
          }
         ]
        }
       ]
      },
      {
       "al": "right",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "₹2,799",
           "link": false,
           "cls": "text-tx1 font-semibold"
          },
          {
           "t": "COD",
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
         "k": "pill",
         "t": "Pending",
         "dot": true,
         "cls": "bg-wns text-wnt"
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "pill",
         "t": "Shipped",
         "dot": true,
         "cls": "bg-prs text-prx"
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
           "t": "Standard",
           "link": false,
           "cls": "text-tx2"
          }
         ]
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
           "tip": "View order",
           "d": "M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
           "cls": "text-tx2"
          },
          {
           "tip": "Packing slip",
           "d": "M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2M6 14h12v8H6z",
           "cls": "text-tx2"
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
           "t": "FS-10472",
           "link": true,
           "cls": "text-prx font-semibold"
          }
         ]
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "av",
         "t": "AS",
         "cls": "bg-prs text-prx"
        },
        {
         "k": "text",
         "lines": [
          {
           "t": "Arjun Singh",
           "link": false,
           "cls": "text-tx1 font-medium"
          },
          {
           "t": "Chandigarh",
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
           "t": "28 Oct, 12:47",
           "link": false,
           "cls": "text-tx2"
          }
         ]
        }
       ]
      },
      {
       "al": "right",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "2",
           "link": false,
           "cls": "text-tx1 font-medium"
          }
         ]
        }
       ]
      },
      {
       "al": "right",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "₹2,598",
           "link": false,
           "cls": "text-tx1 font-semibold"
          },
          {
           "t": "Card",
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
         "k": "pill",
         "t": "Paid",
         "dot": true,
         "cls": "bg-oks text-okt"
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "pill",
         "t": "Delivered",
         "dot": true,
         "cls": "bg-oks text-okt"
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
           "t": "Standard",
           "link": false,
           "cls": "text-tx2"
          }
         ]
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
           "tip": "View order",
           "d": "M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
           "cls": "text-tx2"
          },
          {
           "tip": "Packing slip",
           "d": "M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2M6 14h12v8H6z",
           "cls": "text-tx2"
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
           "t": "FS-10471",
           "link": true,
           "cls": "text-prx font-semibold"
          }
         ]
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "av",
         "t": "TM",
         "cls": "bg-prs text-prx"
        },
        {
         "k": "text",
         "lines": [
          {
           "t": "Tara Menon",
           "link": false,
           "cls": "text-tx1 font-medium"
          },
          {
           "t": "North Goa",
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
           "t": "27 Oct, 20:16",
           "link": false,
           "cls": "text-tx2"
          }
         ]
        }
       ]
      },
      {
       "al": "right",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "1",
           "link": false,
           "cls": "text-tx1 font-medium"
          }
         ]
        }
       ]
      },
      {
       "al": "right",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "₹1,998",
           "link": false,
           "cls": "text-tx1 font-semibold"
          },
          {
           "t": "UPI",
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
         "k": "pill",
         "t": "Refunded",
         "dot": true,
         "cls": "bg-nts text-ntt"
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "pill",
         "t": "Refunded",
         "dot": true,
         "cls": "bg-nts text-ntt"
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
           "t": "Standard",
           "link": false,
           "cls": "text-tx2"
          }
         ]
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
           "tip": "View order",
           "d": "M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
           "cls": "text-tx2"
          },
          {
           "tip": "Packing slip",
           "d": "M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2M6 14h12v8H6z",
           "cls": "text-tx2"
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
           "t": "FS-10470",
           "link": true,
           "cls": "text-prx font-semibold"
          }
         ]
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "av",
         "t": "AM",
         "cls": "bg-prs text-prx"
        },
        {
         "k": "text",
         "lines": [
          {
           "t": "Aarav Mehta",
           "link": false,
           "cls": "text-tx1 font-medium"
          },
          {
           "t": "Mumbai",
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
           "t": "26 Oct, 09:58",
           "link": false,
           "cls": "text-tx2"
          }
         ]
        }
       ]
      },
      {
       "al": "right",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "2",
           "link": false,
           "cls": "text-tx1 font-medium"
          }
         ]
        }
       ]
      },
      {
       "al": "right",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "₹2,608",
           "link": false,
           "cls": "text-tx1 font-semibold"
          },
          {
           "t": "Net banking",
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
         "k": "pill",
         "t": "Paid",
         "dot": true,
         "cls": "bg-oks text-okt"
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "pill",
         "t": "Delivered",
         "dot": true,
         "cls": "bg-oks text-okt"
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
           "t": "Standard",
           "link": false,
           "cls": "text-tx2"
          }
         ]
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
           "tip": "View order",
           "d": "M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
           "cls": "text-tx2"
          },
          {
           "tip": "Packing slip",
           "d": "M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2M6 14h12v8H6z",
           "cls": "text-tx2"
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
           "t": "FS-10469",
           "link": true,
           "cls": "text-prx font-semibold"
          }
         ]
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "av",
         "t": "VJ",
         "cls": "bg-prs text-prx"
        },
        {
         "k": "text",
         "lines": [
          {
           "t": "Vikram Joshi",
           "link": false,
           "cls": "text-tx1 font-medium"
          },
          {
           "t": "Ahmedabad",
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
           "t": "25 Oct, 14:12",
           "link": false,
           "cls": "text-tx2"
          }
         ]
        }
       ]
      },
      {
       "al": "right",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "1",
           "link": false,
           "cls": "text-tx1 font-medium"
          }
         ]
        }
       ]
      },
      {
       "al": "right",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "₹3,048",
           "link": false,
           "cls": "text-tx1 font-semibold"
          },
          {
           "t": "Card",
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
         "k": "pill",
         "t": "Refunded",
         "dot": true,
         "cls": "bg-nts text-ntt"
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "pill",
         "t": "Returned",
         "dot": true,
         "cls": "bg-dgs text-dgt"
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
           "t": "Express",
           "link": false,
           "cls": "text-tx2"
          }
         ]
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
           "tip": "View order",
           "d": "M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
           "cls": "text-tx2"
          },
          {
           "tip": "Packing slip",
           "d": "M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2M6 14h12v8H6z",
           "cls": "text-tx2"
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
           "t": "FS-10468",
           "link": true,
           "cls": "text-prx font-semibold"
          }
         ]
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "av",
         "t": "IN",
         "cls": "bg-prs text-prx"
        },
        {
         "k": "text",
         "lines": [
          {
           "t": "Ishita Nair",
           "link": false,
           "cls": "text-tx1 font-medium"
          },
          {
           "t": "Kochi",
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
           "t": "24 Oct, 17:40",
           "link": false,
           "cls": "text-tx2"
          }
         ]
        }
       ]
      },
      {
       "al": "right",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "1",
           "link": false,
           "cls": "text-tx1 font-medium"
          }
         ]
        }
       ]
      },
      {
       "al": "right",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "₹1,898",
           "link": false,
           "cls": "text-tx1 font-semibold"
          },
          {
           "t": "UPI",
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
         "k": "pill",
         "t": "Paid",
         "dot": true,
         "cls": "bg-oks text-okt"
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "pill",
         "t": "Delivered",
         "dot": true,
         "cls": "bg-oks text-okt"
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
           "t": "Standard",
           "link": false,
           "cls": "text-tx2"
          }
         ]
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
           "tip": "View order",
           "d": "M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
           "cls": "text-tx2"
          },
          {
           "tip": "Packing slip",
           "d": "M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2M6 14h12v8H6z",
           "cls": "text-tx2"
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
           "t": "FS-10467",
           "link": true,
           "cls": "text-prx font-semibold"
          }
         ]
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "av",
         "t": "ZK",
         "cls": "bg-prs text-prx"
        },
        {
         "k": "text",
         "lines": [
          {
           "t": "Zara Khan",
           "link": false,
           "cls": "text-tx1 font-medium"
          },
          {
           "t": "Hyderabad",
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
           "t": "23 Oct, 10:05",
           "link": false,
           "cls": "text-tx2"
          }
         ]
        }
       ]
      },
      {
       "al": "right",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "3",
           "link": false,
           "cls": "text-tx1 font-medium"
          }
         ]
        }
       ]
      },
      {
       "al": "right",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "₹2,446",
           "link": false,
           "cls": "text-tx1 font-semibold"
          },
          {
           "t": "Wallet",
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
         "k": "pill",
         "t": "Paid",
         "dot": true,
         "cls": "bg-oks text-okt"
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "pill",
         "t": "Delivered",
         "dot": true,
         "cls": "bg-oks text-okt"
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
           "t": "Standard",
           "link": false,
           "cls": "text-tx2"
          }
         ]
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
           "tip": "View order",
           "d": "M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
           "cls": "text-tx2"
          },
          {
           "tip": "Packing slip",
           "d": "M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2M6 14h12v8H6z",
           "cls": "text-tx2"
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
           "t": "FS-10466",
           "link": true,
           "cls": "text-prx font-semibold"
          }
         ]
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "av",
         "t": "DS",
         "cls": "bg-prs text-prx"
        },
        {
         "k": "text",
         "lines": [
          {
           "t": "Diya Sharma",
           "link": false,
           "cls": "text-tx1 font-medium"
          },
          {
           "t": "New Delhi",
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
           "t": "22 Oct, 21:30",
           "link": false,
           "cls": "text-tx2"
          }
         ]
        }
       ]
      },
      {
       "al": "right",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "2",
           "link": false,
           "cls": "text-tx1 font-medium"
          }
         ]
        }
       ]
      },
      {
       "al": "right",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "₹3,947",
           "link": false,
           "cls": "text-tx1 font-semibold"
          },
          {
           "t": "Card",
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
         "k": "pill",
         "t": "Paid",
         "dot": true,
         "cls": "bg-oks text-okt"
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "pill",
         "t": "Delivered",
         "dot": true,
         "cls": "bg-oks text-okt"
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
           "t": "Express",
           "link": false,
           "cls": "text-tx2"
          }
         ]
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
           "tip": "View order",
           "d": "M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
           "cls": "text-tx2"
          },
          {
           "tip": "Packing slip",
           "d": "M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2M6 14h12v8H6z",
           "cls": "text-tx2"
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
           "t": "FS-10465",
           "link": true,
           "cls": "text-prx font-semibold"
          }
         ]
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "av",
         "t": "RK",
         "cls": "bg-prs text-prx"
        },
        {
         "k": "text",
         "lines": [
          {
           "t": "Rohan Kapoor",
           "link": false,
           "cls": "text-tx1 font-medium"
          },
          {
           "t": "Pune",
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
           "t": "21 Oct, 08:44",
           "link": false,
           "cls": "text-tx2"
          }
         ]
        }
       ]
      },
      {
       "al": "right",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "1",
           "link": false,
           "cls": "text-tx1 font-medium"
          }
         ]
        }
       ]
      },
      {
       "al": "right",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "₹2,799",
           "link": false,
           "cls": "text-tx1 font-semibold"
          },
          {
           "t": "COD",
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
         "k": "pill",
         "t": "Paid",
         "dot": true,
         "cls": "bg-oks text-okt"
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "pill",
         "t": "Delivered",
         "dot": true,
         "cls": "bg-oks text-okt"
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
           "t": "Standard",
           "link": false,
           "cls": "text-tx2"
          }
         ]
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
           "tip": "View order",
           "d": "M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
           "cls": "text-tx2"
          },
          {
           "tip": "Packing slip",
           "d": "M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2M6 14h12v8H6z",
           "cls": "text-tx2"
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
           "t": "FS-10464",
           "link": true,
           "cls": "text-prx font-semibold"
          }
         ]
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "av",
         "t": "AD",
         "cls": "bg-prs text-prx"
        },
        {
         "k": "text",
         "lines": [
          {
           "t": "Ananya Das",
           "link": false,
           "cls": "text-tx1 font-medium"
          },
          {
           "t": "Kolkata",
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
           "t": "20 Oct, 19:19",
           "link": false,
           "cls": "text-tx2"
          }
         ]
        }
       ]
      },
      {
       "al": "right",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "1",
           "link": false,
           "cls": "text-tx1 font-medium"
          }
         ]
        }
       ]
      },
      {
       "al": "right",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "₹1,298",
           "link": false,
           "cls": "text-tx1 font-semibold"
          },
          {
           "t": "UPI",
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
         "k": "pill",
         "t": "Unpaid",
         "dot": true,
         "cls": "bg-wns text-wnt"
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "pill",
         "t": "Cancelled",
         "dot": true,
         "cls": "bg-nts text-ntt"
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
           "t": "Standard",
           "link": false,
           "cls": "text-tx2"
          }
         ]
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
           "tip": "View order",
           "d": "M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
           "cls": "text-tx2"
          },
          {
           "tip": "Packing slip",
           "d": "M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2M6 14h12v8H6z",
           "cls": "text-tx2"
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
           "t": "FS-10463",
           "link": true,
           "cls": "text-prx font-semibold"
          }
         ]
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "av",
         "t": "KR",
         "cls": "bg-prs text-prx"
        },
        {
         "k": "text",
         "lines": [
          {
           "t": "Kabir Rao",
           "link": false,
           "cls": "text-tx1 font-medium"
          },
          {
           "t": "Bengaluru",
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
           "t": "19 Oct, 13:27",
           "link": false,
           "cls": "text-tx2"
          }
         ]
        }
       ]
      },
      {
       "al": "right",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "2",
           "link": false,
           "cls": "text-tx1 font-medium"
          }
         ]
        }
       ]
      },
      {
       "al": "right",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "₹2,798",
           "link": false,
           "cls": "text-tx1 font-semibold"
          },
          {
           "t": "Card",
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
         "k": "pill",
         "t": "Paid",
         "dot": true,
         "cls": "bg-oks text-okt"
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "pill",
         "t": "Delivered",
         "dot": true,
         "cls": "bg-oks text-okt"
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
           "t": "Standard",
           "link": false,
           "cls": "text-tx2"
          }
         ]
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
           "tip": "View order",
           "d": "M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
           "cls": "text-tx2"
          },
          {
           "tip": "Packing slip",
           "d": "M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2M6 14h12v8H6z",
           "cls": "text-tx2"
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
           "t": "FS-10455",
           "link": true,
           "cls": "text-prx font-semibold"
          }
         ]
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "av",
         "t": "BC",
         "cls": "bg-prs text-prx"
        },
        {
         "k": "text",
         "lines": [
          {
           "t": "Bombay Closet Co.",
           "link": false,
           "cls": "text-tx1 font-medium"
          },
          {
           "t": "Mumbai",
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
           "t": "2 Oct, 12:00",
           "link": false,
           "cls": "text-tx2"
          }
         ]
        }
       ]
      },
      {
       "al": "right",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "24",
           "link": false,
           "cls": "text-tx1 font-medium"
          }
         ]
        }
       ]
      },
      {
       "al": "right",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "₹22,546",
           "link": false,
           "cls": "text-tx1 font-semibold"
          },
          {
           "t": "Net banking",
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
         "k": "pill",
         "t": "Unpaid",
         "dot": true,
         "cls": "bg-wns text-wnt"
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "pill",
         "t": "Delivered",
         "dot": true,
         "cls": "bg-oks text-okt"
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
           "t": "Standard",
           "link": false,
           "cls": "text-tx2"
          }
         ]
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
           "tip": "View order",
           "d": "M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
           "cls": "text-tx2"
          },
          {
           "tip": "Packing slip",
           "d": "M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2M6 14h12v8H6z",
           "cls": "text-tx2"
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
   "t": "To fulfil",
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
           "t": "FS-10482",
           "link": true,
           "cls": "text-prx font-semibold"
          }
         ]
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "av",
         "t": "AM",
         "cls": "bg-prs text-prx"
        },
        {
         "k": "text",
         "lines": [
          {
           "t": "Aarav Mehta",
           "link": false,
           "cls": "text-tx1 font-medium"
          },
          {
           "t": "Mumbai",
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
           "t": "1 Nov, 10:42",
           "link": false,
           "cls": "text-tx2"
          }
         ]
        }
       ]
      },
      {
       "al": "right",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "2",
           "link": false,
           "cls": "text-tx1 font-medium"
          }
         ]
        }
       ]
      },
      {
       "al": "right",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "₹3,047",
           "link": false,
           "cls": "text-tx1 font-semibold"
          },
          {
           "t": "UPI",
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
         "k": "pill",
         "t": "Paid",
         "dot": true,
         "cls": "bg-oks text-okt"
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "pill",
         "t": "Pending",
         "dot": true,
         "cls": "bg-wns text-wnt"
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
           "t": "Express",
           "link": false,
           "cls": "text-tx2"
          }
         ]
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
           "tip": "View order",
           "d": "M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
           "cls": "text-tx2"
          },
          {
           "tip": "Packing slip",
           "d": "M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2M6 14h12v8H6z",
           "cls": "text-tx2"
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
           "t": "FS-10481",
           "link": true,
           "cls": "text-prx font-semibold"
          }
         ]
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "av",
         "t": "IN",
         "cls": "bg-prs text-prx"
        },
        {
         "k": "text",
         "lines": [
          {
           "t": "Ishita Nair",
           "link": false,
           "cls": "text-tx1 font-medium"
          },
          {
           "t": "Kochi",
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
           "t": "1 Nov, 09:15",
           "link": false,
           "cls": "text-tx2"
          }
         ]
        }
       ]
      },
      {
       "al": "right",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "1",
           "link": false,
           "cls": "text-tx1 font-medium"
          }
         ]
        }
       ]
      },
      {
       "al": "right",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "₹1,898",
           "link": false,
           "cls": "text-tx1 font-semibold"
          },
          {
           "t": "Card",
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
         "k": "pill",
         "t": "Paid",
         "dot": true,
         "cls": "bg-oks text-okt"
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "pill",
         "t": "Confirmed",
         "dot": true,
         "cls": "bg-infos text-infot"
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
           "t": "Standard",
           "link": false,
           "cls": "text-tx2"
          }
         ]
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
           "tip": "View order",
           "d": "M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
           "cls": "text-tx2"
          },
          {
           "tip": "Packing slip",
           "d": "M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2M6 14h12v8H6z",
           "cls": "text-tx2"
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
           "t": "FS-10480",
           "link": true,
           "cls": "text-prx font-semibold"
          }
         ]
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "av",
         "t": "ZK",
         "cls": "bg-prs text-prx"
        },
        {
         "k": "text",
         "lines": [
          {
           "t": "Zara Khan",
           "link": false,
           "cls": "text-tx1 font-medium"
          },
          {
           "t": "Hyderabad",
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
           "t": "31 Oct, 21:08",
           "link": false,
           "cls": "text-tx2"
          }
         ]
        }
       ]
      },
      {
       "al": "right",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "2",
           "link": false,
           "cls": "text-tx1 font-medium"
          }
         ]
        }
       ]
      },
      {
       "al": "right",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "₹3,398",
           "link": false,
           "cls": "text-tx1 font-semibold"
          },
          {
           "t": "COD",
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
         "k": "pill",
         "t": "Unpaid",
         "dot": true,
         "cls": "bg-wns text-wnt"
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "pill",
         "t": "Pending",
         "dot": true,
         "cls": "bg-wns text-wnt"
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
           "t": "Standard",
           "link": false,
           "cls": "text-tx2"
          }
         ]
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
           "tip": "View order",
           "d": "M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
           "cls": "text-tx2"
          },
          {
           "tip": "Packing slip",
           "d": "M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2M6 14h12v8H6z",
           "cls": "text-tx2"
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
           "t": "FS-10479",
           "link": true,
           "cls": "text-prx font-semibold"
          }
         ]
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "av",
         "t": "BC",
         "cls": "bg-prs text-prx"
        },
        {
         "k": "text",
         "lines": [
          {
           "t": "Bombay Closet Co.",
           "link": false,
           "cls": "text-tx1 font-medium"
          },
          {
           "t": "Mumbai",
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
           "t": "31 Oct, 16:30",
           "link": false,
           "cls": "text-tx2"
          }
         ]
        }
       ]
      },
      {
       "al": "right",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "26",
           "link": false,
           "cls": "text-tx1 font-medium"
          }
         ]
        }
       ]
      },
      {
       "al": "right",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "₹25,544",
           "link": false,
           "cls": "text-tx1 font-semibold"
          },
          {
           "t": "Net banking",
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
         "k": "pill",
         "t": "Partially Paid",
         "dot": true,
         "cls": "bg-infos text-infot"
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "pill",
         "t": "Processing",
         "dot": true,
         "cls": "bg-infos text-infot"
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
           "t": "Standard",
           "link": false,
           "cls": "text-tx2"
          }
         ]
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
           "tip": "View order",
           "d": "M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
           "cls": "text-tx2"
          },
          {
           "tip": "Packing slip",
           "d": "M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2M6 14h12v8H6z",
           "cls": "text-tx2"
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
           "t": "FS-10478",
           "link": true,
           "cls": "text-prx font-semibold"
          }
         ]
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "av",
         "t": "DS",
         "cls": "bg-prs text-prx"
        },
        {
         "k": "text",
         "lines": [
          {
           "t": "Diya Sharma",
           "link": false,
           "cls": "text-tx1 font-medium"
          },
          {
           "t": "New Delhi",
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
           "t": "31 Oct, 13:02",
           "link": false,
           "cls": "text-tx2"
          }
         ]
        }
       ]
      },
      {
       "al": "right",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "1",
           "link": false,
           "cls": "text-tx1 font-medium"
          }
         ]
        }
       ]
      },
      {
       "al": "right",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "₹2,628",
           "link": false,
           "cls": "text-tx1 font-semibold"
          },
          {
           "t": "Card",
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
         "k": "pill",
         "t": "Paid",
         "dot": true,
         "cls": "bg-oks text-okt"
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "pill",
         "t": "Packed",
         "dot": true,
         "cls": "bg-prs text-prx"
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
           "t": "Express",
           "link": false,
           "cls": "text-tx2"
          }
         ]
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
           "tip": "View order",
           "d": "M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
           "cls": "text-tx2"
          },
          {
           "tip": "Packing slip",
           "d": "M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2M6 14h12v8H6z",
           "cls": "text-tx2"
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
   "t": "In transit",
   "n": "3",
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
           "t": "FS-10477",
           "link": true,
           "cls": "text-prx font-semibold"
          }
         ]
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "av",
         "t": "RK",
         "cls": "bg-prs text-prx"
        },
        {
         "k": "text",
         "lines": [
          {
           "t": "Rohan Kapoor",
           "link": false,
           "cls": "text-tx1 font-medium"
          },
          {
           "t": "Pune",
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
           "t": "30 Oct, 19:44",
           "link": false,
           "cls": "text-tx2"
          }
         ]
        }
       ]
      },
      {
       "al": "right",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "3",
           "link": false,
           "cls": "text-tx1 font-medium"
          }
         ]
        }
       ]
      },
      {
       "al": "right",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "₹2,997",
           "link": false,
           "cls": "text-tx1 font-semibold"
          },
          {
           "t": "UPI",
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
         "k": "pill",
         "t": "Paid",
         "dot": true,
         "cls": "bg-oks text-okt"
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "pill",
         "t": "Shipped",
         "dot": true,
         "cls": "bg-prs text-prx"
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
           "t": "Standard",
           "link": false,
           "cls": "text-tx2"
          }
         ]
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
           "tip": "View order",
           "d": "M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
           "cls": "text-tx2"
          },
          {
           "tip": "Packing slip",
           "d": "M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2M6 14h12v8H6z",
           "cls": "text-tx2"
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
           "t": "FS-10476",
           "link": true,
           "cls": "text-prx font-semibold"
          }
         ]
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "av",
         "t": "AD",
         "cls": "bg-prs text-prx"
        },
        {
         "k": "text",
         "lines": [
          {
           "t": "Ananya Das",
           "link": false,
           "cls": "text-tx1 font-medium"
          },
          {
           "t": "Kolkata",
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
           "t": "30 Oct, 11:20",
           "link": false,
           "cls": "text-tx2"
          }
         ]
        }
       ]
      },
      {
       "al": "right",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "2",
           "link": false,
           "cls": "text-tx1 font-medium"
          }
         ]
        }
       ]
      },
      {
       "al": "right",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "₹2,698",
           "link": false,
           "cls": "text-tx1 font-semibold"
          },
          {
           "t": "Wallet",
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
         "k": "pill",
         "t": "Paid",
         "dot": true,
         "cls": "bg-oks text-okt"
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "pill",
         "t": "Out for Delivery",
         "dot": true,
         "cls": "bg-prs text-prx"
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
           "t": "Standard",
           "link": false,
           "cls": "text-tx2"
          }
         ]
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
           "tip": "View order",
           "d": "M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
           "cls": "text-tx2"
          },
          {
           "tip": "Packing slip",
           "d": "M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2M6 14h12v8H6z",
           "cls": "text-tx2"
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
           "t": "FS-10473",
           "link": true,
           "cls": "text-prx font-semibold"
          }
         ]
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "av",
         "t": "NB",
         "cls": "bg-prs text-prx"
        },
        {
         "k": "text",
         "lines": [
          {
           "t": "Neel Bhatt",
           "link": false,
           "cls": "text-tx1 font-medium"
          },
          {
           "t": "Jaipur",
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
           "t": "28 Oct, 18:05",
           "link": false,
           "cls": "text-tx2"
          }
         ]
        }
       ]
      },
      {
       "al": "right",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "1",
           "link": false,
           "cls": "text-tx1 font-medium"
          }
         ]
        }
       ]
      },
      {
       "al": "right",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "₹2,799",
           "link": false,
           "cls": "text-tx1 font-semibold"
          },
          {
           "t": "COD",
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
         "k": "pill",
         "t": "Pending",
         "dot": true,
         "cls": "bg-wns text-wnt"
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "pill",
         "t": "Shipped",
         "dot": true,
         "cls": "bg-prs text-prx"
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
           "t": "Standard",
           "link": false,
           "cls": "text-tx2"
          }
         ]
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
           "tip": "View order",
           "d": "M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
           "cls": "text-tx2"
          },
          {
           "tip": "Packing slip",
           "d": "M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2M6 14h12v8H6z",
           "cls": "text-tx2"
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
   "t": "Delivered",
   "n": "9",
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
           "t": "FS-10474",
           "link": true,
           "cls": "text-prx font-semibold"
          }
         ]
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "av",
         "t": "MI",
         "cls": "bg-prs text-prx"
        },
        {
         "k": "text",
         "lines": [
          {
           "t": "Meera Iyer",
           "link": false,
           "cls": "text-tx1 font-medium"
          },
          {
           "t": "Chennai",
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
           "t": "29 Oct, 15:33",
           "link": false,
           "cls": "text-tx2"
          }
         ]
        }
       ]
      },
      {
       "al": "right",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "2",
           "link": false,
           "cls": "text-tx1 font-medium"
          }
         ]
        }
       ]
      },
      {
       "al": "right",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "₹3,747",
           "link": false,
           "cls": "text-tx1 font-semibold"
          },
          {
           "t": "UPI",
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
         "k": "pill",
         "t": "Paid",
         "dot": true,
         "cls": "bg-oks text-okt"
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "pill",
         "t": "Delivered",
         "dot": true,
         "cls": "bg-oks text-okt"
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
           "t": "Express",
           "link": false,
           "cls": "text-tx2"
          }
         ]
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
           "tip": "View order",
           "d": "M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
           "cls": "text-tx2"
          },
          {
           "tip": "Packing slip",
           "d": "M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2M6 14h12v8H6z",
           "cls": "text-tx2"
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
           "t": "FS-10472",
           "link": true,
           "cls": "text-prx font-semibold"
          }
         ]
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "av",
         "t": "AS",
         "cls": "bg-prs text-prx"
        },
        {
         "k": "text",
         "lines": [
          {
           "t": "Arjun Singh",
           "link": false,
           "cls": "text-tx1 font-medium"
          },
          {
           "t": "Chandigarh",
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
           "t": "28 Oct, 12:47",
           "link": false,
           "cls": "text-tx2"
          }
         ]
        }
       ]
      },
      {
       "al": "right",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "2",
           "link": false,
           "cls": "text-tx1 font-medium"
          }
         ]
        }
       ]
      },
      {
       "al": "right",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "₹2,598",
           "link": false,
           "cls": "text-tx1 font-semibold"
          },
          {
           "t": "Card",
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
         "k": "pill",
         "t": "Paid",
         "dot": true,
         "cls": "bg-oks text-okt"
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "pill",
         "t": "Delivered",
         "dot": true,
         "cls": "bg-oks text-okt"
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
           "t": "Standard",
           "link": false,
           "cls": "text-tx2"
          }
         ]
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
           "tip": "View order",
           "d": "M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
           "cls": "text-tx2"
          },
          {
           "tip": "Packing slip",
           "d": "M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2M6 14h12v8H6z",
           "cls": "text-tx2"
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
           "t": "FS-10470",
           "link": true,
           "cls": "text-prx font-semibold"
          }
         ]
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "av",
         "t": "AM",
         "cls": "bg-prs text-prx"
        },
        {
         "k": "text",
         "lines": [
          {
           "t": "Aarav Mehta",
           "link": false,
           "cls": "text-tx1 font-medium"
          },
          {
           "t": "Mumbai",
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
           "t": "26 Oct, 09:58",
           "link": false,
           "cls": "text-tx2"
          }
         ]
        }
       ]
      },
      {
       "al": "right",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "2",
           "link": false,
           "cls": "text-tx1 font-medium"
          }
         ]
        }
       ]
      },
      {
       "al": "right",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "₹2,608",
           "link": false,
           "cls": "text-tx1 font-semibold"
          },
          {
           "t": "Net banking",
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
         "k": "pill",
         "t": "Paid",
         "dot": true,
         "cls": "bg-oks text-okt"
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "pill",
         "t": "Delivered",
         "dot": true,
         "cls": "bg-oks text-okt"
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
           "t": "Standard",
           "link": false,
           "cls": "text-tx2"
          }
         ]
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
           "tip": "View order",
           "d": "M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
           "cls": "text-tx2"
          },
          {
           "tip": "Packing slip",
           "d": "M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2M6 14h12v8H6z",
           "cls": "text-tx2"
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
           "t": "FS-10468",
           "link": true,
           "cls": "text-prx font-semibold"
          }
         ]
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "av",
         "t": "IN",
         "cls": "bg-prs text-prx"
        },
        {
         "k": "text",
         "lines": [
          {
           "t": "Ishita Nair",
           "link": false,
           "cls": "text-tx1 font-medium"
          },
          {
           "t": "Kochi",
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
           "t": "24 Oct, 17:40",
           "link": false,
           "cls": "text-tx2"
          }
         ]
        }
       ]
      },
      {
       "al": "right",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "1",
           "link": false,
           "cls": "text-tx1 font-medium"
          }
         ]
        }
       ]
      },
      {
       "al": "right",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "₹1,898",
           "link": false,
           "cls": "text-tx1 font-semibold"
          },
          {
           "t": "UPI",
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
         "k": "pill",
         "t": "Paid",
         "dot": true,
         "cls": "bg-oks text-okt"
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "pill",
         "t": "Delivered",
         "dot": true,
         "cls": "bg-oks text-okt"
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
           "t": "Standard",
           "link": false,
           "cls": "text-tx2"
          }
         ]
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
           "tip": "View order",
           "d": "M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
           "cls": "text-tx2"
          },
          {
           "tip": "Packing slip",
           "d": "M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2M6 14h12v8H6z",
           "cls": "text-tx2"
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
           "t": "FS-10467",
           "link": true,
           "cls": "text-prx font-semibold"
          }
         ]
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "av",
         "t": "ZK",
         "cls": "bg-prs text-prx"
        },
        {
         "k": "text",
         "lines": [
          {
           "t": "Zara Khan",
           "link": false,
           "cls": "text-tx1 font-medium"
          },
          {
           "t": "Hyderabad",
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
           "t": "23 Oct, 10:05",
           "link": false,
           "cls": "text-tx2"
          }
         ]
        }
       ]
      },
      {
       "al": "right",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "3",
           "link": false,
           "cls": "text-tx1 font-medium"
          }
         ]
        }
       ]
      },
      {
       "al": "right",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "₹2,446",
           "link": false,
           "cls": "text-tx1 font-semibold"
          },
          {
           "t": "Wallet",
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
         "k": "pill",
         "t": "Paid",
         "dot": true,
         "cls": "bg-oks text-okt"
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "pill",
         "t": "Delivered",
         "dot": true,
         "cls": "bg-oks text-okt"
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
           "t": "Standard",
           "link": false,
           "cls": "text-tx2"
          }
         ]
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
           "tip": "View order",
           "d": "M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
           "cls": "text-tx2"
          },
          {
           "tip": "Packing slip",
           "d": "M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2M6 14h12v8H6z",
           "cls": "text-tx2"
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
           "t": "FS-10466",
           "link": true,
           "cls": "text-prx font-semibold"
          }
         ]
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "av",
         "t": "DS",
         "cls": "bg-prs text-prx"
        },
        {
         "k": "text",
         "lines": [
          {
           "t": "Diya Sharma",
           "link": false,
           "cls": "text-tx1 font-medium"
          },
          {
           "t": "New Delhi",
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
           "t": "22 Oct, 21:30",
           "link": false,
           "cls": "text-tx2"
          }
         ]
        }
       ]
      },
      {
       "al": "right",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "2",
           "link": false,
           "cls": "text-tx1 font-medium"
          }
         ]
        }
       ]
      },
      {
       "al": "right",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "₹3,947",
           "link": false,
           "cls": "text-tx1 font-semibold"
          },
          {
           "t": "Card",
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
         "k": "pill",
         "t": "Paid",
         "dot": true,
         "cls": "bg-oks text-okt"
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "pill",
         "t": "Delivered",
         "dot": true,
         "cls": "bg-oks text-okt"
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
           "t": "Express",
           "link": false,
           "cls": "text-tx2"
          }
         ]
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
           "tip": "View order",
           "d": "M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
           "cls": "text-tx2"
          },
          {
           "tip": "Packing slip",
           "d": "M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2M6 14h12v8H6z",
           "cls": "text-tx2"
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
           "t": "FS-10465",
           "link": true,
           "cls": "text-prx font-semibold"
          }
         ]
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "av",
         "t": "RK",
         "cls": "bg-prs text-prx"
        },
        {
         "k": "text",
         "lines": [
          {
           "t": "Rohan Kapoor",
           "link": false,
           "cls": "text-tx1 font-medium"
          },
          {
           "t": "Pune",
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
           "t": "21 Oct, 08:44",
           "link": false,
           "cls": "text-tx2"
          }
         ]
        }
       ]
      },
      {
       "al": "right",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "1",
           "link": false,
           "cls": "text-tx1 font-medium"
          }
         ]
        }
       ]
      },
      {
       "al": "right",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "₹2,799",
           "link": false,
           "cls": "text-tx1 font-semibold"
          },
          {
           "t": "COD",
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
         "k": "pill",
         "t": "Paid",
         "dot": true,
         "cls": "bg-oks text-okt"
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "pill",
         "t": "Delivered",
         "dot": true,
         "cls": "bg-oks text-okt"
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
           "t": "Standard",
           "link": false,
           "cls": "text-tx2"
          }
         ]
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
           "tip": "View order",
           "d": "M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
           "cls": "text-tx2"
          },
          {
           "tip": "Packing slip",
           "d": "M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2M6 14h12v8H6z",
           "cls": "text-tx2"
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
           "t": "FS-10463",
           "link": true,
           "cls": "text-prx font-semibold"
          }
         ]
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "av",
         "t": "KR",
         "cls": "bg-prs text-prx"
        },
        {
         "k": "text",
         "lines": [
          {
           "t": "Kabir Rao",
           "link": false,
           "cls": "text-tx1 font-medium"
          },
          {
           "t": "Bengaluru",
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
           "t": "19 Oct, 13:27",
           "link": false,
           "cls": "text-tx2"
          }
         ]
        }
       ]
      },
      {
       "al": "right",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "2",
           "link": false,
           "cls": "text-tx1 font-medium"
          }
         ]
        }
       ]
      },
      {
       "al": "right",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "₹2,798",
           "link": false,
           "cls": "text-tx1 font-semibold"
          },
          {
           "t": "Card",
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
         "k": "pill",
         "t": "Paid",
         "dot": true,
         "cls": "bg-oks text-okt"
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "pill",
         "t": "Delivered",
         "dot": true,
         "cls": "bg-oks text-okt"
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
           "t": "Standard",
           "link": false,
           "cls": "text-tx2"
          }
         ]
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
           "tip": "View order",
           "d": "M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
           "cls": "text-tx2"
          },
          {
           "tip": "Packing slip",
           "d": "M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2M6 14h12v8H6z",
           "cls": "text-tx2"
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
           "t": "FS-10455",
           "link": true,
           "cls": "text-prx font-semibold"
          }
         ]
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "av",
         "t": "BC",
         "cls": "bg-prs text-prx"
        },
        {
         "k": "text",
         "lines": [
          {
           "t": "Bombay Closet Co.",
           "link": false,
           "cls": "text-tx1 font-medium"
          },
          {
           "t": "Mumbai",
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
           "t": "2 Oct, 12:00",
           "link": false,
           "cls": "text-tx2"
          }
         ]
        }
       ]
      },
      {
       "al": "right",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "24",
           "link": false,
           "cls": "text-tx1 font-medium"
          }
         ]
        }
       ]
      },
      {
       "al": "right",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "₹22,546",
           "link": false,
           "cls": "text-tx1 font-semibold"
          },
          {
           "t": "Net banking",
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
         "k": "pill",
         "t": "Unpaid",
         "dot": true,
         "cls": "bg-wns text-wnt"
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "pill",
         "t": "Delivered",
         "dot": true,
         "cls": "bg-oks text-okt"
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
           "t": "Standard",
           "link": false,
           "cls": "text-tx2"
          }
         ]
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
           "tip": "View order",
           "d": "M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
           "cls": "text-tx2"
          },
          {
           "tip": "Packing slip",
           "d": "M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2M6 14h12v8H6z",
           "cls": "text-tx2"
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
   "t": "Cancelled & returns",
   "n": "4",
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
           "t": "FS-10475",
           "link": true,
           "cls": "text-prx font-semibold"
          }
         ]
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "av",
         "t": "KR",
         "cls": "bg-prs text-prx"
        },
        {
         "k": "text",
         "lines": [
          {
           "t": "Kabir Rao",
           "link": false,
           "cls": "text-tx1 font-medium"
          },
          {
           "t": "Bengaluru",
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
           "t": "29 Oct, 22:51",
           "link": false,
           "cls": "text-tx2"
          }
         ]
        }
       ]
      },
      {
       "al": "right",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "2",
           "link": false,
           "cls": "text-tx1 font-medium"
          }
         ]
        }
       ]
      },
      {
       "al": "right",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "₹2,497",
           "link": false,
           "cls": "text-tx1 font-semibold"
          },
          {
           "t": "Card",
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
         "k": "pill",
         "t": "Failed",
         "dot": true,
         "cls": "bg-dgs text-dgt"
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "pill",
         "t": "Cancelled",
         "dot": true,
         "cls": "bg-nts text-ntt"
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
           "t": "Standard",
           "link": false,
           "cls": "text-tx2"
          }
         ]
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
           "tip": "View order",
           "d": "M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
           "cls": "text-tx2"
          },
          {
           "tip": "Packing slip",
           "d": "M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2M6 14h12v8H6z",
           "cls": "text-tx2"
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
           "t": "FS-10471",
           "link": true,
           "cls": "text-prx font-semibold"
          }
         ]
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "av",
         "t": "TM",
         "cls": "bg-prs text-prx"
        },
        {
         "k": "text",
         "lines": [
          {
           "t": "Tara Menon",
           "link": false,
           "cls": "text-tx1 font-medium"
          },
          {
           "t": "North Goa",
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
           "t": "27 Oct, 20:16",
           "link": false,
           "cls": "text-tx2"
          }
         ]
        }
       ]
      },
      {
       "al": "right",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "1",
           "link": false,
           "cls": "text-tx1 font-medium"
          }
         ]
        }
       ]
      },
      {
       "al": "right",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "₹1,998",
           "link": false,
           "cls": "text-tx1 font-semibold"
          },
          {
           "t": "UPI",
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
         "k": "pill",
         "t": "Refunded",
         "dot": true,
         "cls": "bg-nts text-ntt"
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "pill",
         "t": "Refunded",
         "dot": true,
         "cls": "bg-nts text-ntt"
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
           "t": "Standard",
           "link": false,
           "cls": "text-tx2"
          }
         ]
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
           "tip": "View order",
           "d": "M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
           "cls": "text-tx2"
          },
          {
           "tip": "Packing slip",
           "d": "M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2M6 14h12v8H6z",
           "cls": "text-tx2"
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
           "t": "FS-10469",
           "link": true,
           "cls": "text-prx font-semibold"
          }
         ]
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "av",
         "t": "VJ",
         "cls": "bg-prs text-prx"
        },
        {
         "k": "text",
         "lines": [
          {
           "t": "Vikram Joshi",
           "link": false,
           "cls": "text-tx1 font-medium"
          },
          {
           "t": "Ahmedabad",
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
           "t": "25 Oct, 14:12",
           "link": false,
           "cls": "text-tx2"
          }
         ]
        }
       ]
      },
      {
       "al": "right",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "1",
           "link": false,
           "cls": "text-tx1 font-medium"
          }
         ]
        }
       ]
      },
      {
       "al": "right",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "₹3,048",
           "link": false,
           "cls": "text-tx1 font-semibold"
          },
          {
           "t": "Card",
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
         "k": "pill",
         "t": "Refunded",
         "dot": true,
         "cls": "bg-nts text-ntt"
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "pill",
         "t": "Returned",
         "dot": true,
         "cls": "bg-dgs text-dgt"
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
           "t": "Express",
           "link": false,
           "cls": "text-tx2"
          }
         ]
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
           "tip": "View order",
           "d": "M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
           "cls": "text-tx2"
          },
          {
           "tip": "Packing slip",
           "d": "M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2M6 14h12v8H6z",
           "cls": "text-tx2"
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
           "t": "FS-10464",
           "link": true,
           "cls": "text-prx font-semibold"
          }
         ]
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "av",
         "t": "AD",
         "cls": "bg-prs text-prx"
        },
        {
         "k": "text",
         "lines": [
          {
           "t": "Ananya Das",
           "link": false,
           "cls": "text-tx1 font-medium"
          },
          {
           "t": "Kolkata",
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
           "t": "20 Oct, 19:19",
           "link": false,
           "cls": "text-tx2"
          }
         ]
        }
       ]
      },
      {
       "al": "right",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "1",
           "link": false,
           "cls": "text-tx1 font-medium"
          }
         ]
        }
       ]
      },
      {
       "al": "right",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "₹1,298",
           "link": false,
           "cls": "text-tx1 font-semibold"
          },
          {
           "t": "UPI",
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
         "k": "pill",
         "t": "Unpaid",
         "dot": true,
         "cls": "bg-wns text-wnt"
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "pill",
         "t": "Cancelled",
         "dot": true,
         "cls": "bg-nts text-ntt"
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
           "t": "Standard",
           "link": false,
           "cls": "text-tx2"
          }
         ]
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
           "tip": "View order",
           "d": "M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
           "cls": "text-tx2"
          },
          {
           "tip": "Packing slip",
           "d": "M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2M6 14h12v8H6z",
           "cls": "text-tx2"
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
