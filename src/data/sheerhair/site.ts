import { assetPath } from "@/lib/asset";
import type { CurrencyCode, SheerHeroSlide, SheerInstaPost, SheerLookbookItem, SheerNavItem } from "./types";

const RAW_SHEER_SITE = {
  brandName: "sheerhair",
  logoSrc: "/images/sheerhair/s.png",
  announcement: "SAME DAY DISPATCH AVAILABLE ON ORDERS PLACED BEFORE 3pm BST",
  currencies: [
    { code: "GBP" as CurrencyCode, symbol: "£", rateFromGbp: 1, flag: "/images/i-currency-3.png" },
    { code: "USD" as CurrencyCode, symbol: "$", rateFromGbp: 1.27, flag: "/images/i-currency-1.png" },
    { code: "EUR" as CurrencyCode, symbol: "€", rateFromGbp: 1.17, flag: "/images/i-currency-2.png" },
    { code: "CHF" as CurrencyCode, symbol: "CHF ", rateFromGbp: 1.12, flag: "/images/i-currency-4.png" },
  ],
  nav: [
  {
    "label": "RAW HAIR",
    "href": "/collections/raw-hair",
    "children": [
      {
        "label": "BUNDLES",
        "href": "/collections/raw-bundles"
      },
      {
        "label": "FRONTALS",
        "href": "/collections/raw-frontals"
      },
      {
        "label": "STRAIGHT WIGS",
        "href": "/collections/raw-straight-wigs"
      },
      {
        "label": "CURLY WIGS",
        "href": "/collections/raw-curly-wigs"
      }
    ]
  },
  {
    "label": "VIRGIN HAIR",
    "href": "/collections/virgin-hair",
    "children": [
      {
        "label": "BUNDLES",
        "href": "/collections/virgin-bundles"
      },
      {
        "label": "FRONTALS",
        "href": "/collections/virgin-frontals"
      },
      {
        "label": "STRAIGHT WIGS",
        "href": "/collections/virgin-straight-wigs"
      },
      {
        "label": "CURLY WIGS",
        "href": "/collections/virgin-curly-wigs"
      }
    ]
  },
  {
    "label": "GLUELESS WIGS",
    "href": "/collections/virgin-hair",
    "children": []
  },
  {
    "label": "HAIR CARE",
    "href": "/collections/hair-products",
    "children": []
  },
  {
    "label": "HAIR ACCESSORIES",
    "href": "/collections/hair-accessories",
    "children": []
  },
  {
    "label": "GIFT BOXES",
    "href": "/collections/valentines-gift-boxes",
    "children": []
  },
  {
    "label": "SALE",
    "href": "/collections/sale",
    "children": []
  }
] as SheerNavItem[],
  heroSlides: [
  {
    "id": "custom-wigs",
    "eyebrow": "CUSTOM READY TO WEAR WIGS",
    "title": "CUSTOM READY TO WEAR WIGS",
    "subtitle": "Pre-customised 5×5 & 13×6 HD Lace units crafted from Raw Vietnamese, Indonesian & Virgin bundles.",
    "ctaLabel": "SHOP NOW",
    "ctaHref": "/collections/virgin-hair",
    "pcImage": "/images/sheerhair/Copy_of_Copy_of_Untitled_Design_1880_x_720_px_-_2.png",
    "mobileImage": "/images/sheerhair/FAB_2.png",
    "hasEmbeddedText": true
  },
  {
    "id": "valentines-ready",
    "eyebrow": "RAW & VIRGIN COLLECTION",
    "title": "GET VALENTINES READY",
    "subtitle": "Raw & Virgin straight, body wave and deep wave curly units ready for same day dispatch before 3PM BST.",
    "ctaLabel": "Shop The Collection",
    "ctaHref": "/collections/virgin-straight-wigs",
    "pcImage": "/images/sheerhair/Copy_of_Copy_of_SALE_LIVE_NOW_2.png",
    "mobileImage": "/images/sheerhair/Copy_of_Copy_of_SALE_LIVE_NOW_450_x_300_px_2.png",
    "hasEmbeddedText": true
  },
  {
    "id": "klarna-bnpl",
    "eyebrow": "FLEXIBLE CHECKOUT",
    "title": "BUY NOW PAY LATER",
    "subtitle": "Available at checkout with Klarna across all raw hair bundles, HD frontals, and custom lace wigs.",
    "ctaLabel": "Browse All Units",
    "ctaHref": "/collections/all",
    "pcImage": "/images/sheerhair/BUY_NOW_1880_x_720_px_.zip_-_4.png",
    "mobileImage": "/images/sheerhair/BUY_NOW_1880_x_720_px_.zip_-_4.png",
    "hasEmbeddedText": true
  },
  {
    "id": "gift-boxes",
    "eyebrow": "SHEERHAIR SIGNATURE PACKAGING",
    "title": "SHEERHAIR GIFT BOXES",
    "subtitle": "Presented in our signature ribbon-tied Sheer Hair gift box — ideal for effortless gifting.",
    "ctaLabel": "SHOP NOW",
    "ctaHref": "/collections/valentines-gift-boxes",
    "pcImage": "/images/sheerhair/Untitled_1880_x_720_px.png",
    "mobileImage": "/images/sheerhair/OOKO.png",
    "hasEmbeddedText": false
  }
] as SheerHeroSlide[],
  careBannerProducts: [
  {
    "handle": "strong-hold-lace-glue",
    "image": "/images/sheerhair/3278EA6E-FA02-4552-A827-3025DCBA3608_1024x1024_crop_center.png",
    "href": "/products/strong-hold-lace-glue"
  },
  {
    "handle": "skin-protector",
    "image": "/images/sheerhair/2FF46C05-A9A5-4785-85BB-D071A468E9A9_1024x1024_crop_center.jpg",
    "href": "/products/skin-protector"
  },
  {
    "handle": "light-lace-tint-1",
    "image": "/images/sheerhair/D37F19F6-0ECD-4C60-97D4-D69205B44DB6_1024x1024_crop_center.jpg",
    "href": "/products/light-lace-tint-1"
  }
],
  lookbook: [
  {
    "id": "lookbook-1",
    "src": "/images/sheerhair/IMG_3276_600x_crop_center.jpg",
    "alt": "Sheer Hair editorial look 1",
    "collectionHref": "/collections/virgin-hair",
    "label": "Virgin Hair Units"
  },
  {
    "id": "lookbook-2",
    "src": "/images/sheerhair/IMG_3417_600x_crop_center.jpg",
    "alt": "Sheer Hair editorial look 2",
    "collectionHref": "/collections/virgin-hair",
    "label": "Virgin Hair Units"
  },
  {
    "id": "lookbook-3",
    "src": "/images/sheerhair/IMG_3284_600x_crop_center.jpg",
    "alt": "Sheer Hair editorial look 3",
    "collectionHref": "/collections/virgin-hair",
    "label": "Virgin Hair Units"
  },
  {
    "id": "lookbook-4",
    "src": "/images/sheerhair/IMG_3285_600x_crop_center.jpg",
    "alt": "Sheer Hair editorial look 4",
    "collectionHref": "/collections/raw-hair",
    "label": "Raw Hair Units"
  },
  {
    "id": "lookbook-5",
    "src": "/images/sheerhair/IMG_3377_2_600x_crop_center.jpg",
    "alt": "Sheer Hair editorial look 5",
    "collectionHref": "/collections/raw-hair",
    "label": "Raw Hair Units"
  }
] as SheerLookbookItem[],
  policiesBar: [
    {
      text: "No refund or exchange on all orders.",
      href: "/policies/refund-policy",
    },
    {
      text: "Free Shipping on all orders *",
      href: "/policies/shipping-policy",
    },
  ],
  instafeedTitle: "SHEER HAIR ON INSTAGRAM",
  instagramHandle: "@sheer.hairr",
  instagramUrl: "https://www.instagram.com/sheer.hairr/",
  instafeed: [
  {
    "id": "insta-1",
    "src": "/images/sheerhair/626297750_18278743603305185_6406889386297920343_n.jpg",
    "caption": "PRINCESS DIARIES 🎀\n\nTreat your queen this Valentine’s Day…… BOU...",
    "href": "https://www.instagram.com/sheer.hairr/",
    "isVideo": false
  },
  {
    "id": "insta-2",
    "src": "/images/sheerhair/631648077_18278496748305185_2586951867677790503_n.jpg",
    "caption": "This is for all the lover girls 🎀💕\n\nVALENTINES SALE LIVE ON OU...",
    "href": "https://www.instagram.com/sheer.hairr/",
    "isVideo": true
  },
  {
    "id": "insta-3",
    "src": "/images/sheerhair/630003801_18278025286305185_4023668196642831398_n.jpg",
    "caption": "ROSES ARE RED, VIOLETS ARE BLUE…..WILL YOU BE OUR VALENTINES!? …...",
    "href": "https://www.instagram.com/sheer.hairr/",
    "isVideo": false
  },
  {
    "id": "insta-4",
    "src": "/images/sheerhair/627473371_18277730317305185_3712283000777313485_n.jpg",
    "caption": "BUY NOW PAY LATER AVAILABLE AT CHECKOUT 🖤\n\nHot girls have great...",
    "href": "https://www.instagram.com/sheer.hairr/",
    "isVideo": false
  },
  {
    "id": "insta-5",
    "src": "/images/sheerhair/625050165_1611056406555147_6644956624780773947_n.jpg",
    "caption": "You know what they say about besties that SLAY TOGETHER 🤞🏾\n\nTr...",
    "href": "https://www.instagram.com/sheer.hairr/",
    "isVideo": true
  },
  {
    "id": "insta-6",
    "src": "/images/sheerhair/627677308_18277573669305185_4302018185134449188_n.jpg",
    "caption": "VALENTINES SALE 💌❤️‍🔥 up to 30% OFF \n\nShop today to receive in...",
    "href": "https://www.instagram.com/sheer.hairr/",
    "isVideo": false
  },
  {
    "id": "insta-7",
    "src": "/images/sheerhair/627460157_18277520203305185_1068867448913708868_n.jpg",
    "caption": "VALENTINES SALE 💌❤️‍🔥 up to 30% OFF \n\nBESTIE DUOS DO IT BEST...",
    "href": "https://www.instagram.com/sheer.hairr/",
    "isVideo": true
  },
  {
    "id": "insta-8",
    "src": "/images/sheerhair/624769366_18277404985305185_3041425805846444457_n.jpg",
    "caption": "🫦WARNING….DANGEROUSLY HOT!!!!\n\nSame day collection available On...",
    "href": "https://www.instagram.com/sheer.hairr/",
    "isVideo": true
  },
  {
    "id": "insta-9",
    "src": "/images/sheerhair/623449791_18277071727305185_189646414419170943_n.jpg",
    "caption": "📞🐆\n\n“TYRA” unit \n\nAll custom wigs are pre customised and style...",
    "href": "https://www.instagram.com/sheer.hairr/",
    "isVideo": false
  },
  {
    "id": "insta-10",
    "src": "/images/sheerhair/619846497_18275748349305185_3953265886911846215_n.jpg",
    "caption": "BUY NOW PAY LATER AVAILABLE AT CHECKOUT WITH KLARNA 🎀🎀\n\nLOOK G...",
    "href": "https://www.instagram.com/sheer.hairr/",
    "isVideo": false
  }
] as SheerInstaPost[],
  footer: {
    helpHeading: "LET US HELP YOU",
    helpLinks: [
  {
    "label": "CONTACT US",
    "href": "/policies/contact-information"
  },
  {
    "label": "WIG FITTINGS",
    "href": "/pages/fittings"
  },
  {
    "label": "WHOLESALE",
    "href": "/pages/wholesale"
  },
  {
    "label": "SIZE GUIDE",
    "href": "/pages/size-guide"
  },
  {
    "label": "DELIVERY",
    "href": "/policies/shipping-policy"
  },
  {
    "label": "RETURN POLICY",
    "href": "/policies/refund-policy"
  },
  {
    "label": "PRIVACY POLICY",
    "href": "/policies/privacy-policy"
  }
],
    newsletter: {
  "heading": "Be the first to find out about our new wigs!!",
  "placeholder": "enter your email address",
  "button": "Submit"
},
    copyright: "© SHEERHAIR LTD company number 15899037",
    contact: {
      tradeName: "SHEERHAIR LTD",
      phone: "07915778450",
      email: "Sheerglowltd@gmail.com",
      address: "SHEERGLOW , 209 old Kent road , london se1 5na, United Kingdom",
      companyNumber: "15899037",
      bookingUrl: "https://sheerglow.as.me/schedule.php",
    },
  },
  palette: {
    background: "#FFFFFF",
    surface: "#FAFAFA",
    surfaceMuted: "#F7F7F7",
    surfaceBorder: "#EBEBEB",
    stone: "#E1E1D7",
    ink: "#232323",
    inkStrong: "#000000",
    inkBody: "#3C3C3C",
    inkMuted: "#666666",
    sale: "#E95144",
  },
};

export const SHEER_SITE = {
  ...RAW_SHEER_SITE,
  logoSrc: assetPath(RAW_SHEER_SITE.logoSrc),
  currencies: RAW_SHEER_SITE.currencies.map((c) => ({
    ...c,
    flag: assetPath(c.flag),
  })),
  heroSlides: RAW_SHEER_SITE.heroSlides.map((s) => ({
    ...s,
    pcImage: assetPath(s.pcImage),
    mobileImage: assetPath(s.mobileImage),
  })),
  careBannerProducts: RAW_SHEER_SITE.careBannerProducts.map((b) => ({
    ...b,
    image: assetPath(b.image),
  })),
  lookbook: RAW_SHEER_SITE.lookbook.map((l) => ({
    ...l,
    src: assetPath(l.src),
  })),
  instafeed: RAW_SHEER_SITE.instafeed.map((p) => ({
    ...p,
    src: assetPath(p.src),
  })),
};
