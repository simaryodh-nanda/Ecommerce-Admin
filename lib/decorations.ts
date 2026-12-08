// Store-type decoration artwork copied from the design source (static SVG).
export type DecoArt = { style: Record<string, string>; svg: string };

export const KIND_DECOS: Record<"apparel" | "footwear" | "beauty", DecoArt[]> = {
 "apparel": [
  {
   "style": {
    "left": "-40px",
    "bottom": "-50px",
    "width": "230px",
    "height": "250px",
    "transform": "rotate(-8deg)"
   },
   "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"100%\" height=\"100%\" preserveAspectRatio=\"xMidYMid meet\" aria-hidden=\"true\" viewBox=\"0 0 220 240\"><defs><pattern id=\"fx-pocket-tw\" width=\"6\" height=\"6\" patternUnits=\"userSpaceOnUse\" patternTransform=\"rotate(45)\"><rect width=\"6\" height=\"6\" fill=\"#3E5D8A\"></rect><rect width=\"2\" height=\"6\" fill=\"#4F72A3\"></rect></pattern><linearGradient id=\"fx-pocket-sh\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#fff\" stop-opacity=\".12\"></stop><stop offset=\"1\" stop-color=\"#000\" stop-opacity=\".25\"></stop></linearGradient></defs><rect width=\"220\" height=\"240\" rx=\"18\" fill=\"url(#fx-pocket-tw)\"></rect><rect width=\"220\" height=\"240\" rx=\"18\" fill=\"url(#fx-pocket-sh)\"></rect><path d=\"M40 50 L180 50 L176 170 L110 206 L44 170 Z\" fill=\"#45689A\" stroke=\"#2C4468\" stroke-width=\"2\"></path><path d=\"M48 58 L172 58 L168 164 L110 196 L52 164 Z\" fill=\"none\" stroke=\"#E09A3E\" stroke-width=\"2\" stroke-dasharray=\"5 3\"></path><path d=\"M54 64 L166 64 L162 160 L110 188 L58 160 Z\" fill=\"none\" stroke=\"#E09A3E\" stroke-width=\"2\" stroke-dasharray=\"5 3\"></path><path d=\"M70 110 Q110 92 150 110 M70 124 Q110 106 150 124\" fill=\"none\" stroke=\"#E09A3E\" stroke-width=\"2\" stroke-dasharray=\"4 3\"></path><circle cx=\"44\" cy=\"54\" r=\"6\" fill=\"#B87333\" stroke=\"#7A4A1F\" stroke-width=\"1.5\"></circle><circle cx=\"176\" cy=\"54\" r=\"6\" fill=\"#B87333\" stroke=\"#7A4A1F\" stroke-width=\"1.5\"></circle><rect x=\"140\" y=\"12\" width=\"64\" height=\"30\" rx=\"3\" fill=\"#8A5A34\"></rect><rect x=\"144\" y=\"16\" width=\"56\" height=\"22\" rx=\"2\" fill=\"none\" stroke=\"#D9B48A\" stroke-dasharray=\"3 2\"></rect><text x=\"172\" y=\"31\" text-anchor=\"middle\" font-family=\"Georgia\" font-size=\"10\" fill=\"#F0D9B8\">FS·01</text><path d=\"M0 30 L220 30\" stroke=\"#E09A3E\" stroke-width=\"2\" stroke-dasharray=\"5 3\"></path></svg>"
  },
  {
   "style": {
    "right": "-50px",
    "top": "100px",
    "width": "200px",
    "height": "150px",
    "transform": "rotate(9deg)"
   },
   "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"100%\" height=\"100%\" preserveAspectRatio=\"xMidYMid meet\" aria-hidden=\"true\" viewBox=\"0 0 200 150\"><defs><pattern id=\"fx-ging-p\" width=\"24\" height=\"24\" patternUnits=\"userSpaceOnUse\"><rect width=\"24\" height=\"24\" fill=\"#F4EADB\"></rect><rect width=\"12\" height=\"24\" fill=\"#B4532E\" fill-opacity=\".45\"></rect><rect width=\"24\" height=\"12\" fill=\"#B4532E\" fill-opacity=\".45\"></rect></pattern></defs><polygon points=\"0.0,0 10.0,6 20.0,0 30.0,6 40.0,0 50.0,6 60.0,0 70.0,6 80.0,0 90.0,6 100.0,0 110.0,6 120.0,0 130.0,6 140.0,0 150.0,6 160.0,0 170.0,6 180.0,0 190.0,6 200.0,0 194,10 200,20 194,30 200,40 194,50 200,60 194,70 200,80 194,90 200,100 194,110 200,120 194,130 200,140 200.0,150 190.0,144 180.0,150 170.0,144 160.0,150 150.0,144 140.0,150 130.0,144 120.0,150 110.0,144 100.0,150 90.0,144 80.0,150 70.0,144 60.0,150 50.0,144 40.0,150 30.0,144 20.0,150 10.0,144 0.0,150 0,140 6,130 0,120 6,110 0,100 6,90 0,80 6,70 0,60 6,50 0,40 6,30 0,20 6,10\" fill=\"url(#fx-ging-p)\"></polygon><rect x=\"14\" y=\"14\" width=\"172\" height=\"122\" rx=\"4\" fill=\"none\" stroke=\"#fff\" stroke-opacity=\".6\" stroke-width=\"2\" stroke-dasharray=\"5 3\"></rect></svg>"
  },
  {
   "style": {
    "right": "13%",
    "bottom": "-50px",
    "width": "210px",
    "height": "158px",
    "transform": "rotate(-5deg)"
   },
   "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"100%\" height=\"100%\" preserveAspectRatio=\"xMidYMid meet\" aria-hidden=\"true\" viewBox=\"0 0 200 150\"><defs><pattern id=\"fx-cord-p\" width=\"9\" height=\"9\" patternUnits=\"userSpaceOnUse\"><rect width=\"9\" height=\"9\" fill=\"#66773A\"></rect><rect width=\"4\" height=\"9\" fill=\"#7D8F4A\"></rect><rect x=\"4\" width=\"1\" height=\"9\" fill=\"#4F5D2B\"></rect></pattern></defs><polygon points=\"0.0,0 10.0,6 20.0,0 30.0,6 40.0,0 50.0,6 60.0,0 70.0,6 80.0,0 90.0,6 100.0,0 110.0,6 120.0,0 130.0,6 140.0,0 150.0,6 160.0,0 170.0,6 180.0,0 190.0,6 200.0,0 194,10 200,20 194,30 200,40 194,50 200,60 194,70 200,80 194,90 200,100 194,110 200,120 194,130 200,140 200.0,150 190.0,144 180.0,150 170.0,144 160.0,150 150.0,144 140.0,150 130.0,144 120.0,150 110.0,144 100.0,150 90.0,144 80.0,150 70.0,144 60.0,150 50.0,144 40.0,150 30.0,144 20.0,150 10.0,144 0.0,150 0,140 6,130 0,120 6,110 0,100 6,90 0,80 6,70 0,60 6,50 0,40 6,30 0,20 6,10\" fill=\"url(#fx-cord-p)\"></polygon><rect x=\"14\" y=\"14\" width=\"172\" height=\"122\" rx=\"4\" fill=\"none\" stroke=\"#fff\" stroke-opacity=\".6\" stroke-width=\"2\" stroke-dasharray=\"5 3\"></rect></svg>"
  },
  {
   "style": {
    "left": "33%",
    "top": "-24px",
    "width": "78px",
    "height": "78px",
    "transform": "rotate(8deg)"
   },
   "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"100%\" height=\"100%\" preserveAspectRatio=\"xMidYMid meet\" aria-hidden=\"true\" viewBox=\"0 0 100 100\"><defs><radialGradient id=\"fx-button-m\" cx=\".35\" cy=\".3\"><stop offset=\"0\" stop-color=\"#F2E2C4\"></stop><stop offset=\".6\" stop-color=\"#B8925A\"></stop><stop offset=\"1\" stop-color=\"#6E5228\"></stop></radialGradient></defs><circle cx=\"50\" cy=\"50\" r=\"44\" fill=\"url(#fx-button-m)\"></circle><circle cx=\"50\" cy=\"50\" r=\"34\" fill=\"none\" stroke=\"#6E5228\" stroke-width=\"2\"></circle><circle cx=\"50\" cy=\"50\" r=\"30\" fill=\"none\" stroke=\"#F2E2C4\" stroke-opacity=\".6\" stroke-width=\"1\" stroke-dasharray=\"2 3\"></circle><text x=\"50\" y=\"57\" text-anchor=\"middle\" font-family=\"Georgia\" font-weight=\"700\" font-size=\"18\" fill=\"#5A4220\">FS</text></svg>"
  }
 ],
 "footwear": [
  {
   "style": {
    "left": "-50px",
    "bottom": "-24px",
    "width": "320px",
    "height": "170px",
    "transform": "rotate(-6deg)"
   },
   "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"100%\" height=\"100%\" preserveAspectRatio=\"xMidYMid meet\" aria-hidden=\"true\" viewBox=\"0 0 300 160\"><path d=\"M14 112 Q10 128 24 132 L270 132 Q292 130 290 112 L288 104 L18 104 Z\" fill=\"#F3F0EA\" stroke=\"#C9C2B4\" stroke-width=\"2\"></path><path d=\"M18 118 L288 118\" stroke=\"#C9C2B4\" stroke-width=\"1.5\" stroke-dasharray=\"6 4\"></path><path d=\"M20 104 Q16 70 40 64 L96 52 Q120 30 150 26 L170 26 Q182 46 196 56 Q230 70 262 78 Q290 86 288 104 Z\" fill=\"#2F3D55\"></path><path d=\"M96 52 Q122 34 150 30 L168 30 Q178 48 192 58\" fill=\"none\" stroke=\"#F3F0EA\" stroke-width=\"2\" stroke-dasharray=\"4 3\"></path><path d=\"M40 98 Q110 60 200 92 Q240 104 286 100\" fill=\"none\" stroke=\"#B4532E\" stroke-width=\"10\" stroke-linecap=\"round\"></path><path d=\"M20 100 Q16 72 38 66\" fill=\"none\" stroke=\"#1F2A3D\" stroke-width=\"8\"></path><g fill=\"#C8CDD6\"><circle cx=\"128\" cy=\"44\" r=\"3\"></circle><circle cx=\"142\" cy=\"40\" r=\"3\"></circle><circle cx=\"150\" cy=\"52\" r=\"3\"></circle><circle cx=\"164\" cy=\"48\" r=\"3\"></circle><circle cx=\"170\" cy=\"62\" r=\"3\"></circle><circle cx=\"184\" cy=\"58\" r=\"3\"></circle></g><g stroke=\"#EDEAE2\" stroke-width=\"3\" stroke-linecap=\"round\"><path d=\"M128 44 L164 48\"></path><path d=\"M142 40 L150 52\"></path><path d=\"M150 52 L184 58\"></path><path d=\"M164 48 L170 62\"></path></g><path d=\"M170 26 Q190 8 210 24\" fill=\"none\" stroke=\"#EDEAE2\" stroke-width=\"3\" stroke-linecap=\"round\"></path><path d=\"M18 104 L288 104\" stroke=\"#000\" stroke-opacity=\".15\" stroke-width=\"2\"></path><rect x=\"24\" y=\"60\" width=\"18\" height=\"10\" rx=\"2\" fill=\"#B4532E\"></rect></svg>"
  },
  {
   "style": {
    "right": "-20px",
    "top": "70px",
    "width": "120px",
    "height": "280px",
    "transform": "rotate(18deg)"
   },
   "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"100%\" height=\"100%\" preserveAspectRatio=\"xMidYMid meet\" aria-hidden=\"true\" viewBox=\"0 0 120 280\"><defs><pattern id=\"fx-sole-tr\" width=\"14\" height=\"10\" patternUnits=\"userSpaceOnUse\"><path d=\"M0 5 L7 0 L14 5 L7 10 Z\" fill=\"#3A3A40\"></path></pattern></defs><path d=\"M60 6 C100 6 112 50 110 96 C108 130 96 150 96 178 C96 220 104 274 60 274 C18 274 24 220 24 178 C24 150 10 130 10 96 C8 50 20 6 60 6 Z\" fill=\"#55555C\"></path><path d=\"M60 16 C94 16 102 54 100 96 C98 128 86 150 86 178 C86 214 94 262 60 262 C28 262 34 214 34 178 C34 150 20 128 20 96 C18 54 26 16 60 16 Z\" fill=\"url(#fx-sole-tr)\"></path><path d=\"M30 140 L90 140\" stroke=\"#6E6E76\" stroke-width=\"6\"></path><circle cx=\"60\" cy=\"226\" r=\"18\" fill=\"none\" stroke=\"#6E6E76\" stroke-width=\"5\"></circle></svg>"
  },
  {
   "style": {
    "right": "12%",
    "bottom": "-40px",
    "width": "250px",
    "height": "145px",
    "transform": "rotate(-3deg)"
   },
   "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"100%\" height=\"100%\" preserveAspectRatio=\"xMidYMid meet\" aria-hidden=\"true\" viewBox=\"0 0 260 150\"><path d=\"M10 40 L250 40 L250 140 L10 140 Z\" fill=\"#C9A97A\"></path><path d=\"M4 20 L256 20 L256 46 L4 46 Z\" fill=\"#B4532E\"></path><path d=\"M4 46 L256 46\" stroke=\"#7E3820\" stroke-width=\"2\"></path><rect x=\"96\" y=\"70\" width=\"68\" height=\"40\" rx=\"3\" fill=\"#F3EBDD\"></rect><text x=\"130\" y=\"88\" text-anchor=\"middle\" font-family=\"Arial\" font-weight=\"700\" font-size=\"12\" fill=\"#3E2E18\">UK 9</text><text x=\"130\" y=\"102\" text-anchor=\"middle\" font-family=\"Arial\" font-size=\"8\" fill=\"#5A4426\">FS RUNNER</text><path d=\"M10 140 L250 140\" stroke=\"#000\" stroke-opacity=\".15\" stroke-width=\"3\"></path></svg>"
  }
 ],
 "beauty": [
  {
   "style": {
    "left": "-40px",
    "bottom": "-40px",
    "width": "230px",
    "height": "230px",
    "transform": "rotate(-8deg)"
   },
   "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"100%\" height=\"100%\" preserveAspectRatio=\"xMidYMid meet\" aria-hidden=\"true\" viewBox=\"0 0 220 220\"><defs><radialGradient id=\"fx-compact-pw\" cx=\".4\" cy=\".35\"><stop offset=\"0\" stop-color=\"#F8DAD3\"></stop><stop offset=\".7\" stop-color=\"#E3A79D\"></stop><stop offset=\"1\" stop-color=\"#C98579\"></stop></radialGradient><linearGradient id=\"fx-compact-mr\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#E9EEF5\"></stop><stop offset=\".5\" stop-color=\"#B9C3D1\"></stop><stop offset=\"1\" stop-color=\"#F4F6FA\"></stop></linearGradient></defs><circle cx=\"110\" cy=\"130\" r=\"86\" fill=\"#1E1E22\"></circle><circle cx=\"110\" cy=\"130\" r=\"80\" fill=\"none\" stroke=\"#C9A24E\" stroke-width=\"4\"></circle><circle cx=\"110\" cy=\"130\" r=\"64\" fill=\"url(#fx-compact-pw)\"></circle><path d=\"M80 110 Q110 96 140 116\" fill=\"none\" stroke=\"#fff\" stroke-opacity=\".35\" stroke-width=\"6\" stroke-linecap=\"round\"></path><ellipse cx=\"110\" cy=\"34\" rx=\"80\" ry=\"26\" fill=\"#1E1E22\"></ellipse><ellipse cx=\"110\" cy=\"34\" rx=\"66\" ry=\"18\" fill=\"url(#fx-compact-mr)\"></ellipse></svg>"
  },
  {
   "style": {
    "right": "10px",
    "top": "90px",
    "width": "70px",
    "height": "200px",
    "transform": "rotate(16deg)"
   },
   "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"100%\" height=\"100%\" preserveAspectRatio=\"xMidYMid meet\" aria-hidden=\"true\" viewBox=\"0 0 80 220\"><defs><linearGradient id=\"fx-lip-gd\" x1=\"0\" x2=\"1\"><stop offset=\"0\" stop-color=\"#8E6A2E\"></stop><stop offset=\".35\" stop-color=\"#F1D48C\"></stop><stop offset=\".6\" stop-color=\"#C9A24E\"></stop><stop offset=\"1\" stop-color=\"#6E5020\"></stop></linearGradient><linearGradient id=\"fx-lip-lp\" x1=\"0\" x2=\"1\"><stop offset=\"0\" stop-color=\"#7E1E34\"></stop><stop offset=\".4\" stop-color=\"#C2405C\"></stop><stop offset=\"1\" stop-color=\"#6A1628\"></stop></linearGradient></defs><path d=\"M24 20 L56 6 L56 78 L24 78 Z\" fill=\"url(#fx-lip-lp)\"></path><rect x=\"20\" y=\"76\" width=\"40\" height=\"34\" rx=\"3\" fill=\"url(#fx-lip-gd)\"></rect><rect x=\"16\" y=\"108\" width=\"48\" height=\"104\" rx=\"6\" fill=\"#1E1E22\"></rect><rect x=\"16\" y=\"108\" width=\"48\" height=\"14\" fill=\"url(#fx-lip-gd)\"></rect><rect x=\"24\" y=\"130\" width=\"6\" height=\"74\" rx=\"3\" fill=\"#fff\" fill-opacity=\".12\"></rect></svg>"
  },
  {
   "style": {
    "right": "14%",
    "bottom": "-30px",
    "width": "110px",
    "height": "190px",
    "transform": "rotate(-8deg)"
   },
   "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"100%\" height=\"100%\" preserveAspectRatio=\"xMidYMid meet\" aria-hidden=\"true\" viewBox=\"0 0 120 200\"><rect x=\"44\" y=\"6\" width=\"32\" height=\"74\" rx=\"6\" fill=\"#1E1E22\"></rect><rect x=\"50\" y=\"10\" width=\"6\" height=\"64\" rx=\"3\" fill=\"#fff\" fill-opacity=\".15\"></rect><path d=\"M38 80 L82 80 L96 110 L96 186 Q96 196 86 196 L34 196 Q24 196 24 186 L24 110 Z\" fill=\"#8E4B6B\"></path><path d=\"M38 80 L82 80 L96 110 L96 186 Q96 196 86 196 L34 196 Q24 196 24 186 L24 110 Z\" fill=\"none\" stroke=\"#fff\" stroke-opacity=\".35\" stroke-width=\"3\"></path><rect x=\"34\" y=\"118\" width=\"10\" height=\"64\" rx=\"5\" fill=\"#fff\" fill-opacity=\".25\"></rect></svg>"
  },
  {
   "style": {
    "left": "32%",
    "top": "-60px",
    "width": "130px",
    "height": "130px"
   },
   "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"100%\" height=\"100%\" preserveAspectRatio=\"xMidYMid meet\" aria-hidden=\"true\" viewBox=\"0 0 200 200\"><defs><radialGradient id=\"fx-pow2-p\" cx=\".4\" cy=\".35\"><stop offset=\"0\" stop-color=\"#F6E1C8\"></stop><stop offset=\".75\" stop-color=\"#D9B48C\"></stop><stop offset=\"1\" stop-color=\"#BB956B\"></stop></radialGradient></defs><circle cx=\"100\" cy=\"100\" r=\"92\" fill=\"#2A2A2F\"></circle><circle cx=\"100\" cy=\"100\" r=\"76\" fill=\"url(#fx-pow2-p)\"></circle><path d=\"M60 80 Q100 60 140 90\" fill=\"none\" stroke=\"#fff\" stroke-opacity=\".3\" stroke-width=\"7\" stroke-linecap=\"round\"></path></svg>"
  }
 ]
};
