// Generated from the rendered design HTML. Re-run the extractor to refresh.
import type { ListSpec } from "@/components/list-page";

export const shipping: ListSpec = {
 "title": "Shipping & delivery",
 "sub": "Assign couriers, add tracking numbers, follow parcels and handle returns. Courier tracking is entered by hand — no courier account is connected in this prototype.",
 "acts": [],
 "note": "",
 "stats": [
  {
   "t": "To ship",
   "v": "3",
   "s": "1 express",
   "sCls": "text-tx2",
   "d": "M21 8l-9-5-9 5v8l9 5 9-5zM3 8l9 5 9-5M12 13v8",
   "iCls": "bg-wns text-wnt"
  },
  {
   "t": "In transit",
   "v": "3",
   "s": "With couriers",
   "sCls": "text-tx2",
   "d": "M1 3h15v13H1zM16 8h4l3 3v5h-7zM5.5 21a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM18.5 21a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z",
   "iCls": "bg-prs text-prx"
  },
  {
   "t": "Delivered",
   "v": "9",
   "s": "In the sample period",
   "sCls": "text-okt",
   "d": "M20 6L9 17l-5-5",
   "iCls": "bg-oks text-okt"
  },
  {
   "t": "Open returns",
   "v": "1",
   "s": "Need a next step",
   "sCls": "text-tx2",
   "d": "M9 14L4 9l5-5M4 9h11a5 5 0 0 1 0 10h-3",
   "iCls": "bg-dgs text-dgt"
  }
 ],
 "ph": "Order, customer or tracking number",
 "filters": [
  {
   "lab": "Courier",
   "opts": [
    "Any courier",
    "Delhivery",
    "Blue Dart",
    "DTDC",
    "Ekart",
    "India Post"
   ]
  }
 ],
 "count": "shipments",
 "selectable": false,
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
   "t": "COURIER",
   "al": "left",
   "sort": true,
   "dir": ""
  },
  {
   "t": "TRACKING",
   "al": "left",
   "sort": false,
   "dir": ""
  },
  {
   "t": "SHIPPED",
   "al": "left",
   "sort": true,
   "dir": ""
  },
  {
   "t": "EXPECTED",
   "al": "left",
   "sort": true,
   "dir": ""
  },
  {
   "t": "DELIVERY STATUS",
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
   "t": "To ship",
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
           "t": "FS-10481",
           "link": true,
           "cls": "text-prx font-semibold"
          },
          {
           "t": "Standard",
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
           "t": "—",
           "link": false,
           "cls": "text-tx3"
          }
         ]
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "Not added",
           "link": false,
           "cls": "text-tx3"
          }
         ]
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "—",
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
           "t": "—",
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
         "t": "Not shipped",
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
           "tip": "Add tracking & ship",
           "d": "M1 3h15v13H1zM16 8h4l3 3v5h-7zM5.5 21a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM18.5 21a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z",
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
          },
          {
           "t": "Standard",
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
           "t": "—",
           "link": false,
           "cls": "text-tx3"
          }
         ]
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "Not added",
           "link": false,
           "cls": "text-tx3"
          }
         ]
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "—",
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
           "t": "—",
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
         "t": "Not shipped",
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
           "tip": "Add tracking & ship",
           "d": "M1 3h15v13H1zM16 8h4l3 3v5h-7zM5.5 21a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM18.5 21a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z",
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
          },
          {
           "t": "Express",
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
           "t": "Blue Dart",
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
           "t": "Not added",
           "link": false,
           "cls": "text-tx3"
          }
         ]
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "—",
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
           "t": "—",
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
         "t": "Awaiting pickup",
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
           "tip": "Add tracking & ship",
           "d": "M1 3h15v13H1zM16 8h4l3 3v5h-7zM5.5 21a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM18.5 21a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z",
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
          },
          {
           "t": "Standard",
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
           "t": "Blue Dart",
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
           "t": "70005525605",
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
           "t": "3 Nov 2026",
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
         "t": "In transit",
         "dot": true,
         "cls": "bg-prs text-prx"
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
           "tip": "Shipment history",
           "d": "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 6v6l4 2",
           "cls": "text-tx2"
          },
          {
           "tip": "Edit tracking",
           "d": "M17 3a2.8 2.8 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5z",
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
          },
          {
           "t": "Standard",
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
           "t": "DTDC",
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
           "t": "D70216176",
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
           "t": "3 Nov 2026",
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
         "t": "Out for Delivery",
         "dot": true,
         "cls": "bg-prs text-prx"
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
           "tip": "Shipment history",
           "d": "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 6v6l4 2",
           "cls": "text-tx2"
          },
          {
           "tip": "Edit tracking",
           "d": "M17 3a2.8 2.8 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5z",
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
          },
          {
           "t": "Standard",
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
           "t": "Blue Dart",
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
           "t": "70005529257",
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
         "k": "pill",
         "t": "In transit",
         "dot": true,
         "cls": "bg-prs text-prx"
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
           "tip": "Shipment history",
           "d": "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 6v6l4 2",
           "cls": "text-tx2"
          },
          {
           "tip": "Edit tracking",
           "d": "M17 3a2.8 2.8 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5z",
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
          },
          {
           "t": "Express",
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
           "t": "Delhivery",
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
           "t": "28140041030958",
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
         "k": "pill",
         "t": "Delivered",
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
           "tip": "Shipment history",
           "d": "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 6v6l4 2",
           "cls": "text-tx2"
          },
          {
           "tip": "Edit tracking",
           "d": "M17 3a2.8 2.8 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5z",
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
          },
          {
           "t": "Standard",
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
           "t": "DTDC",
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
           "t": "D70217260",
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
         "k": "pill",
         "t": "Delivered",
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
           "tip": "Shipment history",
           "d": "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 6v6l4 2",
           "cls": "text-tx2"
          },
          {
           "tip": "Edit tracking",
           "d": "M17 3a2.8 2.8 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5z",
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
          },
          {
           "t": "Standard",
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
           "t": "Delhivery",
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
           "t": "28140041060282",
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
         "k": "pill",
         "t": "Delivered",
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
           "tip": "Shipment history",
           "d": "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 6v6l4 2",
           "cls": "text-tx2"
          },
          {
           "tip": "Edit tracking",
           "d": "M17 3a2.8 2.8 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5z",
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
          },
          {
           "t": "Standard",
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
           "t": "DTDC",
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
           "t": "D70218344",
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
         "k": "pill",
         "t": "Delivered",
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
           "tip": "Shipment history",
           "d": "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 6v6l4 2",
           "cls": "text-tx2"
          },
          {
           "tip": "Edit tracking",
           "d": "M17 3a2.8 2.8 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5z",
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
          },
          {
           "t": "Standard",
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
           "t": "Ekart",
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
           "t": "FMPP18465522",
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
         "k": "pill",
         "t": "Delivered",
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
           "tip": "Shipment history",
           "d": "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 6v6l4 2",
           "cls": "text-tx2"
          },
          {
           "tip": "Edit tracking",
           "d": "M17 3a2.8 2.8 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5z",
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
          },
          {
           "t": "Express",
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
           "t": "Delhivery",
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
           "t": "28140041089606",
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
         "k": "pill",
         "t": "Delivered",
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
           "tip": "Shipment history",
           "d": "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 6v6l4 2",
           "cls": "text-tx2"
          },
          {
           "tip": "Edit tracking",
           "d": "M17 3a2.8 2.8 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5z",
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
          },
          {
           "t": "Standard",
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
           "t": "Blue Dart",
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
           "t": "70005536561",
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
         "k": "pill",
         "t": "Delivered",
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
           "tip": "Shipment history",
           "d": "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 6v6l4 2",
           "cls": "text-tx2"
          },
          {
           "tip": "Edit tracking",
           "d": "M17 3a2.8 2.8 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5z",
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
          },
          {
           "t": "Standard",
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
           "t": "Ekart",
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
           "t": "FMPP18472322",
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
         "k": "pill",
         "t": "Delivered",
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
           "tip": "Shipment history",
           "d": "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 6v6l4 2",
           "cls": "text-tx2"
          },
          {
           "tip": "Edit tracking",
           "d": "M17 3a2.8 2.8 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5z",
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
          },
          {
           "t": "Standard",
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
           "t": "Delhivery",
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
           "t": "28140041118930",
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
           "t": "3 Oct 2026",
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
           "t": "6 Oct 2026",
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
         "t": "Delivered",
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
           "tip": "Shipment history",
           "d": "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 6v6l4 2",
           "cls": "text-tx2"
          },
          {
           "tip": "Edit tracking",
           "d": "M17 3a2.8 2.8 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5z",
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
   "t": "Returns",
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
           "t": "RMA-0120",
           "link": true,
           "cls": "text-prx font-semibold"
          },
          {
           "t": "Order FS-10474",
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
          }
         ]
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "Good Intentions Tee — L",
           "link": false,
           "cls": "text-tx1 font-medium"
          },
          {
           "t": "Wants size M instead",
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
         "t": "Exchange",
         "dot": false,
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
           "t": "1 Nov, 08:05",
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
         "t": "Requested",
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
           "tip": "Approve",
           "d": "M20 6L9 17l-5-5",
           "cls": "text-tx2"
          },
          {
           "tip": "Reject",
           "d": "M18 6L6 18M6 6l12 12",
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
           "t": "RMA-0119",
           "link": true,
           "cls": "text-prx font-semibold"
          },
          {
           "t": "Order FS-10471",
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
          }
         ]
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "Afterlife Long Sleeve — S",
           "link": false,
           "cls": "text-tx1 font-medium"
          },
          {
           "t": "Changed mind",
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
         "t": "Refund",
         "dot": false,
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
           "t": "31 Oct, 09:20",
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
      },
      {
       "al": "right",
       "parts": []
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
           "t": "RMA-0118",
           "link": true,
           "cls": "text-prx font-semibold"
          },
          {
           "t": "Order FS-10469",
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
           "t": "Confession Hoodie — M",
           "link": false,
           "cls": "text-tx1 font-medium"
          },
          {
           "t": "Fit too large",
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
         "t": "Refund",
         "dot": false,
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
           "t": "29 Oct, 11:00",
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
      },
      {
       "al": "right",
       "parts": []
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
           "t": "RMA-0117",
           "link": true,
           "cls": "text-prx font-semibold"
          },
          {
           "t": "Order FS-10463",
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
          }
         ]
        }
       ]
      },
      {
       "al": "left",
       "parts": [
        {
         "k": "text",
         "lines": [
          {
           "t": "Halo Cap",
           "link": false,
           "cls": "text-tx1 font-medium"
          },
          {
           "t": "Damaged in transit",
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
         "t": "Exchange",
         "dot": false,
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
           "t": "24 Oct, 15:10",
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
         "t": "Exchanged",
         "dot": true,
         "cls": "bg-oks text-okt"
        }
       ]
      },
      {
       "al": "right",
       "parts": []
      }
     ]
    }
   ]
  }
 ],
 "rows": [],
 "defaultTab": 0,
 "routeTabs": {
  "returns-exchanges": 3
 }
};
