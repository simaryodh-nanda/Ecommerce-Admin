// Generated from the rendered design HTML. Re-run the extractor to refresh.
import type { ListSpec } from "@/components/list-page";

export const shoppingCarts: ListSpec = {
 "title": "Shopping carts",
 "sub": "Live and recent carts from the storefront. Open a cart to edit it, apply a coupon, nudge the customer or turn it into an order.",
 "acts": [],
 "note": "",
 "stats": [
  {
   "t": "Active carts",
   "v": "₹6,745",
   "s": "2 shoppers right now",
   "sCls": "text-tx2",
   "d": "M9 21a1 1 0 1 0 0-2 1 1 0 0 0 0 2zM20 21a1 1 0 1 0 0-2 1 1 0 0 0 0 2zM1 1h4l2.7 13.4a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 2-1.6L23 6H6",
   "iCls": "bg-prs text-prx"
  },
  {
   "t": "Abandoned",
   "v": "₹9,805",
   "s": "3 carts to recover",
   "sCls": "text-wnt",
   "d": "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 6v6l4 2",
   "iCls": "bg-wns text-wnt"
  },
  {
   "t": "Converted",
   "v": "2",
   "s": "Became orders",
   "sCls": "text-okt",
   "d": "M20 6L9 17l-5-5",
   "iCls": "bg-oks text-okt"
  },
  {
   "t": "Recovery rate",
   "v": "40%",
   "s": "Converted ÷ (converted + abandoned)",
   "sCls": "text-tx2",
   "d": "M22 7l-8.5 8.5-5-5L2 17M16 7h6v6",
   "iCls": "bg-infos text-infot"
  }
 ],
 "ph": "Cart ID, customer or email",
 "filters": [],
 "count": "carts",
 "selectable": false,
 "head": [
  {
   "t": "CART",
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
   "t": "ITEMS",
   "al": "right",
   "sort": true,
   "dir": ""
  },
  {
   "t": "SUBTOTAL",
   "al": "right",
   "sort": true,
   "dir": ""
  },
  {
   "t": "DISCOUNT",
   "al": "right",
   "sort": true,
   "dir": ""
  },
  {
   "t": "GST",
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
   "t": "CREATED",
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
           "t": "CRT-5208",
           "link": true,
           "cls": "text-prx font-semibold"
          },
          {
           "t": "Updated 32m ago",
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
           "t": "kabir.rao@gmail.com",
           "link": false,
           "cls": "text-tx2 text-[12.5px]"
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
          },
          {
           "t": "Patron, Bad",
           "link": false,
           "cls": "text-tx2 text-[12.5px]"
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
           "t": "₹3,798",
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
           "t": "—",
           "link": false,
           "cls": "text-tx3"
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
           "t": "₹407",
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
           "t": "₹3,798",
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
           "t": "1 Nov, 08:12",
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
           "tip": "View cart",
           "d": "M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
           "cls": "text-tx2"
          },
          {
           "tip": "Contact customer",
           "d": "M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM22 6l-10 7L2 6",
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
           "t": "CRT-5201",
           "link": true,
           "cls": "text-prx font-semibold"
          },
          {
           "t": "Updated 48m ago",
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
           "t": "aarav.mehta@gmail.com",
           "link": false,
           "cls": "text-tx2 text-[12.5px]"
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
          },
          {
           "t": "Bad, Halo",
           "link": false,
           "cls": "text-tx2 text-[12.5px]"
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
           "t": "—",
           "link": false,
           "cls": "text-tx3"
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
           "t": "₹300",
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
         "k": "text",
         "lines": [
          {
           "t": "1 Nov, 10:20",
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
         "t": "Converted",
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
           "tip": "View cart",
           "d": "M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
           "cls": "text-tx2"
          },
          {
           "tip": "Contact customer",
           "d": "M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM22 6l-10 7L2 6",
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
           "t": "CRT-5205",
           "link": true,
           "cls": "text-prx font-semibold"
          },
          {
           "t": "Updated 2h ago",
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
           "t": "ishita.nair@yahoo.com",
           "link": false,
           "cls": "text-tx2 text-[12.5px]"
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
          },
          {
           "t": "Patron",
           "link": false,
           "cls": "text-tx2 text-[12.5px]"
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
           "t": "₹1,999",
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
           "t": "−₹200",
           "link": false,
           "cls": "text-okt"
          },
          {
           "t": "SAINTS10",
           "link": false,
           "cls": "text-tx2 text-[12.5px]"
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
           "t": "₹193",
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
         "k": "text",
         "lines": [
          {
           "t": "1 Nov, 08:51",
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
         "t": "Converted",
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
           "tip": "View cart",
           "d": "M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
           "cls": "text-tx2"
          },
          {
           "tip": "Contact customer",
           "d": "M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM22 6l-10 7L2 6",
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
           "t": "CRT-5202",
           "link": true,
           "cls": "text-prx font-semibold"
          },
          {
           "t": "Updated 4h ago",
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
           "t": "meera.iyer@gmail.com",
           "link": false,
           "cls": "text-tx2 text-[12.5px]"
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
          },
          {
           "t": "Altar, Sinner",
           "link": false,
           "cls": "text-tx2 text-[12.5px]"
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
           "t": "₹2,947",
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
           "t": "—",
           "link": false,
           "cls": "text-tx3"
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
           "t": "₹316",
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
           "t": "₹2,947",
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
           "t": "31 Oct, 23:10",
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
           "tip": "View cart",
           "d": "M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
           "cls": "text-tx2"
          },
          {
           "tip": "Contact customer",
           "d": "M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM22 6l-10 7L2 6",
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
           "t": "CRT-5207",
           "link": true,
           "cls": "text-prx font-semibold"
          },
          {
           "t": "Updated 2 days ago",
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
           "t": "ananya.das@gmail.com",
           "link": false,
           "cls": "text-tx2 text-[12.5px]"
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
          },
          {
           "t": "Confession",
           "link": false,
           "cls": "text-tx2 text-[12.5px]"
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
           "t": "—",
           "link": false,
           "cls": "text-tx3"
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
           "t": "₹300",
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
         "k": "text",
         "lines": [
          {
           "t": "30 Oct, 22:40",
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
         "t": "Abandoned",
         "dot": true,
         "cls": "bg-wns text-wnt"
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
           "tip": "View cart",
           "d": "M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
           "cls": "text-tx2"
          },
          {
           "tip": "Contact customer",
           "d": "M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM22 6l-10 7L2 6",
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
           "t": "CRT-5206",
           "link": true,
           "cls": "text-prx font-semibold"
          },
          {
           "t": "Updated 2 days ago",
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
           "t": "arjun.singh@proton.me",
           "link": false,
           "cls": "text-tx2 text-[12.5px]"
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
          },
          {
           "t": "Afterlife, Halo",
           "link": false,
           "cls": "text-tx2 text-[12.5px]"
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
           "t": "₹2,898",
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
           "t": "−₹290",
           "link": false,
           "cls": "text-okt"
          },
          {
           "t": "SAINTS10",
           "link": false,
           "cls": "text-tx2 text-[12.5px]"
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
           "t": "₹279",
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
         "k": "text",
         "lines": [
          {
           "t": "30 Oct, 14:05",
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
         "t": "Abandoned",
         "dot": true,
         "cls": "bg-wns text-wnt"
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
           "tip": "View cart",
           "d": "M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
           "cls": "text-tx2"
          },
          {
           "tip": "Contact customer",
           "d": "M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM22 6l-10 7L2 6",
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
           "t": "CRT-5204",
           "link": true,
           "cls": "text-prx font-semibold"
          },
          {
           "t": "Updated 3 days ago",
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
           "t": "neel.bhatt@gmail.com",
           "link": false,
           "cls": "text-tx2 text-[12.5px]"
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
          },
          {
           "t": "Penance, Vow",
           "link": false,
           "cls": "text-tx2 text-[12.5px]"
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
           "t": "₹4,398",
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
           "t": "—",
           "link": false,
           "cls": "text-tx3"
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
           "t": "₹471",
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
           "t": "₹4,398",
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
           "t": "29 Oct, 19:20",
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
         "t": "Abandoned",
         "dot": true,
         "cls": "bg-wns text-wnt"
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
           "tip": "View cart",
           "d": "M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
           "cls": "text-tx2"
          },
          {
           "tip": "Contact customer",
           "d": "M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM22 6l-10 7L2 6",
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
           "t": "CRT-5203",
           "link": true,
           "cls": "text-prx font-semibold"
          },
          {
           "t": "Updated 20 days ago",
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
           "t": "tara.menon@icloud.com",
           "link": false,
           "cls": "text-tx2 text-[12.5px]"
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
          },
          {
           "t": "Good",
           "link": false,
           "cls": "text-tx2 text-[12.5px]"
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
           "t": "₹1,699",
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
           "t": "—",
           "link": false,
           "cls": "text-tx3"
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
           "t": "₹182",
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
           "t": "₹1,798",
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
           "t": "12 Oct, 11:00",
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
           "tip": "View cart",
           "d": "M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
           "cls": "text-tx2"
          },
          {
           "tip": "Contact customer",
           "d": "M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM22 6l-10 7L2 6",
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
   "t": "Active",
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
           "t": "CRT-5201",
           "link": true,
           "cls": "text-prx font-semibold"
          },
          {
           "t": "Updated 48m ago",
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
           "t": "aarav.mehta@gmail.com",
           "link": false,
           "cls": "text-tx2 text-[12.5px]"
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
          },
          {
           "t": "Bad, Halo",
           "link": false,
           "cls": "text-tx2 text-[12.5px]"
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
           "t": "—",
           "link": false,
           "cls": "text-tx3"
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
           "t": "₹300",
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
         "k": "text",
         "lines": [
          {
           "t": "1 Nov, 10:20",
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
         "t": "Converted",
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
           "tip": "View cart",
           "d": "M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
           "cls": "text-tx2"
          },
          {
           "tip": "Contact customer",
           "d": "M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM22 6l-10 7L2 6",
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
           "t": "CRT-5205",
           "link": true,
           "cls": "text-prx font-semibold"
          },
          {
           "t": "Updated 2h ago",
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
           "t": "ishita.nair@yahoo.com",
           "link": false,
           "cls": "text-tx2 text-[12.5px]"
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
          },
          {
           "t": "Patron",
           "link": false,
           "cls": "text-tx2 text-[12.5px]"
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
           "t": "₹1,999",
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
           "t": "−₹200",
           "link": false,
           "cls": "text-okt"
          },
          {
           "t": "SAINTS10",
           "link": false,
           "cls": "text-tx2 text-[12.5px]"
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
           "t": "₹193",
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
         "k": "text",
         "lines": [
          {
           "t": "1 Nov, 08:51",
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
         "t": "Converted",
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
           "tip": "View cart",
           "d": "M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
           "cls": "text-tx2"
          },
          {
           "tip": "Contact customer",
           "d": "M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM22 6l-10 7L2 6",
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
   "t": "Abandoned",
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
           "t": "CRT-5207",
           "link": true,
           "cls": "text-prx font-semibold"
          },
          {
           "t": "Updated 2 days ago",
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
           "t": "ananya.das@gmail.com",
           "link": false,
           "cls": "text-tx2 text-[12.5px]"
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
          },
          {
           "t": "Confession",
           "link": false,
           "cls": "text-tx2 text-[12.5px]"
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
           "t": "—",
           "link": false,
           "cls": "text-tx3"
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
           "t": "₹300",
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
         "k": "text",
         "lines": [
          {
           "t": "30 Oct, 22:40",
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
         "t": "Abandoned",
         "dot": true,
         "cls": "bg-wns text-wnt"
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
           "tip": "View cart",
           "d": "M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
           "cls": "text-tx2"
          },
          {
           "tip": "Contact customer",
           "d": "M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM22 6l-10 7L2 6",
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
           "t": "CRT-5206",
           "link": true,
           "cls": "text-prx font-semibold"
          },
          {
           "t": "Updated 2 days ago",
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
           "t": "arjun.singh@proton.me",
           "link": false,
           "cls": "text-tx2 text-[12.5px]"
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
          },
          {
           "t": "Afterlife, Halo",
           "link": false,
           "cls": "text-tx2 text-[12.5px]"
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
           "t": "₹2,898",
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
           "t": "−₹290",
           "link": false,
           "cls": "text-okt"
          },
          {
           "t": "SAINTS10",
           "link": false,
           "cls": "text-tx2 text-[12.5px]"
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
           "t": "₹279",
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
         "k": "text",
         "lines": [
          {
           "t": "30 Oct, 14:05",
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
         "t": "Abandoned",
         "dot": true,
         "cls": "bg-wns text-wnt"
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
           "tip": "View cart",
           "d": "M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
           "cls": "text-tx2"
          },
          {
           "tip": "Contact customer",
           "d": "M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM22 6l-10 7L2 6",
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
           "t": "CRT-5204",
           "link": true,
           "cls": "text-prx font-semibold"
          },
          {
           "t": "Updated 3 days ago",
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
           "t": "neel.bhatt@gmail.com",
           "link": false,
           "cls": "text-tx2 text-[12.5px]"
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
          },
          {
           "t": "Penance, Vow",
           "link": false,
           "cls": "text-tx2 text-[12.5px]"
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
           "t": "₹4,398",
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
           "t": "—",
           "link": false,
           "cls": "text-tx3"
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
           "t": "₹471",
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
           "t": "₹4,398",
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
           "t": "29 Oct, 19:20",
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
         "t": "Abandoned",
         "dot": true,
         "cls": "bg-wns text-wnt"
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
           "tip": "View cart",
           "d": "M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
           "cls": "text-tx2"
          },
          {
           "tip": "Contact customer",
           "d": "M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM22 6l-10 7L2 6",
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
   "t": "Converted",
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
           "t": "CRT-5201",
           "link": true,
           "cls": "text-prx font-semibold"
          },
          {
           "t": "Updated 48m ago",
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
           "t": "aarav.mehta@gmail.com",
           "link": false,
           "cls": "text-tx2 text-[12.5px]"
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
          },
          {
           "t": "Bad, Halo",
           "link": false,
           "cls": "text-tx2 text-[12.5px]"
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
           "t": "—",
           "link": false,
           "cls": "text-tx3"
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
           "t": "₹300",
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
         "k": "text",
         "lines": [
          {
           "t": "1 Nov, 10:20",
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
         "t": "Converted",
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
           "tip": "View cart",
           "d": "M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
           "cls": "text-tx2"
          },
          {
           "tip": "Contact customer",
           "d": "M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM22 6l-10 7L2 6",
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
           "t": "CRT-5205",
           "link": true,
           "cls": "text-prx font-semibold"
          },
          {
           "t": "Updated 2h ago",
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
           "t": "ishita.nair@yahoo.com",
           "link": false,
           "cls": "text-tx2 text-[12.5px]"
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
          },
          {
           "t": "Patron",
           "link": false,
           "cls": "text-tx2 text-[12.5px]"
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
           "t": "₹1,999",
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
           "t": "−₹200",
           "link": false,
           "cls": "text-okt"
          },
          {
           "t": "SAINTS10",
           "link": false,
           "cls": "text-tx2 text-[12.5px]"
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
           "t": "₹193",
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
         "k": "text",
         "lines": [
          {
           "t": "1 Nov, 08:51",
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
         "t": "Converted",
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
           "tip": "View cart",
           "d": "M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
           "cls": "text-tx2"
          },
          {
           "tip": "Contact customer",
           "d": "M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM22 6l-10 7L2 6",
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
           "t": "CRT-5203",
           "link": true,
           "cls": "text-prx font-semibold"
          },
          {
           "t": "Updated 20 days ago",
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
           "t": "tara.menon@icloud.com",
           "link": false,
           "cls": "text-tx2 text-[12.5px]"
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
          },
          {
           "t": "Good",
           "link": false,
           "cls": "text-tx2 text-[12.5px]"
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
           "t": "₹1,699",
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
           "t": "—",
           "link": false,
           "cls": "text-tx3"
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
           "t": "₹182",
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
           "t": "₹1,798",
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
           "t": "12 Oct, 11:00",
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
           "tip": "View cart",
           "d": "M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
           "cls": "text-tx2"
          },
          {
           "tip": "Contact customer",
           "d": "M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM22 6l-10 7L2 6",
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
 "defaultTab": 0,
 "routeTabs": {
  "abandoned-carts": 2
 }
};
