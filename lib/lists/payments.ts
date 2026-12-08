// Generated from the rendered design HTML. Re-run the extractor to refresh.
import type { ListSpec } from "@/components/list-page";

export const payments: ListSpec = {
 "title": "Payments & transactions",
 "sub": "Every payment attempt, collection and refund across your orders.",
 "acts": [
  {
   "t": "Export CSV",
   "pri": false,
   "d": "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3",
   "tip": "Export CSV"
  }
 ],
 "note": "Sample data. No payment gateway (Razorpay, PayU, Cashfree…) is connected in this prototype — these records come from the orders, and refunds you record don’t move money.",
 "stats": [
  {
   "t": "Collected",
   "v": "₹53,927",
   "s": "16 successful payments",
   "sCls": "text-okt",
   "d": "M6 3h12M6 8h12M6 13l8.5 8M6 13h3a5 5 0 0 0 0-10",
   "iCls": "bg-oks text-okt"
  },
  {
   "t": "Failed",
   "v": "3",
   "s": "₹6,423 not captured",
   "sCls": "text-dgt",
   "d": "M18 6L6 18M6 6l12 12",
   "iCls": "bg-dgs text-dgt"
  },
  {
   "t": "Pending",
   "v": "₹2,799",
   "s": "1 awaiting (COD and manual)",
   "sCls": "text-wnt",
   "d": "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 6v6l4 2",
   "iCls": "bg-wns text-wnt"
  },
  {
   "t": "Refunded",
   "v": "₹5,046",
   "s": "2 refunds",
   "sCls": "text-tx2",
   "d": "M3 7v6h6M3 13a9 9 0 1 0 3-7.7L3 8",
   "iCls": "bg-nts text-ntt"
  }
 ],
 "ph": "Transaction, order or customer",
 "filters": [
  {
   "lab": "Method",
   "opts": [
    "Any method",
    "UPI",
    "Card",
    "Net banking",
    "COD",
    "Wallet"
   ]
  }
 ],
 "count": "transactions",
 "selectable": false,
 "head": [
  {
   "t": "TRANSACTION",
   "al": "left",
   "sort": true,
   "dir": ""
  },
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
   "t": "METHOD",
   "al": "left",
   "sort": true,
   "dir": ""
  },
  {
   "t": "AMOUNT",
   "al": "right",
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
   "t": "STATUS",
   "al": "left",
   "sort": true,
   "dir": ""
  }
 ],
 "tabs": [
  {
   "t": "All",
   "n": "22",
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
           "t": "TXN-88424",
           "link": false,
           "cls": "text-tx1 font-semibold"
          },
          {
           "t": "Refund to original method",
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
           "t": "UPI",
           "link": false,
           "cls": "text-tx1"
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
           "t": "−₹1,998",
           "link": false,
           "cls": "text-dgt font-semibold"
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
           "t": "3 Nov, 04:16",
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
         "t": "Refunded",
         "dot": true,
         "cls": "bg-nts text-ntt"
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
           "t": "TXN-88412",
           "link": false,
           "cls": "text-tx1 font-semibold"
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
           "t": "UPI",
           "link": false,
           "cls": "text-tx1"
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
           "t": "1 Nov, 10:43",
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
         "t": "Success",
         "dot": true,
         "cls": "bg-oks text-okt"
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
           "t": "TXN-88413",
           "link": false,
           "cls": "text-tx1 font-semibold"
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
           "t": "Credit / debit card",
           "link": false,
           "cls": "text-tx1"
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
           "t": "1 Nov, 09:16",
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
         "t": "Success",
         "dot": true,
         "cls": "bg-oks text-okt"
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
           "t": "TXN-88427",
           "link": false,
           "cls": "text-tx1 font-semibold"
          },
          {
           "t": "Refund to original method",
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
           "t": "Credit / debit card",
           "link": false,
           "cls": "text-tx1"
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
           "t": "−₹3,048",
           "link": false,
           "cls": "text-dgt font-semibold"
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
           "t": "31 Oct, 22:12",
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
         "t": "Refunded",
         "dot": true,
         "cls": "bg-nts text-ntt"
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
           "t": "TXN-88414",
           "link": false,
           "cls": "text-tx1 font-semibold"
          },
          {
           "t": "50% advance — wholesale terms",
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
           "t": "Net banking",
           "link": false,
           "cls": "text-tx1"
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
           "t": "₹12,772",
           "link": false,
           "cls": "text-tx1 font-semibold"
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
           "t": "31 Oct, 16:31",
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
         "t": "Success",
         "dot": true,
         "cls": "bg-oks text-okt"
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
           "t": "TXN-88416",
           "link": false,
           "cls": "text-tx1 font-semibold"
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
           "t": "Credit / debit card",
           "link": false,
           "cls": "text-tx1"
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
           "t": "31 Oct, 13:03",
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
         "t": "Success",
         "dot": true,
         "cls": "bg-oks text-okt"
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
           "t": "TXN-88415",
           "link": false,
           "cls": "text-tx1 font-semibold"
          },
          {
           "t": "Card declined by issuing bank",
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
           "t": "Credit / debit card",
           "link": false,
           "cls": "text-tx1"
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
           "t": "31 Oct, 12:59",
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
         "t": "Failed",
         "dot": true,
         "cls": "bg-dgs text-dgt"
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
           "t": "TXN-88417",
           "link": false,
           "cls": "text-tx1 font-semibold"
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
           "t": "UPI",
           "link": false,
           "cls": "text-tx1"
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
           "t": "30 Oct, 19:45",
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
         "t": "Success",
         "dot": true,
         "cls": "bg-oks text-okt"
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
           "t": "TXN-88418",
           "link": false,
           "cls": "text-tx1 font-semibold"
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
           "t": "Wallet",
           "link": false,
           "cls": "text-tx1"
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
           "t": "30 Oct, 11:21",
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
         "t": "Success",
         "dot": true,
         "cls": "bg-oks text-okt"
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
           "t": "TXN-88419",
           "link": false,
           "cls": "text-tx1 font-semibold"
          },
          {
           "t": "Payment not completed",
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
           "t": "Credit / debit card",
           "link": false,
           "cls": "text-tx1"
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
           "t": "29 Oct, 22:52",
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
         "t": "Failed",
         "dot": true,
         "cls": "bg-dgs text-dgt"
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
           "t": "TXN-88420",
           "link": false,
           "cls": "text-tx1 font-semibold"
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
           "t": "UPI",
           "link": false,
           "cls": "text-tx1"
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
           "t": "29 Oct, 15:34",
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
         "t": "Success",
         "dot": true,
         "cls": "bg-oks text-okt"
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
           "t": "TXN-88421",
           "link": false,
           "cls": "text-tx1 font-semibold"
          },
          {
           "t": "Collect on delivery",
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
           "t": "Cash on delivery",
           "link": false,
           "cls": "text-tx1"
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
           "t": "28 Oct, 18:06",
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
         "t": "Pending",
         "dot": true,
         "cls": "bg-wns text-wnt"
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
           "t": "TXN-88422",
           "link": false,
           "cls": "text-tx1 font-semibold"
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
           "t": "Credit / debit card",
           "link": false,
           "cls": "text-tx1"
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
           "t": "28 Oct, 12:48",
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
         "t": "Success",
         "dot": true,
         "cls": "bg-oks text-okt"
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
           "t": "TXN-88423",
           "link": false,
           "cls": "text-tx1 font-semibold"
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
           "t": "UPI",
           "link": false,
           "cls": "text-tx1"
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
           "t": "27 Oct, 20:17",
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
         "t": "Success",
         "dot": true,
         "cls": "bg-oks text-okt"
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
           "t": "TXN-88425",
           "link": false,
           "cls": "text-tx1 font-semibold"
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
           "t": "Net banking",
           "link": false,
           "cls": "text-tx1"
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
           "t": "26 Oct, 09:59",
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
         "t": "Success",
         "dot": true,
         "cls": "bg-oks text-okt"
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
           "t": "TXN-88426",
           "link": false,
           "cls": "text-tx1 font-semibold"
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
           "t": "Credit / debit card",
           "link": false,
           "cls": "text-tx1"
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
           "t": "25 Oct, 14:13",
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
         "t": "Success",
         "dot": true,
         "cls": "bg-oks text-okt"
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
           "t": "TXN-88428",
           "link": false,
           "cls": "text-tx1 font-semibold"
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
           "t": "UPI",
           "link": false,
           "cls": "text-tx1"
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
           "t": "24 Oct, 17:41",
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
         "t": "Success",
         "dot": true,
         "cls": "bg-oks text-okt"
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
           "t": "TXN-88431",
           "link": false,
           "cls": "text-tx1 font-semibold"
          },
          {
           "t": "Cash collected by courier",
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
           "t": "Cash on delivery",
           "link": false,
           "cls": "text-tx1"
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
           "t": "24 Oct, 04:44",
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
         "t": "Success",
         "dot": true,
         "cls": "bg-oks text-okt"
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
           "t": "TXN-88429",
           "link": false,
           "cls": "text-tx1 font-semibold"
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
           "t": "Wallet",
           "link": false,
           "cls": "text-tx1"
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
           "t": "23 Oct, 10:06",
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
         "t": "Success",
         "dot": true,
         "cls": "bg-oks text-okt"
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
           "t": "TXN-88430",
           "link": false,
           "cls": "text-tx1 font-semibold"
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
           "t": "Credit / debit card",
           "link": false,
           "cls": "text-tx1"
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
           "t": "22 Oct, 21:31",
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
         "t": "Success",
         "dot": true,
         "cls": "bg-oks text-okt"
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
           "t": "TXN-88432",
           "link": false,
           "cls": "text-tx1 font-semibold"
          },
          {
           "t": "Payment not completed",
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
           "t": "UPI",
           "link": false,
           "cls": "text-tx1"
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
           "t": "20 Oct, 19:20",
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
         "t": "Failed",
         "dot": true,
         "cls": "bg-dgs text-dgt"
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
           "t": "TXN-88433",
           "link": false,
           "cls": "text-tx1 font-semibold"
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
           "t": "Credit / debit card",
           "link": false,
           "cls": "text-tx1"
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
           "t": "19 Oct, 13:28",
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
         "t": "Success",
         "dot": true,
         "cls": "bg-oks text-okt"
        }
       ]
      }
     ]
    }
   ]
  },
  {
   "t": "Successful",
   "n": "16",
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
           "t": "TXN-88412",
           "link": false,
           "cls": "text-tx1 font-semibold"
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
           "t": "UPI",
           "link": false,
           "cls": "text-tx1"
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
           "t": "1 Nov, 10:43",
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
         "t": "Success",
         "dot": true,
         "cls": "bg-oks text-okt"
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
           "t": "TXN-88413",
           "link": false,
           "cls": "text-tx1 font-semibold"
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
           "t": "Credit / debit card",
           "link": false,
           "cls": "text-tx1"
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
           "t": "1 Nov, 09:16",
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
         "t": "Success",
         "dot": true,
         "cls": "bg-oks text-okt"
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
           "t": "TXN-88414",
           "link": false,
           "cls": "text-tx1 font-semibold"
          },
          {
           "t": "50% advance — wholesale terms",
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
           "t": "Net banking",
           "link": false,
           "cls": "text-tx1"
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
           "t": "₹12,772",
           "link": false,
           "cls": "text-tx1 font-semibold"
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
           "t": "31 Oct, 16:31",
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
         "t": "Success",
         "dot": true,
         "cls": "bg-oks text-okt"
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
           "t": "TXN-88416",
           "link": false,
           "cls": "text-tx1 font-semibold"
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
           "t": "Credit / debit card",
           "link": false,
           "cls": "text-tx1"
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
           "t": "31 Oct, 13:03",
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
         "t": "Success",
         "dot": true,
         "cls": "bg-oks text-okt"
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
           "t": "TXN-88417",
           "link": false,
           "cls": "text-tx1 font-semibold"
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
           "t": "UPI",
           "link": false,
           "cls": "text-tx1"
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
           "t": "30 Oct, 19:45",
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
         "t": "Success",
         "dot": true,
         "cls": "bg-oks text-okt"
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
           "t": "TXN-88418",
           "link": false,
           "cls": "text-tx1 font-semibold"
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
           "t": "Wallet",
           "link": false,
           "cls": "text-tx1"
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
           "t": "30 Oct, 11:21",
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
         "t": "Success",
         "dot": true,
         "cls": "bg-oks text-okt"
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
           "t": "TXN-88420",
           "link": false,
           "cls": "text-tx1 font-semibold"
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
           "t": "UPI",
           "link": false,
           "cls": "text-tx1"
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
           "t": "29 Oct, 15:34",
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
         "t": "Success",
         "dot": true,
         "cls": "bg-oks text-okt"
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
           "t": "TXN-88422",
           "link": false,
           "cls": "text-tx1 font-semibold"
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
           "t": "Credit / debit card",
           "link": false,
           "cls": "text-tx1"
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
           "t": "28 Oct, 12:48",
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
         "t": "Success",
         "dot": true,
         "cls": "bg-oks text-okt"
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
           "t": "TXN-88423",
           "link": false,
           "cls": "text-tx1 font-semibold"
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
           "t": "UPI",
           "link": false,
           "cls": "text-tx1"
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
           "t": "27 Oct, 20:17",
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
         "t": "Success",
         "dot": true,
         "cls": "bg-oks text-okt"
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
           "t": "TXN-88425",
           "link": false,
           "cls": "text-tx1 font-semibold"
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
           "t": "Net banking",
           "link": false,
           "cls": "text-tx1"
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
           "t": "26 Oct, 09:59",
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
         "t": "Success",
         "dot": true,
         "cls": "bg-oks text-okt"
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
           "t": "TXN-88426",
           "link": false,
           "cls": "text-tx1 font-semibold"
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
           "t": "Credit / debit card",
           "link": false,
           "cls": "text-tx1"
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
           "t": "25 Oct, 14:13",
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
         "t": "Success",
         "dot": true,
         "cls": "bg-oks text-okt"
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
           "t": "TXN-88428",
           "link": false,
           "cls": "text-tx1 font-semibold"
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
           "t": "UPI",
           "link": false,
           "cls": "text-tx1"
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
           "t": "24 Oct, 17:41",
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
         "t": "Success",
         "dot": true,
         "cls": "bg-oks text-okt"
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
           "t": "TXN-88431",
           "link": false,
           "cls": "text-tx1 font-semibold"
          },
          {
           "t": "Cash collected by courier",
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
           "t": "Cash on delivery",
           "link": false,
           "cls": "text-tx1"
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
           "t": "24 Oct, 04:44",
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
         "t": "Success",
         "dot": true,
         "cls": "bg-oks text-okt"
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
           "t": "TXN-88429",
           "link": false,
           "cls": "text-tx1 font-semibold"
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
           "t": "Wallet",
           "link": false,
           "cls": "text-tx1"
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
           "t": "23 Oct, 10:06",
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
         "t": "Success",
         "dot": true,
         "cls": "bg-oks text-okt"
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
           "t": "TXN-88430",
           "link": false,
           "cls": "text-tx1 font-semibold"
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
           "t": "Credit / debit card",
           "link": false,
           "cls": "text-tx1"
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
           "t": "22 Oct, 21:31",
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
         "t": "Success",
         "dot": true,
         "cls": "bg-oks text-okt"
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
           "t": "TXN-88433",
           "link": false,
           "cls": "text-tx1 font-semibold"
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
           "t": "Credit / debit card",
           "link": false,
           "cls": "text-tx1"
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
           "t": "19 Oct, 13:28",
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
         "t": "Success",
         "dot": true,
         "cls": "bg-oks text-okt"
        }
       ]
      }
     ]
    }
   ]
  },
  {
   "t": "Failed",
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
           "t": "TXN-88415",
           "link": false,
           "cls": "text-tx1 font-semibold"
          },
          {
           "t": "Card declined by issuing bank",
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
           "t": "Credit / debit card",
           "link": false,
           "cls": "text-tx1"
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
           "t": "31 Oct, 12:59",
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
         "t": "Failed",
         "dot": true,
         "cls": "bg-dgs text-dgt"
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
           "t": "TXN-88419",
           "link": false,
           "cls": "text-tx1 font-semibold"
          },
          {
           "t": "Payment not completed",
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
           "t": "Credit / debit card",
           "link": false,
           "cls": "text-tx1"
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
           "t": "29 Oct, 22:52",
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
         "t": "Failed",
         "dot": true,
         "cls": "bg-dgs text-dgt"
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
           "t": "TXN-88432",
           "link": false,
           "cls": "text-tx1 font-semibold"
          },
          {
           "t": "Payment not completed",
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
           "t": "UPI",
           "link": false,
           "cls": "text-tx1"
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
           "t": "20 Oct, 19:20",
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
         "t": "Failed",
         "dot": true,
         "cls": "bg-dgs text-dgt"
        }
       ]
      }
     ]
    }
   ]
  },
  {
   "t": "Pending",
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
           "t": "TXN-88421",
           "link": false,
           "cls": "text-tx1 font-semibold"
          },
          {
           "t": "Collect on delivery",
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
           "t": "Cash on delivery",
           "link": false,
           "cls": "text-tx1"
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
           "t": "28 Oct, 18:06",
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
         "t": "Pending",
         "dot": true,
         "cls": "bg-wns text-wnt"
        }
       ]
      }
     ]
    }
   ]
  },
  {
   "t": "Refunds",
   "n": "2",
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
           "t": "TXN-88424",
           "link": false,
           "cls": "text-tx1 font-semibold"
          },
          {
           "t": "Refund to original method",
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
           "t": "UPI",
           "link": false,
           "cls": "text-tx1"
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
           "t": "−₹1,998",
           "link": false,
           "cls": "text-dgt font-semibold"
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
           "t": "3 Nov, 04:16",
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
         "t": "Refunded",
         "dot": true,
         "cls": "bg-nts text-ntt"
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
           "t": "TXN-88427",
           "link": false,
           "cls": "text-tx1 font-semibold"
          },
          {
           "t": "Refund to original method",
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
           "t": "Credit / debit card",
           "link": false,
           "cls": "text-tx1"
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
           "t": "−₹3,048",
           "link": false,
           "cls": "text-dgt font-semibold"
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
           "t": "31 Oct, 22:12",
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
         "t": "Refunded",
         "dot": true,
         "cls": "bg-nts text-ntt"
        }
       ]
      }
     ]
    }
   ]
  }
 ],
 "rows": [],
 "defaultTab": 0,
 "routeTabs": {
  "refunds": 4
 }
};
