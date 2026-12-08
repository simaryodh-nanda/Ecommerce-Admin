// Generated from the rendered design HTML. Re-run the extractor to refresh.
import type { ListSpec } from "@/components/list-page";

export const staffRoles: ListSpec = {
 "title": "Staff & roles",
 "sub": "Who can sign in and what each role can see or change. Use “Preview as role” in your profile menu to see the app through someone else’s eyes.",
 "acts": [
  {
   "t": "Invite staff",
   "pri": true,
   "d": "M12 5v14M5 12h14",
   "tip": "Invite staff"
  }
 ],
 "note": "",
 "stats": [],
 "ph": "Name or email",
 "filters": [
  {
   "lab": "Role",
   "opts": [
    "Any role",
    "Super Admin",
    "Store Admin",
    "Order Manager",
    "Product Manager",
    "Inventory Manager",
    "Finance Manager",
    "Support Staff"
   ]
  }
 ],
 "count": "members",
 "selectable": false,
 "head": [
  {
   "t": "MEMBER",
   "al": "left",
   "sort": true,
   "dir": ""
  },
  {
   "t": "ROLE",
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
   "t": "LAST ACTIVE",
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
       "t": "KF",
       "cls": "bg-prs text-prx"
      },
      {
       "k": "text",
       "lines": [
        {
         "t": "Kiara Fernandes (you)",
         "link": false,
         "cls": "text-tx1 font-medium"
        },
        {
         "t": "kiara@fallensaints.in",
         "link": false,
         "cls": "text-tx2 text-[12.5px]"
        }
       ]
      }
     ]
    },
    {
     "al": "left",
     "parts": [
      {
       "k": "text",
       "lines": [
        {
         "t": "Super Admin",
         "link": false,
         "cls": "text-tx1 font-medium"
        },
        {
         "t": "Everything, including staff, roles and store settings.",
         "link": false,
         "cls": "text-tx2 text-[12.5px]"
        }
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
         "t": "2m ago",
         "link": false,
         "cls": "text-tx2"
        }
       ]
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
       "k": "av",
       "t": "RM",
       "cls": "bg-prs text-prx"
      },
      {
       "k": "text",
       "lines": [
        {
         "t": "Raghav Menon",
         "link": false,
         "cls": "text-tx1 font-medium"
        },
        {
         "t": "raghav@fallensaints.in",
         "link": false,
         "cls": "text-tx2 text-[12.5px]"
        }
       ]
      }
     ]
    },
    {
     "al": "left",
     "parts": [
      {
       "k": "text",
       "lines": [
        {
         "t": "Store Admin",
         "link": false,
         "cls": "text-tx1 font-medium"
        },
        {
         "t": "Runs the store day to day. Can view staff but not change roles.",
         "link": false,
         "cls": "text-tx2 text-[12.5px]"
        }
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
         "t": "2h ago",
         "link": false,
         "cls": "text-tx2"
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
         "tip": "Change role",
         "d": "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z",
         "cls": "text-tx2"
        },
        {
         "tip": "Suspend access",
         "d": "M5 11h14a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2zM7 11V7a5 5 0 0 1 10 0v4",
         "cls": "text-tx2"
        },
        {
         "tip": "Remove",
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
       "k": "av",
       "t": "SQ",
       "cls": "bg-prs text-prx"
      },
      {
       "k": "text",
       "lines": [
        {
         "t": "Sana Qureshi",
         "link": false,
         "cls": "text-tx1 font-medium"
        },
        {
         "t": "sana@fallensaints.in",
         "link": false,
         "cls": "text-tx2 text-[12.5px]"
        }
       ]
      }
     ]
    },
    {
     "al": "left",
     "parts": [
      {
       "k": "text",
       "lines": [
        {
         "t": "Order Manager",
         "link": false,
         "cls": "text-tx1 font-medium"
        },
        {
         "t": "Orders, carts and shipping. No finance or settings.",
         "link": false,
         "cls": "text-tx2 text-[12.5px]"
        }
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
         "t": "39m ago",
         "link": false,
         "cls": "text-tx2"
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
         "tip": "Change role",
         "d": "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z",
         "cls": "text-tx2"
        },
        {
         "tip": "Suspend access",
         "d": "M5 11h14a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2zM7 11V7a5 5 0 0 1 10 0v4",
         "cls": "text-tx2"
        },
        {
         "tip": "Remove",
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
       "k": "av",
       "t": "DM",
       "cls": "bg-prs text-prx"
      },
      {
       "k": "text",
       "lines": [
        {
         "t": "Dev Malhotra",
         "link": false,
         "cls": "text-tx1 font-medium"
        },
        {
         "t": "dev@fallensaints.in",
         "link": false,
         "cls": "text-tx2 text-[12.5px]"
        }
       ]
      }
     ]
    },
    {
     "al": "left",
     "parts": [
      {
       "k": "text",
       "lines": [
        {
         "t": "Product Manager",
         "link": false,
         "cls": "text-tx1 font-medium"
        },
        {
         "t": "Catalogue and stock. No financial data.",
         "link": false,
         "cls": "text-tx2 text-[12.5px]"
        }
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
         "t": "17h ago",
         "link": false,
         "cls": "text-tx2"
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
         "tip": "Change role",
         "d": "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z",
         "cls": "text-tx2"
        },
        {
         "tip": "Suspend access",
         "d": "M5 11h14a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2zM7 11V7a5 5 0 0 1 10 0v4",
         "cls": "text-tx2"
        },
        {
         "tip": "Remove",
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
       "k": "av",
       "t": "PR",
       "cls": "bg-prs text-prx"
      },
      {
       "k": "text",
       "lines": [
        {
         "t": "Pooja Reddy",
         "link": false,
         "cls": "text-tx1 font-medium"
        },
        {
         "t": "pooja@fallensaints.in",
         "link": false,
         "cls": "text-tx2 text-[12.5px]"
        }
       ]
      }
     ]
    },
    {
     "al": "left",
     "parts": [
      {
       "k": "text",
       "lines": [
        {
         "t": "Inventory Manager",
         "link": false,
         "cls": "text-tx1 font-medium"
        },
        {
         "t": "Stock levels and adjustments. Read-only orders.",
         "link": false,
         "cls": "text-tx2 text-[12.5px]"
        }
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
         "t": "Yesterday",
         "link": false,
         "cls": "text-tx2"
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
         "tip": "Change role",
         "d": "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z",
         "cls": "text-tx2"
        },
        {
         "tip": "Suspend access",
         "d": "M5 11h14a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2zM7 11V7a5 5 0 0 1 10 0v4",
         "cls": "text-tx2"
        },
        {
         "tip": "Remove",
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
       "k": "av",
       "t": "IS",
       "cls": "bg-prs text-prx"
      },
      {
       "k": "text",
       "lines": [
        {
         "t": "Imran Sheikh",
         "link": false,
         "cls": "text-tx1 font-medium"
        },
        {
         "t": "imran@fallensaints.in",
         "link": false,
         "cls": "text-tx2 text-[12.5px]"
        }
       ]
      }
     ]
    },
    {
     "al": "left",
     "parts": [
      {
       "k": "text",
       "lines": [
        {
         "t": "Finance Manager",
         "link": false,
         "cls": "text-tx1 font-medium"
        },
        {
         "t": "Payments, invoices, refunds and reports.",
         "link": false,
         "cls": "text-tx2 text-[12.5px]"
        }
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
         "t": "18h ago",
         "link": false,
         "cls": "text-tx2"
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
         "tip": "Change role",
         "d": "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z",
         "cls": "text-tx2"
        },
        {
         "tip": "Suspend access",
         "d": "M5 11h14a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2zM7 11V7a5 5 0 0 1 10 0v4",
         "cls": "text-tx2"
        },
        {
         "tip": "Remove",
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
       "k": "av",
       "t": "NT",
       "cls": "bg-prs text-prx"
      },
      {
       "k": "text",
       "lines": [
        {
         "t": "Nisha Thomas",
         "link": false,
         "cls": "text-tx1 font-medium"
        },
        {
         "t": "nisha@fallensaints.in",
         "link": false,
         "cls": "text-tx2 text-[12.5px]"
        }
       ]
      }
     ]
    },
    {
     "al": "left",
     "parts": [
      {
       "k": "text",
       "lines": [
        {
         "t": "Support Staff",
         "link": false,
         "cls": "text-tx1 font-medium"
        },
        {
         "t": "Customer records and notes. Read-only orders.",
         "link": false,
         "cls": "text-tx2 text-[12.5px]"
        }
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
         "t": "3h ago",
         "link": false,
         "cls": "text-tx2"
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
         "tip": "Change role",
         "d": "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z",
         "cls": "text-tx2"
        },
        {
         "tip": "Suspend access",
         "d": "M5 11h14a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2zM7 11V7a5 5 0 0 1 10 0v4",
         "cls": "text-tx2"
        },
        {
         "tip": "Remove",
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
       "k": "av",
       "t": "AK",
       "cls": "bg-prs text-prx"
      },
      {
       "k": "text",
       "lines": [
        {
         "t": "Aditya Kulkarni",
         "link": false,
         "cls": "text-tx1 font-medium"
        },
        {
         "t": "aditya@fallensaints.in",
         "link": false,
         "cls": "text-tx2 text-[12.5px]"
        }
       ]
      }
     ]
    },
    {
     "al": "left",
     "parts": [
      {
       "k": "text",
       "lines": [
        {
         "t": "Support Staff",
         "link": false,
         "cls": "text-tx1 font-medium"
        },
        {
         "t": "Customer records and notes. Read-only orders.",
         "link": false,
         "cls": "text-tx2 text-[12.5px]"
        }
       ]
      }
     ]
    },
    {
     "al": "left",
     "parts": [
      {
       "k": "pill",
       "t": "Invited",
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
         "t": "Invite pending",
         "link": false,
         "cls": "text-tx2"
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
         "tip": "Change role",
         "d": "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z",
         "cls": "text-tx2"
        },
        {
         "tip": "Resend invite",
         "d": "M22 2L11 13M22 2l-7 20-4-9-9-4z",
         "cls": "text-tx2"
        },
        {
         "tip": "Remove",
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
