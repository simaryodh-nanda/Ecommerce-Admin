// Generated from the rendered design HTML. Re-run the extractor to refresh.
import type { ListSpec } from "@/components/list-page";

export const invoices: ListSpec = {
 "title": "Invoices",
 "sub": "GST invoices for every confirmed order. Open one to print, download or send it.",
 "acts": [
  {
   "t": "Export CSV",
   "pri": false,
   "d": "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3",
   "tip": "Export CSV"
  }
 ],
 "note": "",
 "stats": [
  {
   "t": "Outstanding",
   "v": "₹38,117",
   "s": "3 invoices awaiting payment",
   "sCls": "text-tx2",
   "d": "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 6v6l4 2",
   "iCls": "bg-wns text-wnt"
  },
  {
   "t": "Overdue",
   "v": "1",
   "s": "Past their due date",
   "sCls": "text-dgt",
   "d": "M10.3 3.9L1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0zM12 9v4M12 17h.01",
   "iCls": "bg-dgs text-dgt"
  },
  {
   "t": "Paid",
   "v": "₹31,164",
   "s": "11 invoices",
   "sCls": "text-okt",
   "d": "M20 6L9 17l-5-5",
   "iCls": "bg-oks text-okt"
  },
  {
   "t": "Drafts",
   "v": "1",
   "s": "Not sent yet",
   "sCls": "text-tx2",
   "d": "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M8 13h8M8 17h5",
   "iCls": "bg-nts text-ntt"
  }
 ],
 "ph": "Invoice number, order or customer",
 "filters": [],
 "count": "invoices",
 "selectable": false,
 "head": [
  {
   "t": "INVOICE",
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
   "t": "INVOICE DATE",
   "al": "left",
   "sort": true,
   "dir": "desc"
  },
  {
   "t": "DUE DATE",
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
   "n": "18",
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
           "t": "INV-2026-0429",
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
           "t": "Retail",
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
           "t": "1 Nov 2026",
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
         "k": "text",
         "lines": [
          {
           "t": "1 Nov 2026",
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
         "k": "pill",
         "t": "Draft",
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
           "tip": "View invoice",
           "d": "M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
           "cls": "text-tx2"
          },
          {
           "tip": "Send invoice",
           "d": "M22 2L11 13M22 2l-7 20-4-9-9-4z",
           "cls": "text-tx2"
          },
          {
           "tip": "Mark as paid",
           "d": "M20 6L9 17l-5-5",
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
           "t": "INV-2026-0428",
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
           "t": "Wholesale · Net 15",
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
           "t": "31 Oct 2026",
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
         "k": "text",
         "lines": [
          {
           "t": "15 Nov 2026",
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
           "t": "₹25,544",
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
         "k": "pill",
         "t": "Sent",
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
           "tip": "View invoice",
           "d": "M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
           "cls": "text-tx2"
          },
          {
           "tip": "Send invoice",
           "d": "M22 2L11 13M22 2l-7 20-4-9-9-4z",
           "cls": "text-tx2"
          },
          {
           "tip": "Mark as paid",
           "d": "M20 6L9 17l-5-5",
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
           "t": "INV-2026-0427",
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
           "t": "Retail",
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
           "t": "31 Oct 2026",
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
         "k": "text",
         "lines": [
          {
           "t": "31 Oct 2026",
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
         "k": "pill",
         "t": "Paid",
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
           "tip": "View invoice",
           "d": "M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
           "cls": "text-tx2"
          },
          {
           "tip": "Send invoice",
           "d": "M22 2L11 13M22 2l-7 20-4-9-9-4z",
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
           "t": "INV-2026-0426",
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
           "t": "Retail",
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
           "t": "30 Oct 2026",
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
         "k": "text",
         "lines": [
          {
           "t": "30 Oct 2026",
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
         "k": "pill",
         "t": "Paid",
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
           "tip": "View invoice",
           "d": "M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
           "cls": "text-tx2"
          },
          {
           "tip": "Send invoice",
           "d": "M22 2L11 13M22 2l-7 20-4-9-9-4z",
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
           "t": "INV-2026-0425",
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
           "t": "Retail",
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
           "t": "30 Oct 2026",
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
         "k": "text",
         "lines": [
          {
           "t": "30 Oct 2026",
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
         "k": "pill",
         "t": "Paid",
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
           "tip": "View invoice",
           "d": "M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
           "cls": "text-tx2"
          },
          {
           "tip": "Send invoice",
           "d": "M22 2L11 13M22 2l-7 20-4-9-9-4z",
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
           "t": "INV-2026-0424",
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
           "t": "Retail",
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
           "t": "29 Oct 2026",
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
         "k": "text",
         "lines": [
          {
           "t": "29 Oct 2026",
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
         "k": "pill",
         "t": "Paid",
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
           "tip": "View invoice",
           "d": "M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
           "cls": "text-tx2"
          },
          {
           "tip": "Send invoice",
           "d": "M22 2L11 13M22 2l-7 20-4-9-9-4z",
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
           "t": "INV-2026-0423",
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
           "t": "Retail",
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
           "t": "28 Oct 2026",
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
         "k": "text",
         "lines": [
          {
           "t": "28 Oct 2026",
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
         "k": "pill",
         "t": "Sent",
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
           "tip": "View invoice",
           "d": "M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
           "cls": "text-tx2"
          },
          {
           "tip": "Send invoice",
           "d": "M22 2L11 13M22 2l-7 20-4-9-9-4z",
           "cls": "text-tx2"
          },
          {
           "tip": "Mark as paid",
           "d": "M20 6L9 17l-5-5",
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
           "t": "INV-2026-0422",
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
           "t": "Retail",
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
           "t": "28 Oct 2026",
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
         "k": "text",
         "lines": [
          {
           "t": "28 Oct 2026",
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
         "k": "pill",
         "t": "Paid",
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
           "tip": "View invoice",
           "d": "M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
           "cls": "text-tx2"
          },
          {
           "tip": "Send invoice",
           "d": "M22 2L11 13M22 2l-7 20-4-9-9-4z",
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
           "t": "INV-2026-0421",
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
           "t": "Retail",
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
           "t": "27 Oct 2026",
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
         "k": "text",
         "lines": [
          {
           "t": "27 Oct 2026",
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
         "k": "pill",
         "t": "Refunded",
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
           "tip": "View invoice",
           "d": "M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
           "cls": "text-tx2"
          },
          {
           "tip": "Send invoice",
           "d": "M22 2L11 13M22 2l-7 20-4-9-9-4z",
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
           "t": "INV-2026-0420",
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
           "t": "Retail",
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
           "t": "26 Oct 2026",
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
         "k": "text",
         "lines": [
          {
           "t": "26 Oct 2026",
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
         "k": "pill",
         "t": "Paid",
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
           "tip": "View invoice",
           "d": "M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
           "cls": "text-tx2"
          },
          {
           "tip": "Send invoice",
           "d": "M22 2L11 13M22 2l-7 20-4-9-9-4z",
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
           "t": "INV-2026-0419",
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
           "t": "Retail",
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
           "t": "25 Oct 2026",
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
         "k": "text",
         "lines": [
          {
           "t": "25 Oct 2026",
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
         "k": "pill",
         "t": "Refunded",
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
           "tip": "View invoice",
           "d": "M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
           "cls": "text-tx2"
          },
          {
           "tip": "Send invoice",
           "d": "M22 2L11 13M22 2l-7 20-4-9-9-4z",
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
           "t": "INV-2026-0418",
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
           "t": "Retail",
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
           "t": "24 Oct 2026",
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
         "k": "text",
         "lines": [
          {
           "t": "24 Oct 2026",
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
         "k": "pill",
         "t": "Paid",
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
           "tip": "View invoice",
           "d": "M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
           "cls": "text-tx2"
          },
          {
           "tip": "Send invoice",
           "d": "M22 2L11 13M22 2l-7 20-4-9-9-4z",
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
           "t": "INV-2026-0417",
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
           "t": "Retail",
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
           "t": "23 Oct 2026",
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
         "k": "text",
         "lines": [
          {
           "t": "23 Oct 2026",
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
         "k": "pill",
         "t": "Paid",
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
           "tip": "View invoice",
           "d": "M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
           "cls": "text-tx2"
          },
          {
           "tip": "Send invoice",
           "d": "M22 2L11 13M22 2l-7 20-4-9-9-4z",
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
           "t": "INV-2026-0416",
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
           "t": "Retail",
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
           "t": "22 Oct 2026",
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
         "k": "text",
         "lines": [
          {
           "t": "22 Oct 2026",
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
         "k": "pill",
         "t": "Paid",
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
           "tip": "View invoice",
           "d": "M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
           "cls": "text-tx2"
          },
          {
           "tip": "Send invoice",
           "d": "M22 2L11 13M22 2l-7 20-4-9-9-4z",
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
           "t": "INV-2026-0415",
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
           "t": "Retail",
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
           "t": "21 Oct 2026",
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
         "k": "text",
         "lines": [
          {
           "t": "21 Oct 2026",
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
         "k": "pill",
         "t": "Paid",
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
           "tip": "View invoice",
           "d": "M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
           "cls": "text-tx2"
          },
          {
           "tip": "Send invoice",
           "d": "M22 2L11 13M22 2l-7 20-4-9-9-4z",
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
           "t": "INV-2026-0414",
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
           "t": "Retail",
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
           "t": "20 Oct 2026",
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
         "k": "text",
         "lines": [
          {
           "t": "20 Oct 2026",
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
         "k": "pill",
         "t": "Cancelled",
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
           "tip": "View invoice",
           "d": "M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
           "cls": "text-tx2"
          },
          {
           "tip": "Send invoice",
           "d": "M22 2L11 13M22 2l-7 20-4-9-9-4z",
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
           "t": "INV-2026-0413",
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
           "t": "Retail",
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
           "t": "19 Oct 2026",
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
         "k": "text",
         "lines": [
          {
           "t": "19 Oct 2026",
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
         "k": "pill",
         "t": "Paid",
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
           "tip": "View invoice",
           "d": "M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
           "cls": "text-tx2"
          },
          {
           "tip": "Send invoice",
           "d": "M22 2L11 13M22 2l-7 20-4-9-9-4z",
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
           "t": "INV-2026-0412",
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
           "t": "Wholesale · Net 15",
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
           "t": "2 Oct 2026",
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
         "k": "text",
         "lines": [
          {
           "t": "17 Oct 2026",
           "link": false,
           "cls": "text-dgt"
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
         "t": "Overdue",
         "dot": true,
         "cls": "bg-dgs text-dgt"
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
           "tip": "View invoice",
           "d": "M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
           "cls": "text-tx2"
          },
          {
           "tip": "Send invoice",
           "d": "M22 2L11 13M22 2l-7 20-4-9-9-4z",
           "cls": "text-tx2"
          },
          {
           "tip": "Mark as paid",
           "d": "M20 6L9 17l-5-5",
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
   "t": "Draft",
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
           "t": "INV-2026-0414",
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
           "t": "Retail",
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
           "t": "20 Oct 2026",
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
         "k": "text",
         "lines": [
          {
           "t": "20 Oct 2026",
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
         "k": "pill",
         "t": "Cancelled",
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
           "tip": "View invoice",
           "d": "M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
           "cls": "text-tx2"
          },
          {
           "tip": "Send invoice",
           "d": "M22 2L11 13M22 2l-7 20-4-9-9-4z",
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
   "t": "Sent",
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
           "t": "INV-2026-0421",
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
           "t": "Retail",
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
           "t": "27 Oct 2026",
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
         "k": "text",
         "lines": [
          {
           "t": "27 Oct 2026",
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
         "k": "pill",
         "t": "Refunded",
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
           "tip": "View invoice",
           "d": "M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
           "cls": "text-tx2"
          },
          {
           "tip": "Send invoice",
           "d": "M22 2L11 13M22 2l-7 20-4-9-9-4z",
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
           "t": "INV-2026-0419",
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
           "t": "Retail",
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
           "t": "25 Oct 2026",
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
         "k": "text",
         "lines": [
          {
           "t": "25 Oct 2026",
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
         "k": "pill",
         "t": "Refunded",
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
           "tip": "View invoice",
           "d": "M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
           "cls": "text-tx2"
          },
          {
           "tip": "Send invoice",
           "d": "M22 2L11 13M22 2l-7 20-4-9-9-4z",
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
   "t": "Paid",
   "n": "11",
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
           "t": "INV-2026-0427",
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
           "t": "Retail",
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
           "t": "31 Oct 2026",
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
         "k": "text",
         "lines": [
          {
           "t": "31 Oct 2026",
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
         "k": "pill",
         "t": "Paid",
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
           "tip": "View invoice",
           "d": "M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
           "cls": "text-tx2"
          },
          {
           "tip": "Send invoice",
           "d": "M22 2L11 13M22 2l-7 20-4-9-9-4z",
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
           "t": "INV-2026-0426",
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
           "t": "Retail",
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
           "t": "30 Oct 2026",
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
         "k": "text",
         "lines": [
          {
           "t": "30 Oct 2026",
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
         "k": "pill",
         "t": "Paid",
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
           "tip": "View invoice",
           "d": "M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
           "cls": "text-tx2"
          },
          {
           "tip": "Send invoice",
           "d": "M22 2L11 13M22 2l-7 20-4-9-9-4z",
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
           "t": "INV-2026-0425",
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
           "t": "Retail",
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
           "t": "30 Oct 2026",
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
         "k": "text",
         "lines": [
          {
           "t": "30 Oct 2026",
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
         "k": "pill",
         "t": "Paid",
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
           "tip": "View invoice",
           "d": "M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
           "cls": "text-tx2"
          },
          {
           "tip": "Send invoice",
           "d": "M22 2L11 13M22 2l-7 20-4-9-9-4z",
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
           "t": "INV-2026-0424",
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
           "t": "Retail",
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
           "t": "29 Oct 2026",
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
         "k": "text",
         "lines": [
          {
           "t": "29 Oct 2026",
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
         "k": "pill",
         "t": "Paid",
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
           "tip": "View invoice",
           "d": "M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
           "cls": "text-tx2"
          },
          {
           "tip": "Send invoice",
           "d": "M22 2L11 13M22 2l-7 20-4-9-9-4z",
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
           "t": "INV-2026-0422",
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
           "t": "Retail",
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
           "t": "28 Oct 2026",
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
         "k": "text",
         "lines": [
          {
           "t": "28 Oct 2026",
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
         "k": "pill",
         "t": "Paid",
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
           "tip": "View invoice",
           "d": "M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
           "cls": "text-tx2"
          },
          {
           "tip": "Send invoice",
           "d": "M22 2L11 13M22 2l-7 20-4-9-9-4z",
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
           "t": "INV-2026-0420",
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
           "t": "Retail",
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
           "t": "26 Oct 2026",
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
         "k": "text",
         "lines": [
          {
           "t": "26 Oct 2026",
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
         "k": "pill",
         "t": "Paid",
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
           "tip": "View invoice",
           "d": "M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
           "cls": "text-tx2"
          },
          {
           "tip": "Send invoice",
           "d": "M22 2L11 13M22 2l-7 20-4-9-9-4z",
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
           "t": "INV-2026-0418",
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
           "t": "Retail",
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
           "t": "24 Oct 2026",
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
         "k": "text",
         "lines": [
          {
           "t": "24 Oct 2026",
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
         "k": "pill",
         "t": "Paid",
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
           "tip": "View invoice",
           "d": "M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
           "cls": "text-tx2"
          },
          {
           "tip": "Send invoice",
           "d": "M22 2L11 13M22 2l-7 20-4-9-9-4z",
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
           "t": "INV-2026-0417",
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
           "t": "Retail",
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
           "t": "23 Oct 2026",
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
         "k": "text",
         "lines": [
          {
           "t": "23 Oct 2026",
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
         "k": "pill",
         "t": "Paid",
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
           "tip": "View invoice",
           "d": "M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
           "cls": "text-tx2"
          },
          {
           "tip": "Send invoice",
           "d": "M22 2L11 13M22 2l-7 20-4-9-9-4z",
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
           "t": "INV-2026-0416",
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
           "t": "Retail",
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
           "t": "22 Oct 2026",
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
         "k": "text",
         "lines": [
          {
           "t": "22 Oct 2026",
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
         "k": "pill",
         "t": "Paid",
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
           "tip": "View invoice",
           "d": "M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
           "cls": "text-tx2"
          },
          {
           "tip": "Send invoice",
           "d": "M22 2L11 13M22 2l-7 20-4-9-9-4z",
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
           "t": "INV-2026-0415",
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
           "t": "Retail",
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
           "t": "21 Oct 2026",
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
         "k": "text",
         "lines": [
          {
           "t": "21 Oct 2026",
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
         "k": "pill",
         "t": "Paid",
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
           "tip": "View invoice",
           "d": "M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
           "cls": "text-tx2"
          },
          {
           "tip": "Send invoice",
           "d": "M22 2L11 13M22 2l-7 20-4-9-9-4z",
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
           "t": "INV-2026-0413",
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
           "t": "Retail",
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
           "t": "19 Oct 2026",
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
         "k": "text",
         "lines": [
          {
           "t": "19 Oct 2026",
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
         "k": "pill",
         "t": "Paid",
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
           "tip": "View invoice",
           "d": "M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
           "cls": "text-tx2"
          },
          {
           "tip": "Send invoice",
           "d": "M22 2L11 13M22 2l-7 20-4-9-9-4z",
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
   "t": "Overdue",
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
           "t": "INV-2026-0414",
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
           "t": "Retail",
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
           "t": "20 Oct 2026",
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
         "k": "text",
         "lines": [
          {
           "t": "20 Oct 2026",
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
         "k": "pill",
         "t": "Cancelled",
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
           "tip": "View invoice",
           "d": "M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
           "cls": "text-tx2"
          },
          {
           "tip": "Send invoice",
           "d": "M22 2L11 13M22 2l-7 20-4-9-9-4z",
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
   "t": "Cancelled",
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
           "t": "INV-2026-0414",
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
           "t": "Retail",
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
           "t": "20 Oct 2026",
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
         "k": "text",
         "lines": [
          {
           "t": "20 Oct 2026",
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
         "k": "pill",
         "t": "Cancelled",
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
           "tip": "View invoice",
           "d": "M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
           "cls": "text-tx2"
          },
          {
           "tip": "Send invoice",
           "d": "M22 2L11 13M22 2l-7 20-4-9-9-4z",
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
   "t": "Refunded",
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
           "t": "INV-2026-0421",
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
           "t": "Retail",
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
           "t": "27 Oct 2026",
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
         "k": "text",
         "lines": [
          {
           "t": "27 Oct 2026",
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
         "k": "pill",
         "t": "Refunded",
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
           "tip": "View invoice",
           "d": "M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
           "cls": "text-tx2"
          },
          {
           "tip": "Send invoice",
           "d": "M22 2L11 13M22 2l-7 20-4-9-9-4z",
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
           "t": "INV-2026-0419",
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
           "t": "Retail",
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
           "t": "25 Oct 2026",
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
         "k": "text",
         "lines": [
          {
           "t": "25 Oct 2026",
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
         "k": "pill",
         "t": "Refunded",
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
           "tip": "View invoice",
           "d": "M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
           "cls": "text-tx2"
          },
          {
           "tip": "Send invoice",
           "d": "M22 2L11 13M22 2l-7 20-4-9-9-4z",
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
