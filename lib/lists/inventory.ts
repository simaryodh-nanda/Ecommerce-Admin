// Generated from the rendered design HTML. Re-run the extractor to refresh.
import type { ListSpec } from "@/components/list-page";

export const inventory: ListSpec = {
 "title": "Inventory",
 "sub": "Stock for every size and colour. Orders reduce stock as soon as they’re placed; cancellations and returns add it back.",
 "acts": [
  {
   "t": "Export CSV",
   "pri": false,
   "d": "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3",
   "tip": "Export CSV"
  },
  {
   "t": "Adjust stock",
   "pri": true,
   "d": "M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6",
   "tip": "Adjust stock"
  }
 ],
 "note": "",
 "stats": [
  {
   "t": "Units in stock",
   "v": "394",
   "s": "12 products",
   "sCls": "text-tx2",
   "d": "M12 2l10 5-10 5L2 7zM2 17l10 5 10-5M2 12l10 5 10-5",
   "iCls": "bg-prs text-prx"
  },
  {
   "t": "Inventory value",
   "v": "₹2.34 L",
   "s": "At cost price",
   "sCls": "text-tx2",
   "d": "M6 3h12M6 8h12M6 13l8.5 8M6 13h3a5 5 0 0 0 0-10",
   "iCls": "bg-infos text-infot"
  },
  {
   "t": "Low stock",
   "v": "17",
   "s": "Variants at or below alert level",
   "sCls": "text-wnt",
   "d": "M10.3 3.9L1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0zM12 9v4M12 17h.01",
   "iCls": "bg-wns text-wnt"
  },
  {
   "t": "Out of stock",
   "v": "5",
   "s": "Hidden from storefront",
   "sCls": "text-dgt",
   "d": "M18 6L6 18M6 6l12 12",
   "iCls": "bg-dgs text-dgt"
  },
  {
   "t": "In open orders",
   "v": "32",
   "s": "Units waiting to ship",
   "sCls": "text-tx2",
   "d": "M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4zM3 6h18M16 10a4 4 0 0 1-8 0",
   "iCls": "bg-nts text-ntt"
  }
 ],
 "ph": "Product, size or SKU",
 "filters": [
  {
   "lab": "Category",
   "opts": [
    "All categories",
    "T-shirts",
    "Long sleeves",
    "Hoodies",
    "Sweatshirts",
    "Bottoms",
    "Accessories",
    "Outerwear"
   ]
  },
  {
   "lab": "Stock status",
   "opts": [
    "Any stock status",
    "In stock",
    "Low stock",
    "Out of stock"
   ]
  }
 ],
 "count": "variants",
 "selectable": true,
 "head": [
  {
   "t": "PRODUCT",
   "al": "left",
   "sort": true,
   "dir": ""
  },
  {
   "t": "SKU",
   "al": "left",
   "sort": true,
   "dir": ""
  },
  {
   "t": "ON HAND",
   "al": "right",
   "sort": true,
   "dir": "asc"
  },
  {
   "t": "IN OPEN ORDERS",
   "al": "right",
   "sort": true,
   "dir": ""
  },
  {
   "t": "ALERT AT",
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
   "t": "VALUE",
   "al": "right",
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
   "t": "All variants",
   "n": "44",
   "rows": [
    {
     "cells": [
      {
       "al": "left",
       "parts": [
        {
         "k": "thumb",
         "tile": "#DDD5C6",
         "img": "/products/g-front.png"
        },
        {
         "k": "text",
         "lines": [
          {
           "t": "Bad Influence Tee",
           "link": true,
           "cls": "text-prx font-semibold"
          },
          {
           "t": "Size XXL · Black",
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
           "t": "FS-D01-BI-BLK-XXL",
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
           "t": "0",
           "link": false,
           "cls": "text-dgt font-bold"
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
           "t": "10",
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
         "t": "Out of stock",
         "dot": true,
         "cls": "bg-dgs text-dgt"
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
           "t": "₹0",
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
         "k": "acts",
         "items": [
          {
           "tip": "Adjust stock",
           "d": "M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6",
           "cls": "text-tx2"
          },
          {
           "tip": "Add 10",
           "d": "M12 5v14M5 12h14",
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
         "k": "thumb",
         "tile": "#1A1817",
         "img": "/products/g-bone.png"
        },
        {
         "k": "text",
         "lines": [
          {
           "t": "Good Intentions Tee",
           "link": true,
           "cls": "text-prx font-semibold"
          },
          {
           "t": "Size S · Bone",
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
           "t": "FS-D01-GI-BNE-S",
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
           "t": "0",
           "link": false,
           "cls": "text-dgt font-bold"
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
           "t": "10",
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
         "t": "Out of stock",
         "dot": true,
         "cls": "bg-dgs text-dgt"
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
           "t": "₹0",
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
         "k": "acts",
         "items": [
          {
           "tip": "Adjust stock",
           "d": "M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6",
           "cls": "text-tx2"
          },
          {
           "tip": "Add 10",
           "d": "M12 5v14M5 12h14",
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
         "k": "thumb",
         "tile": "#CFC6B4",
         "img": "/products/g-long.png"
        },
        {
         "k": "text",
         "lines": [
          {
           "t": "Afterlife Long Sleeve",
           "link": true,
           "cls": "text-prx font-semibold"
          },
          {
           "t": "Size XL · Ink",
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
           "t": "FS-D01-AF-INK-XL",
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
           "t": "0",
           "link": false,
           "cls": "text-dgt font-bold"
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
           "t": "6",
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
         "t": "Out of stock",
         "dot": true,
         "cls": "bg-dgs text-dgt"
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
           "t": "₹0",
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
         "k": "acts",
         "items": [
          {
           "tip": "Adjust stock",
           "d": "M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6",
           "cls": "text-tx2"
          },
          {
           "tip": "Add 10",
           "d": "M12 5v14M5 12h14",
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
         "k": "thumb",
         "tile": "#0F0E0D",
         "ini": "CH",
         "tc": "#ECE6DA"
        },
        {
         "k": "text",
         "lines": [
          {
           "t": "Confession Hoodie",
           "link": true,
           "cls": "text-prx font-semibold"
          },
          {
           "t": "Size XXL · Black",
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
           "t": "FS-D00-CH-BLK-XXL",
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
           "t": "0",
           "link": false,
           "cls": "text-dgt font-bold"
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
           "t": "5",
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
         "t": "Out of stock",
         "dot": true,
         "cls": "bg-dgs text-dgt"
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
           "t": "₹0",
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
         "k": "acts",
         "items": [
          {
           "tip": "Adjust stock",
           "d": "M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6",
           "cls": "text-tx2"
          },
          {
           "tip": "Add 10",
           "d": "M12 5v14M5 12h14",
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
         "k": "thumb",
         "tile": "#1A1817",
         "ini": "MB",
         "tc": "#ECE6DA"
        },
        {
         "k": "text",
         "lines": [
          {
           "t": "Martyr Beanie",
           "link": true,
           "cls": "text-prx font-semibold"
          },
          {
           "t": "One size · Black",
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
           "t": "FS-ACC-MB-BLK",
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
           "t": "0",
           "link": false,
           "cls": "text-dgt font-bold"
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
           "t": "10",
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
         "t": "Out of stock",
         "dot": true,
         "cls": "bg-dgs text-dgt"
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
           "t": "₹0",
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
         "k": "acts",
         "items": [
          {
           "tip": "Adjust stock",
           "d": "M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6",
           "cls": "text-tx2"
          },
          {
           "tip": "Add 10",
           "d": "M12 5v14M5 12h14",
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
         "k": "thumb",
         "tile": "#A23A35",
         "img": "/products/g-tee.png"
        },
        {
         "k": "text",
         "lines": [
          {
           "t": "Patron of Nothing Tee",
           "link": true,
           "cls": "text-prx font-semibold"
          },
          {
           "t": "Size XXL · Black",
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
           "t": "FS-D01-PN-BLK-XXL",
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
           "cls": "text-wnt font-bold"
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
           "t": "8",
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
         "t": "Low stock",
         "dot": true,
         "cls": "bg-wns text-wnt"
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
           "t": "₹720",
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
         "k": "acts",
         "items": [
          {
           "tip": "Adjust stock",
           "d": "M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6",
           "cls": "text-tx2"
          },
          {
           "tip": "Add 10",
           "d": "M12 5v14M5 12h14",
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
         "k": "thumb",
         "tile": "#A23A35",
         "img": "/products/g-tee.png"
        },
        {
         "k": "text",
         "lines": [
          {
           "t": "Patron of Nothing Tee",
           "link": true,
           "cls": "text-prx font-semibold"
          },
          {
           "t": "Size XL · Black",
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
           "t": "FS-D01-PN-BLK-XL",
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
           "cls": "text-wnt font-bold"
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
           "t": "8",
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
         "t": "Low stock",
         "dot": true,
         "cls": "bg-wns text-wnt"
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
           "t": "₹1,440",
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
         "k": "acts",
         "items": [
          {
           "tip": "Adjust stock",
           "d": "M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6",
           "cls": "text-tx2"
          },
          {
           "tip": "Add 10",
           "d": "M12 5v14M5 12h14",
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
         "k": "thumb",
         "tile": "#0F0E0D",
         "ini": "CH",
         "tc": "#ECE6DA"
        },
        {
         "k": "text",
         "lines": [
          {
           "t": "Confession Hoodie",
           "link": true,
           "cls": "text-prx font-semibold"
          },
          {
           "t": "Size XL · Black",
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
           "t": "FS-D00-CH-BLK-XL",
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
           "cls": "text-wnt font-bold"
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
           "t": "5",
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
         "t": "Low stock",
         "dot": true,
         "cls": "bg-wns text-wnt"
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
           "t": "₹2,500",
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
         "k": "acts",
         "items": [
          {
           "tip": "Adjust stock",
           "d": "M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6",
           "cls": "text-tx2"
          },
          {
           "tip": "Add 10",
           "d": "M12 5v14M5 12h14",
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
         "k": "thumb",
         "tile": "#3A3632",
         "ini": "VS",
         "tc": "#ECE6DA"
        },
        {
         "k": "text",
         "lines": [
          {
           "t": "Vow Shorts",
           "link": true,
           "cls": "text-prx font-semibold"
          },
          {
           "t": "Size XXL · Black",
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
           "t": "FS-D00-VS-BLK-XXL",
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
           "cls": "text-wnt font-bold"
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
           "t": "4",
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
         "t": "Low stock",
         "dot": true,
         "cls": "bg-wns text-wnt"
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
           "t": "₹1,120",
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
         "k": "acts",
         "items": [
          {
           "tip": "Adjust stock",
           "d": "M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6",
           "cls": "text-tx2"
          },
          {
           "tip": "Add 10",
           "d": "M12 5v14M5 12h14",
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
         "k": "thumb",
         "tile": "#A23A35",
         "img": "/products/g-tee.png"
        },
        {
         "k": "text",
         "lines": [
          {
           "t": "Patron of Nothing Tee",
           "link": true,
           "cls": "text-prx font-semibold"
          },
          {
           "t": "Size M · Black",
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
           "t": "FS-D01-PN-BLK-M",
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
           "cls": "text-wnt font-bold"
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
           "t": "8",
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
         "t": "Low stock",
         "dot": true,
         "cls": "bg-wns text-wnt"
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
           "t": "₹2,160",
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
         "k": "acts",
         "items": [
          {
           "tip": "Adjust stock",
           "d": "M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6",
           "cls": "text-tx2"
          },
          {
           "tip": "Add 10",
           "d": "M12 5v14M5 12h14",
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
         "k": "thumb",
         "tile": "#0F0E0D",
         "ini": "CH",
         "tc": "#ECE6DA"
        },
        {
         "k": "text",
         "lines": [
          {
           "t": "Confession Hoodie",
           "link": true,
           "cls": "text-prx font-semibold"
          },
          {
           "t": "Size S · Black",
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
           "t": "FS-D00-CH-BLK-S",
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
           "cls": "text-wnt font-bold"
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
           "t": "5",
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
         "t": "Low stock",
         "dot": true,
         "cls": "bg-wns text-wnt"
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
           "t": "₹3,750",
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
         "k": "acts",
         "items": [
          {
           "tip": "Adjust stock",
           "d": "M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6",
           "cls": "text-tx2"
          },
          {
           "tip": "Add 10",
           "d": "M12 5v14M5 12h14",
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
         "k": "thumb",
         "tile": "#3A3632",
         "ini": "PC",
         "tc": "#ECE6DA"
        },
        {
         "k": "text",
         "lines": [
          {
           "t": "Penance Crewneck",
           "link": true,
           "cls": "text-prx font-semibold"
          },
          {
           "t": "Size XXL · Charcoal",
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
           "t": "FS-D00-PC-GRY-XXL",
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
           "cls": "text-wnt font-bold"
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
           "t": "4",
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
         "t": "Low stock",
         "dot": true,
         "cls": "bg-wns text-wnt"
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
           "t": "₹3,150",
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
         "k": "acts",
         "items": [
          {
           "tip": "Adjust stock",
           "d": "M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6",
           "cls": "text-tx2"
          },
          {
           "tip": "Add 10",
           "d": "M12 5v14M5 12h14",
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
         "k": "thumb",
         "tile": "#A23A35",
         "img": "/products/g-tee.png"
        },
        {
         "k": "text",
         "lines": [
          {
           "t": "Patron of Nothing Tee",
           "link": true,
           "cls": "text-prx font-semibold"
          },
          {
           "t": "Size L · Black",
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
           "t": "FS-D01-PN-BLK-L",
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
           "t": "4",
           "link": false,
           "cls": "text-wnt font-bold"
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
           "t": "8",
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
         "t": "Low stock",
         "dot": true,
         "cls": "bg-wns text-wnt"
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
           "t": "₹2,880",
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
         "k": "acts",
         "items": [
          {
           "tip": "Adjust stock",
           "d": "M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6",
           "cls": "text-tx2"
          },
          {
           "tip": "Add 10",
           "d": "M12 5v14M5 12h14",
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
         "k": "thumb",
         "tile": "#CFC6B4",
         "img": "/products/g-long.png"
        },
        {
         "k": "text",
         "lines": [
          {
           "t": "Afterlife Long Sleeve",
           "link": true,
           "cls": "text-prx font-semibold"
          },
          {
           "t": "Size XXL · Ink",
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
           "t": "FS-D01-AF-INK-XXL",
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
           "t": "4",
           "link": false,
           "cls": "text-wnt font-bold"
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
           "t": "6",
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
         "t": "Low stock",
         "dot": true,
         "cls": "bg-wns text-wnt"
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
           "t": "₹2,800",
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
         "k": "acts",
         "items": [
          {
           "tip": "Adjust stock",
           "d": "M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6",
           "cls": "text-tx2"
          },
          {
           "tip": "Add 10",
           "d": "M12 5v14M5 12h14",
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
         "k": "thumb",
         "tile": "#3A3632",
         "ini": "PC",
         "tc": "#ECE6DA"
        },
        {
         "k": "text",
         "lines": [
          {
           "t": "Penance Crewneck",
           "link": true,
           "cls": "text-prx font-semibold"
          },
          {
           "t": "Size S · Charcoal",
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
           "t": "FS-D00-PC-GRY-S",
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
           "t": "4",
           "link": false,
           "cls": "text-wnt font-bold"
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
           "t": "4",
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
         "t": "Low stock",
         "dot": true,
         "cls": "bg-wns text-wnt"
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
           "t": "₹4,200",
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
         "k": "acts",
         "items": [
          {
           "tip": "Adjust stock",
           "d": "M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6",
           "cls": "text-tx2"
          },
          {
           "tip": "Add 10",
           "d": "M12 5v14M5 12h14",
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
         "k": "thumb",
         "tile": "#3A3632",
         "ini": "VS",
         "tc": "#ECE6DA"
        },
        {
         "k": "text",
         "lines": [
          {
           "t": "Vow Shorts",
           "link": true,
           "cls": "text-prx font-semibold"
          },
          {
           "t": "Size XL · Black",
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
           "t": "FS-D00-VS-BLK-XL",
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
           "t": "4",
           "link": false,
           "cls": "text-wnt font-bold"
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
           "t": "4",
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
         "t": "Low stock",
         "dot": true,
         "cls": "bg-wns text-wnt"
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
           "t": "₹2,240",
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
         "k": "acts",
         "items": [
          {
           "tip": "Adjust stock",
           "d": "M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6",
           "cls": "text-tx2"
          },
          {
           "tip": "Add 10",
           "d": "M12 5v14M5 12h14",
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
         "k": "thumb",
         "tile": "#0F0E0D",
         "ini": "CH",
         "tc": "#ECE6DA"
        },
        {
         "k": "text",
         "lines": [
          {
           "t": "Confession Hoodie",
           "link": true,
           "cls": "text-prx font-semibold"
          },
          {
           "t": "Size L · Black",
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
           "t": "FS-D00-CH-BLK-L",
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
           "t": "5",
           "link": false,
           "cls": "text-wnt font-bold"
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
           "t": "5",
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
         "t": "Low stock",
         "dot": true,
         "cls": "bg-wns text-wnt"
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
           "t": "₹6,250",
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
         "k": "acts",
         "items": [
          {
           "tip": "Adjust stock",
           "d": "M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6",
           "cls": "text-tx2"
          },
          {
           "tip": "Add 10",
           "d": "M12 5v14M5 12h14",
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
         "k": "thumb",
         "tile": "#3A3632",
         "ini": "VS",
         "tc": "#ECE6DA"
        },
        {
         "k": "text",
         "lines": [
          {
           "t": "Vow Shorts",
           "link": true,
           "cls": "text-prx font-semibold"
          },
          {
           "t": "Size S · Black",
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
           "t": "FS-D00-VS-BLK-S",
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
           "t": "5",
           "link": false,
           "cls": "text-tx1 font-bold"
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
           "t": "4",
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
         "t": "In stock",
         "dot": true,
         "cls": "bg-oks text-okt"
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
           "t": "₹2,800",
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
         "k": "acts",
         "items": [
          {
           "tip": "Adjust stock",
           "d": "M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6",
           "cls": "text-tx2"
          },
          {
           "tip": "Add 10",
           "d": "M12 5v14M5 12h14",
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
         "k": "thumb",
         "tile": "#1A1817",
         "img": "/products/g-bone.png"
        },
        {
         "k": "text",
         "lines": [
          {
           "t": "Good Intentions Tee",
           "link": true,
           "cls": "text-prx font-semibold"
          },
          {
           "t": "Size XXL · Bone",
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
           "t": "FS-D01-GI-BNE-XXL",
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
           "t": "6",
           "link": false,
           "cls": "text-wnt font-bold"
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
           "t": "10",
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
         "t": "Low stock",
         "dot": true,
         "cls": "bg-wns text-wnt"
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
           "t": "₹3,540",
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
         "k": "acts",
         "items": [
          {
           "tip": "Adjust stock",
           "d": "M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6",
           "cls": "text-tx2"
          },
          {
           "tip": "Add 10",
           "d": "M12 5v14M5 12h14",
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
         "k": "thumb",
         "tile": "#A23A35",
         "img": "/products/g-tee.png"
        },
        {
         "k": "text",
         "lines": [
          {
           "t": "Patron of Nothing Tee",
           "link": true,
           "cls": "text-prx font-semibold"
          },
          {
           "t": "Size S · Black",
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
           "t": "FS-D01-PN-BLK-S",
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
           "t": "6",
           "link": false,
           "cls": "text-wnt font-bold"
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
           "t": "8",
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
         "t": "Low stock",
         "dot": true,
         "cls": "bg-wns text-wnt"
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
           "t": "₹4,320",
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
         "k": "acts",
         "items": [
          {
           "tip": "Adjust stock",
           "d": "M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6",
           "cls": "text-tx2"
          },
          {
           "tip": "Add 10",
           "d": "M12 5v14M5 12h14",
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
         "k": "thumb",
         "tile": "#3A3632",
         "ini": "PC",
         "tc": "#ECE6DA"
        },
        {
         "k": "text",
         "lines": [
          {
           "t": "Penance Crewneck",
           "link": true,
           "cls": "text-prx font-semibold"
          },
          {
           "t": "Size XL · Charcoal",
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
           "t": "FS-D00-PC-GRY-XL",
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
           "t": "6",
           "link": false,
           "cls": "text-tx1 font-bold"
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
           "t": "4",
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
         "t": "In stock",
         "dot": true,
         "cls": "bg-oks text-okt"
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
           "t": "₹6,300",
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
         "k": "acts",
         "items": [
          {
           "tip": "Adjust stock",
           "d": "M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6",
           "cls": "text-tx2"
          },
          {
           "tip": "Add 10",
           "d": "M12 5v14M5 12h14",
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
         "k": "thumb",
         "tile": "#3A3632",
         "ini": "VS",
         "tc": "#ECE6DA"
        },
        {
         "k": "text",
         "lines": [
          {
           "t": "Vow Shorts",
           "link": true,
           "cls": "text-prx font-semibold"
          },
          {
           "t": "Size L · Black",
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
           "t": "FS-D00-VS-BLK-L",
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
           "t": "6",
           "link": false,
           "cls": "text-tx1 font-bold"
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
           "t": "4",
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
         "t": "In stock",
         "dot": true,
         "cls": "bg-oks text-okt"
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
           "t": "₹3,360",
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
         "k": "acts",
         "items": [
          {
           "tip": "Adjust stock",
           "d": "M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6",
           "cls": "text-tx2"
          },
          {
           "tip": "Add 10",
           "d": "M12 5v14M5 12h14",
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
         "k": "thumb",
         "tile": "#0F0E0D",
         "ini": "CH",
         "tc": "#ECE6DA"
        },
        {
         "k": "text",
         "lines": [
          {
           "t": "Confession Hoodie",
           "link": true,
           "cls": "text-prx font-semibold"
          },
          {
           "t": "Size M · Black",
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
           "t": "FS-D00-CH-BLK-M",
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
           "t": "7",
           "link": false,
           "cls": "text-tx1 font-bold"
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
           "t": "5",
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
         "t": "In stock",
         "dot": true,
         "cls": "bg-oks text-okt"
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
           "t": "₹8,750",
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
         "k": "acts",
         "items": [
          {
           "tip": "Adjust stock",
           "d": "M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6",
           "cls": "text-tx2"
          },
          {
           "tip": "Add 10",
           "d": "M12 5v14M5 12h14",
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
         "k": "thumb",
         "tile": "#DDD5C6",
         "ini": "AT",
         "tc": "#1A1817"
        },
        {
         "k": "text",
         "lines": [
          {
           "t": "Altar Tee",
           "link": true,
           "cls": "text-prx font-semibold"
          },
          {
           "t": "Size XXL · Bone",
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
           "t": "FS-D00-AT-BNE-XXL",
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
           "t": "7",
           "link": false,
           "cls": "text-wnt font-bold"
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
           "t": "8",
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
         "t": "Low stock",
         "dot": true,
         "cls": "bg-wns text-wnt"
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
           "t": "₹3,640",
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
         "k": "acts",
         "items": [
          {
           "tip": "Adjust stock",
           "d": "M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6",
           "cls": "text-tx2"
          },
          {
           "tip": "Add 10",
           "d": "M12 5v14M5 12h14",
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
         "k": "thumb",
         "tile": "#CFC6B4",
         "img": "/products/g-long.png"
        },
        {
         "k": "text",
         "lines": [
          {
           "t": "Afterlife Long Sleeve",
           "link": true,
           "cls": "text-prx font-semibold"
          },
          {
           "t": "Size S · Ink",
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
           "t": "FS-D01-AF-INK-S",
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
           "t": "8",
           "link": false,
           "cls": "text-tx1 font-bold"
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
           "t": "6",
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
         "t": "In stock",
         "dot": true,
         "cls": "bg-oks text-okt"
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
           "t": "₹5,600",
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
         "k": "acts",
         "items": [
          {
           "tip": "Adjust stock",
           "d": "M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6",
           "cls": "text-tx2"
          },
          {
           "tip": "Add 10",
           "d": "M12 5v14M5 12h14",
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
         "k": "thumb",
         "tile": "#3A3632",
         "ini": "PC",
         "tc": "#ECE6DA"
        },
        {
         "k": "text",
         "lines": [
          {
           "t": "Penance Crewneck",
           "link": true,
           "cls": "text-prx font-semibold"
          },
          {
           "t": "Size L · Charcoal",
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
           "t": "FS-D00-PC-GRY-L",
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
           "t": "8",
           "link": false,
           "cls": "text-tx1 font-bold"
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
           "t": "4",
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
         "t": "In stock",
         "dot": true,
         "cls": "bg-oks text-okt"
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
           "t": "₹8,400",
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
         "k": "acts",
         "items": [
          {
           "tip": "Adjust stock",
           "d": "M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6",
           "cls": "text-tx2"
          },
          {
           "tip": "Add 10",
           "d": "M12 5v14M5 12h14",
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
         "k": "thumb",
         "tile": "#CFC6B4",
         "ini": "SS",
         "tc": "#1A1817"
        },
        {
         "k": "text",
         "lines": [
          {
           "t": "Sinner Socks (2-pack)",
           "link": true,
           "cls": "text-prx font-semibold"
          },
          {
           "t": "One size · Black / Bone",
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
           "t": "FS-ACC-SS-MIX",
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
           "t": "8",
           "link": false,
           "cls": "text-wnt font-bold"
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
           "t": "15",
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
         "t": "Low stock",
         "dot": true,
         "cls": "bg-wns text-wnt"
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
           "t": "₹1,120",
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
         "k": "acts",
         "items": [
          {
           "tip": "Adjust stock",
           "d": "M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6",
           "cls": "text-tx2"
          },
          {
           "tip": "Add 10",
           "d": "M12 5v14M5 12h14",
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
         "k": "thumb",
         "tile": "#3A3632",
         "ini": "VS",
         "tc": "#ECE6DA"
        },
        {
         "k": "text",
         "lines": [
          {
           "t": "Vow Shorts",
           "link": true,
           "cls": "text-prx font-semibold"
          },
          {
           "t": "Size M · Black",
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
           "t": "FS-D00-VS-BLK-M",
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
           "t": "8",
           "link": false,
           "cls": "text-tx1 font-bold"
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
           "t": "4",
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
         "t": "In stock",
         "dot": true,
         "cls": "bg-oks text-okt"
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
           "t": "₹4,480",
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
         "k": "acts",
         "items": [
          {
           "tip": "Adjust stock",
           "d": "M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6",
           "cls": "text-tx2"
          },
          {
           "tip": "Add 10",
           "d": "M12 5v14M5 12h14",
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
         "k": "thumb",
         "tile": "#DDD5C6",
         "img": "/products/g-front.png"
        },
        {
         "k": "text",
         "lines": [
          {
           "t": "Bad Influence Tee",
           "link": true,
           "cls": "text-prx font-semibold"
          },
          {
           "t": "Size XL · Black",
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
           "t": "FS-D01-BI-BLK-XL",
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
           "t": "9",
           "link": false,
           "cls": "text-wnt font-bold"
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
           "t": "10",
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
         "t": "Low stock",
         "dot": true,
         "cls": "bg-wns text-wnt"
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
           "t": "₹5,760",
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
         "k": "acts",
         "items": [
          {
           "tip": "Adjust stock",
           "d": "M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6",
           "cls": "text-tx2"
          },
          {
           "tip": "Add 10",
           "d": "M12 5v14M5 12h14",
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
         "k": "thumb",
         "tile": "#3A3632",
         "ini": "PC",
         "tc": "#ECE6DA"
        },
        {
         "k": "text",
         "lines": [
          {
           "t": "Penance Crewneck",
           "link": true,
           "cls": "text-prx font-semibold"
          },
          {
           "t": "Size M · Charcoal",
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
           "t": "FS-D00-PC-GRY-M",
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
           "t": "9",
           "link": false,
           "cls": "text-tx1 font-bold"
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
           "t": "4",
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
         "t": "In stock",
         "dot": true,
         "cls": "bg-oks text-okt"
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
           "t": "₹9,450",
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
         "k": "acts",
         "items": [
          {
           "tip": "Adjust stock",
           "d": "M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6",
           "cls": "text-tx2"
          },
          {
           "tip": "Add 10",
           "d": "M12 5v14M5 12h14",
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
         "k": "thumb",
         "tile": "#CFC6B4",
         "img": "/products/g-long.png"
        },
        {
         "k": "text",
         "lines": [
          {
           "t": "Afterlife Long Sleeve",
           "link": true,
           "cls": "text-prx font-semibold"
          },
          {
           "t": "Size L · Ink",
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
           "t": "FS-D01-AF-INK-L",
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
           "t": "10",
           "link": false,
           "cls": "text-tx1 font-bold"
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
           "t": "6",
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
         "t": "In stock",
         "dot": true,
         "cls": "bg-oks text-okt"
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
           "t": "₹7,000",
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
         "k": "acts",
         "items": [
          {
           "tip": "Adjust stock",
           "d": "M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6",
           "cls": "text-tx2"
          },
          {
           "tip": "Add 10",
           "d": "M12 5v14M5 12h14",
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
         "k": "thumb",
         "tile": "#DDD5C6",
         "ini": "AT",
         "tc": "#1A1817"
        },
        {
         "k": "text",
         "lines": [
          {
           "t": "Altar Tee",
           "link": true,
           "cls": "text-prx font-semibold"
          },
          {
           "t": "Size S · Bone",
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
           "t": "FS-D00-AT-BNE-S",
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
           "t": "10",
           "link": false,
           "cls": "text-tx1 font-bold"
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
           "t": "8",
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
         "t": "In stock",
         "dot": true,
         "cls": "bg-oks text-okt"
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
           "t": "₹5,200",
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
         "k": "acts",
         "items": [
          {
           "tip": "Adjust stock",
           "d": "M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6",
           "cls": "text-tx2"
          },
          {
           "tip": "Add 10",
           "d": "M12 5v14M5 12h14",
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
         "k": "thumb",
         "tile": "#1A1817",
         "img": "/products/g-bone.png"
        },
        {
         "k": "text",
         "lines": [
          {
           "t": "Good Intentions Tee",
           "link": true,
           "cls": "text-prx font-semibold"
          },
          {
           "t": "Size XL · Bone",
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
           "t": "FS-D01-GI-BNE-XL",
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
           "t": "12",
           "link": false,
           "cls": "text-tx1 font-bold"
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
           "t": "10",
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
         "t": "In stock",
         "dot": true,
         "cls": "bg-oks text-okt"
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
           "t": "₹7,080",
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
         "k": "acts",
         "items": [
          {
           "tip": "Adjust stock",
           "d": "M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6",
           "cls": "text-tx2"
          },
          {
           "tip": "Add 10",
           "d": "M12 5v14M5 12h14",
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
         "k": "thumb",
         "tile": "#CFC6B4",
         "img": "/products/g-long.png"
        },
        {
         "k": "text",
         "lines": [
          {
           "t": "Afterlife Long Sleeve",
           "link": true,
           "cls": "text-prx font-semibold"
          },
          {
           "t": "Size M · Ink",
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
           "t": "FS-D01-AF-INK-M",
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
           "t": "12",
           "link": false,
           "cls": "text-tx1 font-bold"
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
           "t": "6",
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
         "t": "In stock",
         "dot": true,
         "cls": "bg-oks text-okt"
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
           "t": "₹8,400",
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
         "k": "acts",
         "items": [
          {
           "tip": "Adjust stock",
           "d": "M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6",
           "cls": "text-tx2"
          },
          {
           "tip": "Add 10",
           "d": "M12 5v14M5 12h14",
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
         "k": "thumb",
         "tile": "#DDD5C6",
         "img": "/products/g-front.png"
        },
        {
         "k": "text",
         "lines": [
          {
           "t": "Bad Influence Tee",
           "link": true,
           "cls": "text-prx font-semibold"
          },
          {
           "t": "Size S · Black",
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
           "t": "FS-D01-BI-BLK-S",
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
           "t": "14",
           "link": false,
           "cls": "text-tx1 font-bold"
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
           "t": "6",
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
           "t": "10",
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
         "t": "In stock",
         "dot": true,
         "cls": "bg-oks text-okt"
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
           "t": "₹8,960",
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
         "k": "acts",
         "items": [
          {
           "tip": "Adjust stock",
           "d": "M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6",
           "cls": "text-tx2"
          },
          {
           "tip": "Add 10",
           "d": "M12 5v14M5 12h14",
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
         "k": "thumb",
         "tile": "#DDD5C6",
         "ini": "AT",
         "tc": "#1A1817"
        },
        {
         "k": "text",
         "lines": [
          {
           "t": "Altar Tee",
           "link": true,
           "cls": "text-prx font-semibold"
          },
          {
           "t": "Size XL · Bone",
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
           "t": "FS-D00-AT-BNE-XL",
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
           "t": "14",
           "link": false,
           "cls": "text-tx1 font-bold"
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
           "t": "8",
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
         "t": "In stock",
         "dot": true,
         "cls": "bg-oks text-okt"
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
           "t": "₹7,280",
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
         "k": "acts",
         "items": [
          {
           "tip": "Adjust stock",
           "d": "M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6",
           "cls": "text-tx2"
          },
          {
           "tip": "Add 10",
           "d": "M12 5v14M5 12h14",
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
         "k": "thumb",
         "tile": "#1A1817",
         "img": "/products/g-bone.png"
        },
        {
         "k": "text",
         "lines": [
          {
           "t": "Good Intentions Tee",
           "link": true,
           "cls": "text-prx font-semibold"
          },
          {
           "t": "Size M · Bone",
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
           "t": "FS-D01-GI-BNE-M",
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
           "t": "16",
           "link": false,
           "cls": "text-tx1 font-bold"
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
           "t": "10",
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
         "t": "In stock",
         "dot": true,
         "cls": "bg-oks text-okt"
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
           "t": "₹9,440",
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
         "k": "acts",
         "items": [
          {
           "tip": "Adjust stock",
           "d": "M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6",
           "cls": "text-tx2"
          },
          {
           "tip": "Add 10",
           "d": "M12 5v14M5 12h14",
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
         "k": "thumb",
         "tile": "#DDD5C6",
         "img": "/products/g-front.png"
        },
        {
         "k": "text",
         "lines": [
          {
           "t": "Bad Influence Tee",
           "link": true,
           "cls": "text-prx font-semibold"
          },
          {
           "t": "Size L · Black",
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
           "t": "FS-D01-BI-BLK-L",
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
           "t": "18",
           "link": false,
           "cls": "text-tx1 font-bold"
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
           "t": "10",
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
         "t": "In stock",
         "dot": true,
         "cls": "bg-oks text-okt"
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
           "t": "₹11,520",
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
         "k": "acts",
         "items": [
          {
           "tip": "Adjust stock",
           "d": "M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6",
           "cls": "text-tx2"
          },
          {
           "tip": "Add 10",
           "d": "M12 5v14M5 12h14",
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
         "k": "thumb",
         "tile": "#DDD5C6",
         "ini": "AT",
         "tc": "#1A1817"
        },
        {
         "k": "text",
         "lines": [
          {
           "t": "Altar Tee",
           "link": true,
           "cls": "text-prx font-semibold"
          },
          {
           "t": "Size M · Bone",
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
           "t": "FS-D00-AT-BNE-M",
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
           "t": "18",
           "link": false,
           "cls": "text-tx1 font-bold"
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
           "t": "6",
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
           "t": "8",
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
         "t": "In stock",
         "dot": true,
         "cls": "bg-oks text-okt"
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
           "t": "₹9,360",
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
         "k": "acts",
         "items": [
          {
           "tip": "Adjust stock",
           "d": "M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6",
           "cls": "text-tx2"
          },
          {
           "tip": "Add 10",
           "d": "M12 5v14M5 12h14",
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
         "k": "thumb",
         "tile": "#DDD5C6",
         "ini": "AT",
         "tc": "#1A1817"
        },
        {
         "k": "text",
         "lines": [
          {
           "t": "Altar Tee",
           "link": true,
           "cls": "text-prx font-semibold"
          },
          {
           "t": "Size L · Bone",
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
           "t": "FS-D00-AT-BNE-L",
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
           "t": "20",
           "link": false,
           "cls": "text-tx1 font-bold"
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
           "t": "8",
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
         "t": "In stock",
         "dot": true,
         "cls": "bg-oks text-okt"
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
           "t": "₹10,400",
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
         "k": "acts",
         "items": [
          {
           "tip": "Adjust stock",
           "d": "M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6",
           "cls": "text-tx2"
          },
          {
           "tip": "Add 10",
           "d": "M12 5v14M5 12h14",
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
         "k": "thumb",
         "tile": "#1A1817",
         "img": "/products/g-bone.png"
        },
        {
         "k": "text",
         "lines": [
          {
           "t": "Good Intentions Tee",
           "link": true,
           "cls": "text-prx font-semibold"
          },
          {
           "t": "Size L · Bone",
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
           "t": "FS-D01-GI-BNE-L",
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
           "t": "21",
           "link": false,
           "cls": "text-tx1 font-bold"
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
           "t": "6",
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
           "t": "10",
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
         "t": "In stock",
         "dot": true,
         "cls": "bg-oks text-okt"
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
           "t": "₹12,390",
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
         "k": "acts",
         "items": [
          {
           "tip": "Adjust stock",
           "d": "M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6",
           "cls": "text-tx2"
          },
          {
           "tip": "Add 10",
           "d": "M12 5v14M5 12h14",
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
         "k": "thumb",
         "tile": "#DDD5C6",
         "img": "/products/g-front.png"
        },
        {
         "k": "text",
         "lines": [
          {
           "t": "Bad Influence Tee",
           "link": true,
           "cls": "text-prx font-semibold"
          },
          {
           "t": "Size M · Black",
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
           "t": "FS-D01-BI-BLK-M",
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
           "t": "22",
           "link": false,
           "cls": "text-tx1 font-bold"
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
           "t": "9",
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
           "t": "10",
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
         "t": "In stock",
         "dot": true,
         "cls": "bg-oks text-okt"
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
           "t": "₹14,080",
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
         "k": "acts",
         "items": [
          {
           "tip": "Adjust stock",
           "d": "M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6",
           "cls": "text-tx2"
          },
          {
           "tip": "Add 10",
           "d": "M12 5v14M5 12h14",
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
         "k": "thumb",
         "tile": "#DDD5C6",
         "ini": "RT",
         "tc": "#1A1817"
        },
        {
         "k": "text",
         "lines": [
          {
           "t": "Relic Tote",
           "link": true,
           "cls": "text-prx font-semibold"
          },
          {
           "t": "One size · Natural",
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
           "t": "FS-ACC-RT-NAT",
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
           "t": "35",
           "link": false,
           "cls": "text-tx1 font-bold"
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
           "t": "10",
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
         "t": "In stock",
         "dot": true,
         "cls": "bg-oks text-okt"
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
           "t": "₹9,100",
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
         "k": "acts",
         "items": [
          {
           "tip": "Adjust stock",
           "d": "M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6",
           "cls": "text-tx2"
          },
          {
           "tip": "Add 10",
           "d": "M12 5v14M5 12h14",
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
         "k": "thumb",
         "tile": "#5E1A24",
         "ini": "HC",
         "tc": "#ECE6DA"
        },
        {
         "k": "text",
         "lines": [
          {
           "t": "Halo Cap",
           "link": true,
           "cls": "text-prx font-semibold"
          },
          {
           "t": "One size · Black",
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
           "t": "FS-ACC-HC-BLK",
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
           "t": "42",
           "link": false,
           "cls": "text-tx1 font-bold"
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
           "t": "15",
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
         "t": "In stock",
         "dot": true,
         "cls": "bg-oks text-okt"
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
           "t": "₹13,020",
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
         "k": "acts",
         "items": [
          {
           "tip": "Adjust stock",
           "d": "M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6",
           "cls": "text-tx2"
          },
          {
           "tip": "Add 10",
           "d": "M12 5v14M5 12h14",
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
   "t": "Needs restock",
   "n": "22",
   "rows": [
    {
     "cells": [
      {
       "al": "left",
       "parts": [
        {
         "k": "thumb",
         "tile": "#DDD5C6",
         "img": "/products/g-front.png"
        },
        {
         "k": "text",
         "lines": [
          {
           "t": "Bad Influence Tee",
           "link": true,
           "cls": "text-prx font-semibold"
          },
          {
           "t": "Size XXL · Black",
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
           "t": "FS-D01-BI-BLK-XXL",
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
           "t": "0",
           "link": false,
           "cls": "text-dgt font-bold"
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
           "t": "10",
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
         "t": "Out of stock",
         "dot": true,
         "cls": "bg-dgs text-dgt"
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
           "t": "₹0",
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
         "k": "acts",
         "items": [
          {
           "tip": "Adjust stock",
           "d": "M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6",
           "cls": "text-tx2"
          },
          {
           "tip": "Add 10",
           "d": "M12 5v14M5 12h14",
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
         "k": "thumb",
         "tile": "#1A1817",
         "img": "/products/g-bone.png"
        },
        {
         "k": "text",
         "lines": [
          {
           "t": "Good Intentions Tee",
           "link": true,
           "cls": "text-prx font-semibold"
          },
          {
           "t": "Size S · Bone",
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
           "t": "FS-D01-GI-BNE-S",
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
           "t": "0",
           "link": false,
           "cls": "text-dgt font-bold"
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
           "t": "10",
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
         "t": "Out of stock",
         "dot": true,
         "cls": "bg-dgs text-dgt"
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
           "t": "₹0",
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
         "k": "acts",
         "items": [
          {
           "tip": "Adjust stock",
           "d": "M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6",
           "cls": "text-tx2"
          },
          {
           "tip": "Add 10",
           "d": "M12 5v14M5 12h14",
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
         "k": "thumb",
         "tile": "#CFC6B4",
         "img": "/products/g-long.png"
        },
        {
         "k": "text",
         "lines": [
          {
           "t": "Afterlife Long Sleeve",
           "link": true,
           "cls": "text-prx font-semibold"
          },
          {
           "t": "Size XL · Ink",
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
           "t": "FS-D01-AF-INK-XL",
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
           "t": "0",
           "link": false,
           "cls": "text-dgt font-bold"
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
           "t": "6",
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
         "t": "Out of stock",
         "dot": true,
         "cls": "bg-dgs text-dgt"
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
           "t": "₹0",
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
         "k": "acts",
         "items": [
          {
           "tip": "Adjust stock",
           "d": "M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6",
           "cls": "text-tx2"
          },
          {
           "tip": "Add 10",
           "d": "M12 5v14M5 12h14",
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
         "k": "thumb",
         "tile": "#0F0E0D",
         "ini": "CH",
         "tc": "#ECE6DA"
        },
        {
         "k": "text",
         "lines": [
          {
           "t": "Confession Hoodie",
           "link": true,
           "cls": "text-prx font-semibold"
          },
          {
           "t": "Size XXL · Black",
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
           "t": "FS-D00-CH-BLK-XXL",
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
           "t": "0",
           "link": false,
           "cls": "text-dgt font-bold"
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
           "t": "5",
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
         "t": "Out of stock",
         "dot": true,
         "cls": "bg-dgs text-dgt"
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
           "t": "₹0",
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
         "k": "acts",
         "items": [
          {
           "tip": "Adjust stock",
           "d": "M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6",
           "cls": "text-tx2"
          },
          {
           "tip": "Add 10",
           "d": "M12 5v14M5 12h14",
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
         "k": "thumb",
         "tile": "#1A1817",
         "ini": "MB",
         "tc": "#ECE6DA"
        },
        {
         "k": "text",
         "lines": [
          {
           "t": "Martyr Beanie",
           "link": true,
           "cls": "text-prx font-semibold"
          },
          {
           "t": "One size · Black",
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
           "t": "FS-ACC-MB-BLK",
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
           "t": "0",
           "link": false,
           "cls": "text-dgt font-bold"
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
           "t": "10",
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
         "t": "Out of stock",
         "dot": true,
         "cls": "bg-dgs text-dgt"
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
           "t": "₹0",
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
         "k": "acts",
         "items": [
          {
           "tip": "Adjust stock",
           "d": "M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6",
           "cls": "text-tx2"
          },
          {
           "tip": "Add 10",
           "d": "M12 5v14M5 12h14",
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
         "k": "thumb",
         "tile": "#A23A35",
         "img": "/products/g-tee.png"
        },
        {
         "k": "text",
         "lines": [
          {
           "t": "Patron of Nothing Tee",
           "link": true,
           "cls": "text-prx font-semibold"
          },
          {
           "t": "Size XXL · Black",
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
           "t": "FS-D01-PN-BLK-XXL",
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
           "cls": "text-wnt font-bold"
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
           "t": "8",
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
         "t": "Low stock",
         "dot": true,
         "cls": "bg-wns text-wnt"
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
           "t": "₹720",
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
         "k": "acts",
         "items": [
          {
           "tip": "Adjust stock",
           "d": "M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6",
           "cls": "text-tx2"
          },
          {
           "tip": "Add 10",
           "d": "M12 5v14M5 12h14",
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
         "k": "thumb",
         "tile": "#A23A35",
         "img": "/products/g-tee.png"
        },
        {
         "k": "text",
         "lines": [
          {
           "t": "Patron of Nothing Tee",
           "link": true,
           "cls": "text-prx font-semibold"
          },
          {
           "t": "Size XL · Black",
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
           "t": "FS-D01-PN-BLK-XL",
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
           "cls": "text-wnt font-bold"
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
           "t": "8",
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
         "t": "Low stock",
         "dot": true,
         "cls": "bg-wns text-wnt"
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
           "t": "₹1,440",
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
         "k": "acts",
         "items": [
          {
           "tip": "Adjust stock",
           "d": "M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6",
           "cls": "text-tx2"
          },
          {
           "tip": "Add 10",
           "d": "M12 5v14M5 12h14",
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
         "k": "thumb",
         "tile": "#0F0E0D",
         "ini": "CH",
         "tc": "#ECE6DA"
        },
        {
         "k": "text",
         "lines": [
          {
           "t": "Confession Hoodie",
           "link": true,
           "cls": "text-prx font-semibold"
          },
          {
           "t": "Size XL · Black",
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
           "t": "FS-D00-CH-BLK-XL",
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
           "cls": "text-wnt font-bold"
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
           "t": "5",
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
         "t": "Low stock",
         "dot": true,
         "cls": "bg-wns text-wnt"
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
           "t": "₹2,500",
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
         "k": "acts",
         "items": [
          {
           "tip": "Adjust stock",
           "d": "M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6",
           "cls": "text-tx2"
          },
          {
           "tip": "Add 10",
           "d": "M12 5v14M5 12h14",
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
         "k": "thumb",
         "tile": "#3A3632",
         "ini": "VS",
         "tc": "#ECE6DA"
        },
        {
         "k": "text",
         "lines": [
          {
           "t": "Vow Shorts",
           "link": true,
           "cls": "text-prx font-semibold"
          },
          {
           "t": "Size XXL · Black",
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
           "t": "FS-D00-VS-BLK-XXL",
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
           "cls": "text-wnt font-bold"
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
           "t": "4",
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
         "t": "Low stock",
         "dot": true,
         "cls": "bg-wns text-wnt"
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
           "t": "₹1,120",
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
         "k": "acts",
         "items": [
          {
           "tip": "Adjust stock",
           "d": "M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6",
           "cls": "text-tx2"
          },
          {
           "tip": "Add 10",
           "d": "M12 5v14M5 12h14",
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
         "k": "thumb",
         "tile": "#A23A35",
         "img": "/products/g-tee.png"
        },
        {
         "k": "text",
         "lines": [
          {
           "t": "Patron of Nothing Tee",
           "link": true,
           "cls": "text-prx font-semibold"
          },
          {
           "t": "Size M · Black",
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
           "t": "FS-D01-PN-BLK-M",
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
           "cls": "text-wnt font-bold"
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
           "t": "8",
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
         "t": "Low stock",
         "dot": true,
         "cls": "bg-wns text-wnt"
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
           "t": "₹2,160",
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
         "k": "acts",
         "items": [
          {
           "tip": "Adjust stock",
           "d": "M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6",
           "cls": "text-tx2"
          },
          {
           "tip": "Add 10",
           "d": "M12 5v14M5 12h14",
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
         "k": "thumb",
         "tile": "#0F0E0D",
         "ini": "CH",
         "tc": "#ECE6DA"
        },
        {
         "k": "text",
         "lines": [
          {
           "t": "Confession Hoodie",
           "link": true,
           "cls": "text-prx font-semibold"
          },
          {
           "t": "Size S · Black",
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
           "t": "FS-D00-CH-BLK-S",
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
           "cls": "text-wnt font-bold"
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
           "t": "5",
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
         "t": "Low stock",
         "dot": true,
         "cls": "bg-wns text-wnt"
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
           "t": "₹3,750",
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
         "k": "acts",
         "items": [
          {
           "tip": "Adjust stock",
           "d": "M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6",
           "cls": "text-tx2"
          },
          {
           "tip": "Add 10",
           "d": "M12 5v14M5 12h14",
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
         "k": "thumb",
         "tile": "#3A3632",
         "ini": "PC",
         "tc": "#ECE6DA"
        },
        {
         "k": "text",
         "lines": [
          {
           "t": "Penance Crewneck",
           "link": true,
           "cls": "text-prx font-semibold"
          },
          {
           "t": "Size XXL · Charcoal",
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
           "t": "FS-D00-PC-GRY-XXL",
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
           "cls": "text-wnt font-bold"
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
           "t": "4",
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
         "t": "Low stock",
         "dot": true,
         "cls": "bg-wns text-wnt"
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
           "t": "₹3,150",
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
         "k": "acts",
         "items": [
          {
           "tip": "Adjust stock",
           "d": "M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6",
           "cls": "text-tx2"
          },
          {
           "tip": "Add 10",
           "d": "M12 5v14M5 12h14",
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
         "k": "thumb",
         "tile": "#A23A35",
         "img": "/products/g-tee.png"
        },
        {
         "k": "text",
         "lines": [
          {
           "t": "Patron of Nothing Tee",
           "link": true,
           "cls": "text-prx font-semibold"
          },
          {
           "t": "Size L · Black",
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
           "t": "FS-D01-PN-BLK-L",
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
           "t": "4",
           "link": false,
           "cls": "text-wnt font-bold"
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
           "t": "8",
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
         "t": "Low stock",
         "dot": true,
         "cls": "bg-wns text-wnt"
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
           "t": "₹2,880",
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
         "k": "acts",
         "items": [
          {
           "tip": "Adjust stock",
           "d": "M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6",
           "cls": "text-tx2"
          },
          {
           "tip": "Add 10",
           "d": "M12 5v14M5 12h14",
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
         "k": "thumb",
         "tile": "#CFC6B4",
         "img": "/products/g-long.png"
        },
        {
         "k": "text",
         "lines": [
          {
           "t": "Afterlife Long Sleeve",
           "link": true,
           "cls": "text-prx font-semibold"
          },
          {
           "t": "Size XXL · Ink",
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
           "t": "FS-D01-AF-INK-XXL",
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
           "t": "4",
           "link": false,
           "cls": "text-wnt font-bold"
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
           "t": "6",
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
         "t": "Low stock",
         "dot": true,
         "cls": "bg-wns text-wnt"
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
           "t": "₹2,800",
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
         "k": "acts",
         "items": [
          {
           "tip": "Adjust stock",
           "d": "M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6",
           "cls": "text-tx2"
          },
          {
           "tip": "Add 10",
           "d": "M12 5v14M5 12h14",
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
         "k": "thumb",
         "tile": "#3A3632",
         "ini": "PC",
         "tc": "#ECE6DA"
        },
        {
         "k": "text",
         "lines": [
          {
           "t": "Penance Crewneck",
           "link": true,
           "cls": "text-prx font-semibold"
          },
          {
           "t": "Size S · Charcoal",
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
           "t": "FS-D00-PC-GRY-S",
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
           "t": "4",
           "link": false,
           "cls": "text-wnt font-bold"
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
           "t": "4",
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
         "t": "Low stock",
         "dot": true,
         "cls": "bg-wns text-wnt"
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
           "t": "₹4,200",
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
         "k": "acts",
         "items": [
          {
           "tip": "Adjust stock",
           "d": "M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6",
           "cls": "text-tx2"
          },
          {
           "tip": "Add 10",
           "d": "M12 5v14M5 12h14",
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
         "k": "thumb",
         "tile": "#3A3632",
         "ini": "VS",
         "tc": "#ECE6DA"
        },
        {
         "k": "text",
         "lines": [
          {
           "t": "Vow Shorts",
           "link": true,
           "cls": "text-prx font-semibold"
          },
          {
           "t": "Size XL · Black",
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
           "t": "FS-D00-VS-BLK-XL",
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
           "t": "4",
           "link": false,
           "cls": "text-wnt font-bold"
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
           "t": "4",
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
         "t": "Low stock",
         "dot": true,
         "cls": "bg-wns text-wnt"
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
           "t": "₹2,240",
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
         "k": "acts",
         "items": [
          {
           "tip": "Adjust stock",
           "d": "M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6",
           "cls": "text-tx2"
          },
          {
           "tip": "Add 10",
           "d": "M12 5v14M5 12h14",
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
         "k": "thumb",
         "tile": "#0F0E0D",
         "ini": "CH",
         "tc": "#ECE6DA"
        },
        {
         "k": "text",
         "lines": [
          {
           "t": "Confession Hoodie",
           "link": true,
           "cls": "text-prx font-semibold"
          },
          {
           "t": "Size L · Black",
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
           "t": "FS-D00-CH-BLK-L",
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
           "t": "5",
           "link": false,
           "cls": "text-wnt font-bold"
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
           "t": "5",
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
         "t": "Low stock",
         "dot": true,
         "cls": "bg-wns text-wnt"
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
           "t": "₹6,250",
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
         "k": "acts",
         "items": [
          {
           "tip": "Adjust stock",
           "d": "M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6",
           "cls": "text-tx2"
          },
          {
           "tip": "Add 10",
           "d": "M12 5v14M5 12h14",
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
         "k": "thumb",
         "tile": "#1A1817",
         "img": "/products/g-bone.png"
        },
        {
         "k": "text",
         "lines": [
          {
           "t": "Good Intentions Tee",
           "link": true,
           "cls": "text-prx font-semibold"
          },
          {
           "t": "Size XXL · Bone",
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
           "t": "FS-D01-GI-BNE-XXL",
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
           "t": "6",
           "link": false,
           "cls": "text-wnt font-bold"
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
           "t": "10",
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
         "t": "Low stock",
         "dot": true,
         "cls": "bg-wns text-wnt"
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
           "t": "₹3,540",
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
         "k": "acts",
         "items": [
          {
           "tip": "Adjust stock",
           "d": "M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6",
           "cls": "text-tx2"
          },
          {
           "tip": "Add 10",
           "d": "M12 5v14M5 12h14",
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
         "k": "thumb",
         "tile": "#A23A35",
         "img": "/products/g-tee.png"
        },
        {
         "k": "text",
         "lines": [
          {
           "t": "Patron of Nothing Tee",
           "link": true,
           "cls": "text-prx font-semibold"
          },
          {
           "t": "Size S · Black",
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
           "t": "FS-D01-PN-BLK-S",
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
           "t": "6",
           "link": false,
           "cls": "text-wnt font-bold"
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
           "t": "8",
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
         "t": "Low stock",
         "dot": true,
         "cls": "bg-wns text-wnt"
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
           "t": "₹4,320",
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
         "k": "acts",
         "items": [
          {
           "tip": "Adjust stock",
           "d": "M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6",
           "cls": "text-tx2"
          },
          {
           "tip": "Add 10",
           "d": "M12 5v14M5 12h14",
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
         "k": "thumb",
         "tile": "#DDD5C6",
         "ini": "AT",
         "tc": "#1A1817"
        },
        {
         "k": "text",
         "lines": [
          {
           "t": "Altar Tee",
           "link": true,
           "cls": "text-prx font-semibold"
          },
          {
           "t": "Size XXL · Bone",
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
           "t": "FS-D00-AT-BNE-XXL",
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
           "t": "7",
           "link": false,
           "cls": "text-wnt font-bold"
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
           "t": "8",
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
         "t": "Low stock",
         "dot": true,
         "cls": "bg-wns text-wnt"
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
           "t": "₹3,640",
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
         "k": "acts",
         "items": [
          {
           "tip": "Adjust stock",
           "d": "M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6",
           "cls": "text-tx2"
          },
          {
           "tip": "Add 10",
           "d": "M12 5v14M5 12h14",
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
         "k": "thumb",
         "tile": "#CFC6B4",
         "ini": "SS",
         "tc": "#1A1817"
        },
        {
         "k": "text",
         "lines": [
          {
           "t": "Sinner Socks (2-pack)",
           "link": true,
           "cls": "text-prx font-semibold"
          },
          {
           "t": "One size · Black / Bone",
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
           "t": "FS-ACC-SS-MIX",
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
           "t": "8",
           "link": false,
           "cls": "text-wnt font-bold"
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
           "t": "15",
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
         "t": "Low stock",
         "dot": true,
         "cls": "bg-wns text-wnt"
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
           "t": "₹1,120",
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
         "k": "acts",
         "items": [
          {
           "tip": "Adjust stock",
           "d": "M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6",
           "cls": "text-tx2"
          },
          {
           "tip": "Add 10",
           "d": "M12 5v14M5 12h14",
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
         "k": "thumb",
         "tile": "#DDD5C6",
         "img": "/products/g-front.png"
        },
        {
         "k": "text",
         "lines": [
          {
           "t": "Bad Influence Tee",
           "link": true,
           "cls": "text-prx font-semibold"
          },
          {
           "t": "Size XL · Black",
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
           "t": "FS-D01-BI-BLK-XL",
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
           "t": "9",
           "link": false,
           "cls": "text-wnt font-bold"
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
           "t": "10",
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
         "t": "Low stock",
         "dot": true,
         "cls": "bg-wns text-wnt"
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
           "t": "₹5,760",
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
         "k": "acts",
         "items": [
          {
           "tip": "Adjust stock",
           "d": "M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6",
           "cls": "text-tx2"
          },
          {
           "tip": "Add 10",
           "d": "M12 5v14M5 12h14",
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
