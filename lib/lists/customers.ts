// Generated from the rendered design HTML. Re-run the extractor to refresh.
import type { ListSpec } from "@/components/list-page";

export const customers: ListSpec = {
 "title": "Customers",
 "sub": "13 customers · 3 VIP · 2 joined this month",
 "acts": [
  {
   "t": "Export CSV",
   "pri": false,
   "d": "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3",
   "tip": "Export CSV"
  },
  {
   "t": "Add customer",
   "pri": true,
   "d": "M12 5v14M5 12h14",
   "tip": "Add customer"
  }
 ],
 "note": "",
 "stats": [],
 "ph": "Name, email, phone or city",
 "filters": [
  {
   "lab": "Status",
   "opts": [
    "Any status",
    "Active",
    "Inactive",
    "Blocked"
   ]
  },
  {
   "lab": "Tag",
   "opts": [
    "Any tag",
    "VIP",
    "Wholesale",
    "New"
   ]
  },
  {
   "lab": "City",
   "opts": [
    "Any city",
    "Ahmedabad",
    "Bengaluru",
    "Chandigarh",
    "Chennai",
    "Hyderabad",
    "Jaipur",
    "Kochi",
    "Kolkata",
    "Mumbai",
    "New Delhi",
    "North Goa",
    "Pune"
   ]
  }
 ],
 "count": "customers",
 "selectable": true,
 "head": [
  {
   "t": "CUSTOMER",
   "al": "left",
   "sort": true,
   "dir": ""
  },
  {
   "t": "PHONE",
   "al": "left",
   "sort": false,
   "dir": ""
  },
  {
   "t": "ORDERS",
   "al": "right",
   "sort": true,
   "dir": ""
  },
  {
   "t": "TOTAL SPENT",
   "al": "right",
   "sort": true,
   "dir": "desc"
  },
  {
   "t": "LAST ORDER",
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
 "tabs": [],
 "rows": [
  {
   "cells": [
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
         "link": true,
         "cls": "text-prx font-semibold"
        },
        {
         "t": "orders@bombaycloset.in",
         "link": false,
         "cls": "text-tx2 text-[12.5px]"
        }
       ]
      }
     ]
    },
    {
     "al": "left",
     "parts": [
      {
       "k": "text",
       "lines": [
        {
         "t": "+91 22 4970 1188",
         "link": false,
         "cls": "text-tx2"
        }
       ]
      }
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
      }
     ]
    },
    {
     "al": "right",
     "parts": [
      {
       "k": "text",
       "lines": [
        {
         "t": "₹2,09,744",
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
       "t": "Active",
       "dot": true,
       "cls": "bg-oks text-okt"
      },
      {
       "k": "pill",
       "t": "Wholesale",
       "dot": false,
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
         "tip": "View customer",
         "d": "M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
         "cls": "text-tx2"
        },
        {
         "tip": "Edit customer",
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
       "k": "av",
       "t": "DS",
       "cls": "bg-prs text-prx"
      },
      {
       "k": "text",
       "lines": [
        {
         "t": "Diya Sharma",
         "link": true,
         "cls": "text-prx font-semibold"
        },
        {
         "t": "diya.sharma@outlook.com",
         "link": false,
         "cls": "text-tx2 text-[12.5px]"
        }
       ]
      }
     ]
    },
    {
     "al": "left",
     "parts": [
      {
       "k": "text",
       "lines": [
        {
         "t": "+91 98110 27654",
         "link": false,
         "cls": "text-tx2"
        }
       ]
      }
     ]
    },
    {
     "al": "right",
     "parts": [
      {
       "k": "text",
       "lines": [
        {
         "t": "13",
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
         "t": "₹32,915",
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
       "t": "Active",
       "dot": true,
       "cls": "bg-oks text-okt"
      },
      {
       "k": "pill",
       "t": "VIP",
       "dot": false,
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
         "tip": "View customer",
         "d": "M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
         "cls": "text-tx2"
        },
        {
         "tip": "Edit customer",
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
       "k": "av",
       "t": "MI",
       "cls": "bg-prs text-prx"
      },
      {
       "k": "text",
       "lines": [
        {
         "t": "Meera Iyer",
         "link": true,
         "cls": "text-prx font-semibold"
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
     "al": "left",
     "parts": [
      {
       "k": "text",
       "lines": [
        {
         "t": "+91 98400 73291",
         "link": false,
         "cls": "text-tx2"
        }
       ]
      }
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
         "t": "₹25,227",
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
       "k": "pill",
       "t": "Active",
       "dot": true,
       "cls": "bg-oks text-okt"
      },
      {
       "k": "pill",
       "t": "VIP",
       "dot": false,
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
         "tip": "View customer",
         "d": "M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
         "cls": "text-tx2"
        },
        {
         "tip": "Edit customer",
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
       "k": "av",
       "t": "AM",
       "cls": "bg-prs text-prx"
      },
      {
       "k": "text",
       "lines": [
        {
         "t": "Aarav Mehta",
         "link": true,
         "cls": "text-prx font-semibold"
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
     "al": "left",
     "parts": [
      {
       "k": "text",
       "lines": [
        {
         "t": "+91 98201 44312",
         "link": false,
         "cls": "text-tx2"
        }
       ]
      }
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
         "t": "₹20,475",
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
       "t": "Active",
       "dot": true,
       "cls": "bg-oks text-okt"
      },
      {
       "k": "pill",
       "t": "VIP",
       "dot": false,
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
         "tip": "View customer",
         "d": "M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
         "cls": "text-tx2"
        },
        {
         "tip": "Edit customer",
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
       "k": "av",
       "t": "RK",
       "cls": "bg-prs text-prx"
      },
      {
       "k": "text",
       "lines": [
        {
         "t": "Rohan Kapoor",
         "link": true,
         "cls": "text-prx font-semibold"
        },
        {
         "t": "rohan.k@gmail.com",
         "link": false,
         "cls": "text-tx2 text-[12.5px]"
        }
       ]
      }
     ]
    },
    {
     "al": "left",
     "parts": [
      {
       "k": "text",
       "lines": [
        {
         "t": "+91 98220 18345",
         "link": false,
         "cls": "text-tx2"
        }
       ]
      }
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
         "t": "₹13,756",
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
         "tip": "View customer",
         "d": "M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
         "cls": "text-tx2"
        },
        {
         "tip": "Edit customer",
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
       "k": "av",
       "t": "TM",
       "cls": "bg-prs text-prx"
      },
      {
       "k": "text",
       "lines": [
        {
         "t": "Tara Menon",
         "link": true,
         "cls": "text-prx font-semibold"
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
     "al": "left",
     "parts": [
      {
       "k": "text",
       "lines": [
        {
         "t": "+91 98230 90215",
         "link": false,
         "cls": "text-tx2"
        }
       ]
      }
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
         "t": "₹9,895",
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
         "tip": "View customer",
         "d": "M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
         "cls": "text-tx2"
        },
        {
         "tip": "Edit customer",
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
       "k": "av",
       "t": "KR",
       "cls": "bg-prs text-prx"
      },
      {
       "k": "text",
       "lines": [
        {
         "t": "Kabir Rao",
         "link": true,
         "cls": "text-prx font-semibold"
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
     "al": "left",
     "parts": [
      {
       "k": "text",
       "lines": [
        {
         "t": "+91 99000 51873",
         "link": false,
         "cls": "text-tx2"
        }
       ]
      }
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
         "t": "₹8,108",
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
         "tip": "View customer",
         "d": "M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
         "cls": "text-tx2"
        },
        {
         "tip": "Edit customer",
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
       "k": "av",
       "t": "NB",
       "cls": "bg-prs text-prx"
      },
      {
       "k": "text",
       "lines": [
        {
         "t": "Neel Bhatt",
         "link": true,
         "cls": "text-prx font-semibold"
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
     "al": "left",
     "parts": [
      {
       "k": "text",
       "lines": [
        {
         "t": "+91 98290 17733",
         "link": false,
         "cls": "text-tx2"
        }
       ]
      }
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
         "t": "₹6,397",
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
         "tip": "View customer",
         "d": "M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
         "cls": "text-tx2"
        },
        {
         "tip": "Edit customer",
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
       "k": "av",
       "t": "AS",
       "cls": "bg-prs text-prx"
      },
      {
       "k": "text",
       "lines": [
        {
         "t": "Arjun Singh",
         "link": true,
         "cls": "text-prx font-semibold"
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
     "al": "left",
     "parts": [
      {
       "k": "text",
       "lines": [
        {
         "t": "+91 98140 22917",
         "link": false,
         "cls": "text-tx2"
        }
       ]
      }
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
         "t": "₹5,996",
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
         "tip": "View customer",
         "d": "M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
         "cls": "text-tx2"
        },
        {
         "tip": "Edit customer",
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
       "k": "av",
       "t": "VJ",
       "cls": "bg-prs text-prx"
      },
      {
       "k": "text",
       "lines": [
        {
         "t": "Vikram Joshi",
         "link": true,
         "cls": "text-prx font-semibold"
        },
        {
         "t": "vikram.joshi@gmail.com",
         "link": false,
         "cls": "text-tx2 text-[12.5px]"
        }
       ]
      }
     ]
    },
    {
     "al": "left",
     "parts": [
      {
       "k": "text",
       "lines": [
        {
         "t": "+91 98250 61408",
         "link": false,
         "cls": "text-tx2"
        }
       ]
      }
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
         "t": "₹4,997",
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
         "tip": "View customer",
         "d": "M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
         "cls": "text-tx2"
        },
        {
         "tip": "Edit customer",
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
       "k": "av",
       "t": "ZK",
       "cls": "bg-prs text-prx"
      },
      {
       "k": "text",
       "lines": [
        {
         "t": "Zara Khan",
         "link": true,
         "cls": "text-prx font-semibold"
        },
        {
         "t": "zara.khan@gmail.com",
         "link": false,
         "cls": "text-tx2 text-[12.5px]"
        }
       ]
      }
     ]
    },
    {
     "al": "left",
     "parts": [
      {
       "k": "text",
       "lines": [
        {
         "t": "+91 98490 35562",
         "link": false,
         "cls": "text-tx2"
        }
       ]
      }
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
         "t": "₹4,245",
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
         "tip": "View customer",
         "d": "M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
         "cls": "text-tx2"
        },
        {
         "tip": "Edit customer",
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
       "k": "av",
       "t": "IN",
       "cls": "bg-prs text-prx"
      },
      {
       "k": "text",
       "lines": [
        {
         "t": "Ishita Nair",
         "link": true,
         "cls": "text-prx font-semibold"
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
     "al": "left",
     "parts": [
      {
       "k": "text",
       "lines": [
        {
         "t": "+91 94470 66120",
         "link": false,
         "cls": "text-tx2"
        }
       ]
      }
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
         "t": "₹3,796",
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
       "t": "Active",
       "dot": true,
       "cls": "bg-oks text-okt"
      },
      {
       "k": "pill",
       "t": "New",
       "dot": false,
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
         "tip": "View customer",
         "d": "M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
         "cls": "text-tx2"
        },
        {
         "tip": "Edit customer",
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
       "k": "av",
       "t": "AD",
       "cls": "bg-prs text-prx"
      },
      {
       "k": "text",
       "lines": [
        {
         "t": "Ananya Das",
         "link": true,
         "cls": "text-prx font-semibold"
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
     "al": "left",
     "parts": [
      {
       "k": "text",
       "lines": [
        {
         "t": "+91 98300 44781",
         "link": false,
         "cls": "text-tx2"
        }
       ]
      }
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
        }
       ]
      }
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
       "t": "Active",
       "dot": true,
       "cls": "bg-oks text-okt"
      },
      {
       "k": "pill",
       "t": "New",
       "dot": false,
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
         "tip": "View customer",
         "d": "M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
         "cls": "text-tx2"
        },
        {
         "tip": "Edit customer",
         "d": "M17 3a2.8 2.8 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5z",
         "cls": "text-tx2"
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
