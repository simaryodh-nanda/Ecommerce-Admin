// Generated from the rendered design HTML. Re-run the extractor to refresh.
import type { ListSpec } from "@/components/list-page";

export const products: ListSpec = {
 "title": "Products",
 "sub": "11 live on the storefront · 2 drafts · 9 need restocking",
 "acts": [
  {
   "t": "Import",
   "pri": false,
   "d": "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12",
   "tip": "Import products from a CSV file"
  },
  {
   "t": "Export CSV",
   "pri": false,
   "d": "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3",
   "tip": "Export CSV"
  },
  {
   "t": "Add product",
   "pri": true,
   "d": "M12 5v14M5 12h14",
   "tip": "Add product"
  }
 ],
 "note": "",
 "stats": [],
 "ph": "Product name, SKU or tag",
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
   "lab": "Price",
   "opts": [
    "Any price",
    "Under ₹1,000",
    "₹1,000 – ₹1,999",
    "₹2,000 – ₹2,999",
    "₹3,000 and above"
   ]
  },
  {
   "lab": "Availability",
   "opts": [
    "Any availability",
    "In stock",
    "Low stock",
    "Out of stock"
   ]
  },
  {
   "lab": "Status",
   "opts": [
    "Any status",
    "Active",
    "Inactive",
    "Draft"
   ]
  }
 ],
 "count": "products",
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
   "t": "CATEGORY",
   "al": "left",
   "sort": true,
   "dir": ""
  },
  {
   "t": "PRICE",
   "al": "right",
   "sort": true,
   "dir": ""
  },
  {
   "t": "STOCK",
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
   "t": "CREATED",
   "al": "left",
   "sort": true,
   "dir": "desc"
  },
  {
   "t": "ACTIONS",
   "al": "right",
   "sort": false,
   "dir": ""
  }
 ],
 "tabs": [],
 "rows": [
  {
   "cells": [
    {
     "al": "left",
     "parts": [
      {
       "k": "thumb",
       "tile": "#4A443C",
       "ini": "GC",
       "tc": "#ECE6DA"
      },
      {
       "k": "text",
       "lines": [
        {
         "t": "Gospel Cargo Pants",
         "link": true,
         "cls": "text-prx font-semibold"
        },
        {
         "t": "Olive · 5 variants",
         "link": false,
         "cls": "text-tx2 text-[12.5px]"
        }
       ]
      }
     ]
    },
    {
     "al": "left",
     "parts": [
      {
       "k": "text",
       "lines": [
        {
         "t": "FS-D02-GC-OLV",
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
         "t": "Bottoms",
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
         "t": "₹2,999",
         "link": false,
         "cls": "text-tx1 font-semibold"
        }
       ]
      }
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
         "cls": "text-tx1 font-medium"
        }
       ]
      },
      {
       "k": "pill",
       "t": "Out of stock",
       "dot": false,
       "cls": "bg-dgs text-dgt"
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
       "k": "acts",
       "items": [
        {
         "tip": "Edit",
         "d": "M17 3a2.8 2.8 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5z",
         "cls": "text-tx2"
        },
        {
         "tip": "Duplicate",
         "d": "M9 9h11v11H9zM5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1",
         "cls": "text-tx2"
        },
        {
         "tip": "Delete",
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
       "k": "thumb",
       "tile": "#5E1A24",
       "ini": "RH",
       "tc": "#ECE6DA"
      },
      {
       "k": "text",
       "lines": [
        {
         "t": "Requiem Hoodie",
         "link": true,
         "cls": "text-prx font-semibold"
        },
        {
         "t": "Oxblood · 5 variants",
         "link": false,
         "cls": "text-tx2 text-[12.5px]"
        }
       ]
      }
     ]
    },
    {
     "al": "left",
     "parts": [
      {
       "k": "text",
       "lines": [
        {
         "t": "FS-D02-RQ-OXB",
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
         "t": "Hoodies",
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
         "t": "₹3,499",
         "link": false,
         "cls": "text-tx1 font-semibold"
        }
       ]
      }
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
         "cls": "text-tx1 font-medium"
        }
       ]
      },
      {
       "k": "pill",
       "t": "Out of stock",
       "dot": false,
       "cls": "bg-dgs text-dgt"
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
       "k": "acts",
       "items": [
        {
         "tip": "Edit",
         "d": "M17 3a2.8 2.8 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5z",
         "cls": "text-tx2"
        },
        {
         "tip": "Duplicate",
         "d": "M9 9h11v11H9zM5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1",
         "cls": "text-tx2"
        },
        {
         "tip": "Delete",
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
         "t": "Black · 5 variants",
         "link": false,
         "cls": "text-tx2 text-[12.5px]"
        }
       ]
      }
     ]
    },
    {
     "al": "left",
     "parts": [
      {
       "k": "text",
       "lines": [
        {
         "t": "FS-D01-BI-BLK",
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
         "t": "T-shirts",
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
         "t": "₹1,799",
         "link": false,
         "cls": "text-tx1 font-semibold"
        }
       ]
      }
     ]
    },
    {
     "al": "right",
     "parts": [
      {
       "k": "text",
       "lines": [
        {
         "t": "63",
         "link": false,
         "cls": "text-tx1 font-medium"
        }
       ]
      },
      {
       "k": "pill",
       "t": "Low stock",
       "dot": false,
       "cls": "bg-wns text-wnt"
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
     "al": "left",
     "parts": [
      {
       "k": "text",
       "lines": [
        {
         "t": "18 Sep 2026",
         "link": false,
         "cls": "text-tx2"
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
         "tip": "Edit",
         "d": "M17 3a2.8 2.8 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5z",
         "cls": "text-tx2"
        },
        {
         "tip": "Duplicate",
         "d": "M9 9h11v11H9zM5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1",
         "cls": "text-tx2"
        },
        {
         "tip": "Delete",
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
         "t": "Bone · 5 variants",
         "link": false,
         "cls": "text-tx2 text-[12.5px]"
        }
       ]
      }
     ]
    },
    {
     "al": "left",
     "parts": [
      {
       "k": "text",
       "lines": [
        {
         "t": "FS-D01-GI-BNE",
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
         "t": "T-shirts",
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
         "t": "₹1,699",
         "link": false,
         "cls": "text-tx1 font-semibold"
        }
       ]
      }
     ]
    },
    {
     "al": "right",
     "parts": [
      {
       "k": "text",
       "lines": [
        {
         "t": "55",
         "link": false,
         "cls": "text-tx1 font-medium"
        }
       ]
      },
      {
       "k": "pill",
       "t": "Low stock",
       "dot": false,
       "cls": "bg-wns text-wnt"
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
     "al": "left",
     "parts": [
      {
       "k": "text",
       "lines": [
        {
         "t": "18 Sep 2026",
         "link": false,
         "cls": "text-tx2"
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
         "tip": "Edit",
         "d": "M17 3a2.8 2.8 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5z",
         "cls": "text-tx2"
        },
        {
         "tip": "Duplicate",
         "d": "M9 9h11v11H9zM5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1",
         "cls": "text-tx2"
        },
        {
         "tip": "Delete",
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
         "t": "Black · 5 variants",
         "link": false,
         "cls": "text-tx2 text-[12.5px]"
        }
       ]
      }
     ]
    },
    {
     "al": "left",
     "parts": [
      {
       "k": "text",
       "lines": [
        {
         "t": "FS-D01-PN-BLK",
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
         "t": "T-shirts",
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
         "t": "₹1,999",
         "link": false,
         "cls": "text-tx1 font-semibold"
        }
       ]
      }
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
         "cls": "text-tx1 font-medium"
        }
       ]
      },
      {
       "k": "pill",
       "t": "Low stock",
       "dot": false,
       "cls": "bg-wns text-wnt"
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
     "al": "left",
     "parts": [
      {
       "k": "text",
       "lines": [
        {
         "t": "18 Sep 2026",
         "link": false,
         "cls": "text-tx2"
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
         "tip": "Edit",
         "d": "M17 3a2.8 2.8 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5z",
         "cls": "text-tx2"
        },
        {
         "tip": "Duplicate",
         "d": "M9 9h11v11H9zM5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1",
         "cls": "text-tx2"
        },
        {
         "tip": "Delete",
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
         "t": "Ink · 5 variants",
         "link": false,
         "cls": "text-tx2 text-[12.5px]"
        }
       ]
      }
     ]
    },
    {
     "al": "left",
     "parts": [
      {
       "k": "text",
       "lines": [
        {
         "t": "FS-D01-AF-INK",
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
         "t": "Long sleeves",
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
         "t": "₹1,899",
         "link": false,
         "cls": "text-tx1 font-semibold"
        }
       ]
      }
     ]
    },
    {
     "al": "right",
     "parts": [
      {
       "k": "text",
       "lines": [
        {
         "t": "34",
         "link": false,
         "cls": "text-tx1 font-medium"
        }
       ]
      },
      {
       "k": "pill",
       "t": "Low stock",
       "dot": false,
       "cls": "bg-wns text-wnt"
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
     "al": "left",
     "parts": [
      {
       "k": "text",
       "lines": [
        {
         "t": "18 Sep 2026",
         "link": false,
         "cls": "text-tx2"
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
         "tip": "Edit",
         "d": "M17 3a2.8 2.8 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5z",
         "cls": "text-tx2"
        },
        {
         "tip": "Duplicate",
         "d": "M9 9h11v11H9zM5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1",
         "cls": "text-tx2"
        },
        {
         "tip": "Delete",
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
         "t": "Black · 5 variants",
         "link": false,
         "cls": "text-tx2 text-[12.5px]"
        }
       ]
      }
     ]
    },
    {
     "al": "left",
     "parts": [
      {
       "k": "text",
       "lines": [
        {
         "t": "FS-D00-CH-BLK",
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
         "t": "Hoodies",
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
        },
        {
         "t": "was ₹3,299",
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
         "t": "17",
         "link": false,
         "cls": "text-tx1 font-medium"
        }
       ]
      },
      {
       "k": "pill",
       "t": "Low stock",
       "dot": false,
       "cls": "bg-wns text-wnt"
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
     "al": "left",
     "parts": [
      {
       "k": "text",
       "lines": [
        {
         "t": "2 Mar 2026",
         "link": false,
         "cls": "text-tx2"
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
         "tip": "Edit",
         "d": "M17 3a2.8 2.8 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5z",
         "cls": "text-tx2"
        },
        {
         "tip": "Duplicate",
         "d": "M9 9h11v11H9zM5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1",
         "cls": "text-tx2"
        },
        {
         "tip": "Delete",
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
         "t": "Bone · 5 variants",
         "link": false,
         "cls": "text-tx2 text-[12.5px]"
        }
       ]
      }
     ]
    },
    {
     "al": "left",
     "parts": [
      {
       "k": "text",
       "lines": [
        {
         "t": "FS-D00-AT-BNE",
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
         "t": "T-shirts",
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
         "t": "₹1,199",
         "link": false,
         "cls": "text-tx1 font-semibold"
        },
        {
         "t": "was ₹1,499",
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
         "t": "69",
         "link": false,
         "cls": "text-tx1 font-medium"
        }
       ]
      },
      {
       "k": "pill",
       "t": "Low stock",
       "dot": false,
       "cls": "bg-wns text-wnt"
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
     "al": "left",
     "parts": [
      {
       "k": "text",
       "lines": [
        {
         "t": "2 Mar 2026",
         "link": false,
         "cls": "text-tx2"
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
         "tip": "Edit",
         "d": "M17 3a2.8 2.8 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5z",
         "cls": "text-tx2"
        },
        {
         "tip": "Duplicate",
         "d": "M9 9h11v11H9zM5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1",
         "cls": "text-tx2"
        },
        {
         "tip": "Delete",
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
         "t": "Charcoal · 5 variants",
         "link": false,
         "cls": "text-tx2 text-[12.5px]"
        }
       ]
      }
     ]
    },
    {
     "al": "left",
     "parts": [
      {
       "k": "text",
       "lines": [
        {
         "t": "FS-D00-PC-GRY",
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
         "t": "Sweatshirts",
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
     "al": "right",
     "parts": [
      {
       "k": "text",
       "lines": [
        {
         "t": "30",
         "link": false,
         "cls": "text-tx1 font-medium"
        }
       ]
      },
      {
       "k": "pill",
       "t": "Low stock",
       "dot": false,
       "cls": "bg-wns text-wnt"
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
     "al": "left",
     "parts": [
      {
       "k": "text",
       "lines": [
        {
         "t": "2 Mar 2026",
         "link": false,
         "cls": "text-tx2"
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
         "tip": "Edit",
         "d": "M17 3a2.8 2.8 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5z",
         "cls": "text-tx2"
        },
        {
         "tip": "Duplicate",
         "d": "M9 9h11v11H9zM5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1",
         "cls": "text-tx2"
        },
        {
         "tip": "Delete",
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
         "t": "Black · 1 variant",
         "link": false,
         "cls": "text-tx2 text-[12.5px]"
        }
       ]
      }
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
     "al": "left",
     "parts": [
      {
       "k": "text",
       "lines": [
        {
         "t": "Accessories",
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
         "t": "₹999",
         "link": false,
         "cls": "text-tx1 font-semibold"
        }
       ]
      }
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
       "k": "pill",
       "t": "Active",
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
         "t": "2 Mar 2026",
         "link": false,
         "cls": "text-tx2"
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
         "tip": "Edit",
         "d": "M17 3a2.8 2.8 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5z",
         "cls": "text-tx2"
        },
        {
         "tip": "Duplicate",
         "d": "M9 9h11v11H9zM5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1",
         "cls": "text-tx2"
        },
        {
         "tip": "Delete",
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
         "t": "Black · 5 variants",
         "link": false,
         "cls": "text-tx2 text-[12.5px]"
        }
       ]
      }
     ]
    },
    {
     "al": "left",
     "parts": [
      {
       "k": "text",
       "lines": [
        {
         "t": "FS-D00-VS-BLK",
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
         "t": "Bottoms",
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
         "t": "₹1,599",
         "link": false,
         "cls": "text-tx1 font-semibold"
        }
       ]
      }
     ]
    },
    {
     "al": "right",
     "parts": [
      {
       "k": "text",
       "lines": [
        {
         "t": "25",
         "link": false,
         "cls": "text-tx1 font-medium"
        }
       ]
      },
      {
       "k": "pill",
       "t": "Low stock",
       "dot": false,
       "cls": "bg-wns text-wnt"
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
     "al": "left",
     "parts": [
      {
       "k": "text",
       "lines": [
        {
         "t": "2 Mar 2026",
         "link": false,
         "cls": "text-tx2"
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
         "tip": "Edit",
         "d": "M17 3a2.8 2.8 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5z",
         "cls": "text-tx2"
        },
        {
         "tip": "Duplicate",
         "d": "M9 9h11v11H9zM5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1",
         "cls": "text-tx2"
        },
        {
         "tip": "Delete",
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
         "t": "Black / Bone · 1 variant",
         "link": false,
         "cls": "text-tx2 text-[12.5px]"
        }
       ]
      }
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
     "al": "left",
     "parts": [
      {
       "k": "text",
       "lines": [
        {
         "t": "Accessories",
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
         "t": "₹549",
         "link": false,
         "cls": "text-tx1 font-semibold"
        }
       ]
      }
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
         "cls": "text-tx1 font-medium"
        }
       ]
      },
      {
       "k": "pill",
       "t": "Low stock",
       "dot": false,
       "cls": "bg-wns text-wnt"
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
     "al": "left",
     "parts": [
      {
       "k": "text",
       "lines": [
        {
         "t": "5 Sep 2025",
         "link": false,
         "cls": "text-tx2"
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
         "tip": "Edit",
         "d": "M17 3a2.8 2.8 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5z",
         "cls": "text-tx2"
        },
        {
         "tip": "Duplicate",
         "d": "M9 9h11v11H9zM5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1",
         "cls": "text-tx2"
        },
        {
         "tip": "Delete",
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
         "t": "Black · 1 variant",
         "link": false,
         "cls": "text-tx2 text-[12.5px]"
        }
       ]
      }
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
     "al": "left",
     "parts": [
      {
       "k": "text",
       "lines": [
        {
         "t": "Accessories",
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
         "t": "₹799",
         "link": false,
         "cls": "text-tx1 font-semibold"
        }
       ]
      }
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
         "cls": "text-tx1 font-medium"
        }
       ]
      },
      {
       "k": "pill",
       "t": "Out of stock",
       "dot": false,
       "cls": "bg-dgs text-dgt"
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
     "al": "left",
     "parts": [
      {
       "k": "text",
       "lines": [
        {
         "t": "5 Sep 2025",
         "link": false,
         "cls": "text-tx2"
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
         "tip": "Edit",
         "d": "M17 3a2.8 2.8 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5z",
         "cls": "text-tx2"
        },
        {
         "tip": "Duplicate",
         "d": "M9 9h11v11H9zM5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1",
         "cls": "text-tx2"
        },
        {
         "tip": "Delete",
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
         "t": "Natural · 1 variant",
         "link": false,
         "cls": "text-tx2 text-[12.5px]"
        }
       ]
      }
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
     "al": "left",
     "parts": [
      {
       "k": "text",
       "lines": [
        {
         "t": "Accessories",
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
         "t": "₹899",
         "link": false,
         "cls": "text-tx1 font-semibold"
        }
       ]
      }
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
       "k": "pill",
       "t": "Active",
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
         "t": "5 Sep 2025",
         "link": false,
         "cls": "text-tx2"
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
         "tip": "Edit",
         "d": "M17 3a2.8 2.8 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5z",
         "cls": "text-tx2"
        },
        {
         "tip": "Duplicate",
         "d": "M9 9h11v11H9zM5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1",
         "cls": "text-tx2"
        },
        {
         "tip": "Delete",
         "d": "M3 6h18M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6M10 11v6M14 11v6M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2",
         "cls": "text-dgt"
        }
       ]
      }
     ]
    }
   ]
  }
 ],
 "defaultTab": 0
};
