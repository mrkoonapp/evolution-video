window.NUMBERS={
  "_meta": {
    "generated": "2026-12-03",
    "rules": "Approximate on-screen numbers: 2 significant figures, prefixed with ~ or +. Egypt 2024 sales/CO2/tons/companies = half of Egypt 2025 (user rule). Saudi figure is all-years total. Buyers/sellers 'registered' are per-year totals from the admin KPI dashboard year filter. Currencies are never converted.",
    "assumptions": {
      "co2_per_car_per_year_t": 4.6,
      "co2_note": "US EPA typical passenger vehicle ~4.6 t CO2/yr; 'cars off the road' = CO2 tonnes / 4.6",
      "auctions_done_definition": "ended + sold (admin dashboard definition); taken from the Auctions table, which is exact, rather than pixel-reading the bar chart",
      "products_note": "Products per year read from the Products KPIs bar chart (Egypt pink + Saudi green); exact values are not shown, so 'exact' is null"
    },
    "sources": {
      "kpi-2024.png": "admin dashboard, year filter 2024",
      "kpi-2025.jpg": "admin dashboard, year filter 2025",
      "kpi-2026.png": "admin dashboard, year filter 2026 (to 2026-12-03)",
      "sales-egypt-2025.png": "admin 'النقلات' (transfers) page, Egypt 2025",
      "sales-egypt-2026.png": "admin 'النقلات' page, Egypt 2026",
      "sales-saudi-all-years.png": "admin 'النقلات' page, Saudi, all years",
      "git": "git log/tag over mrkoon-backend, mrkoon-admin, mrkoon-frontend, mrkoon-app, mrkoon-portal (+ first-commit dates of 2026 service repos)",
      "linkedin": "company LinkedIn post, SELECT exhibition Dammam (Eng. Mohamed Shalaby)"
    }
  },
  "years": {
    "2024": {
      "theme": "Launch and validate",
      "buyers_registered": {
        "exact": 3437,
        "approx": 3400,
        "label": "~3.4K buyers",
        "source": "kpi-2024.png Buyers > Registered"
      },
      "buyers_new_active": {
        "exact": 992,
        "approx": 990,
        "label": "~990 active buyers",
        "source": "kpi-2024.png Buyers > New Registered and active"
      },
      "sellers_registered": {
        "exact": 847,
        "approx": 850,
        "label": "~850 sellers",
        "source": "kpi-2024.png Sellers > Registered"
      },
      "sellers_new_active": {
        "exact": 94,
        "approx": 94,
        "label": "~94 active sellers",
        "source": "kpi-2024.png Sellers > New Registered and active"
      },
      "products_listed": {
        "exact": null,
        "approx": 450,
        "label": "~450 products",
        "source": "kpi-2024.png bar chart (Egypt only)"
      },
      "products_egypt": {
        "exact": null,
        "approx": 450,
        "label": "~450",
        "source": "kpi-2024.png bar chart"
      },
      "products_saudi": {
        "exact": 0,
        "approx": 0,
        "label": "0",
        "source": "kpi-2024.png bar chart (no green bar)"
      },
      "auctions_done": {
        "exact": 242,
        "approx": 240,
        "label": "~240 auctions run",
        "source": "kpi-2024.png Auctions table: Ended 242 + Sold 0"
      },
      "auctions_total": {
        "exact": 257,
        "approx": 260,
        "label": "~260 auctions",
        "source": "kpi-2024.png Auctions > Total"
      },
      "auctions_sold": {
        "exact": 0,
        "approx": 0,
        "label": "0",
        "source": "kpi-2024.png Auctions > Sold (pre-sale phase) — DO NOT SHOW"
      },
      "pay_requests": {
        "exact": 2628,
        "approx": 2600,
        "label": "~2.6K pay requests",
        "source": "kpi-2024.png Pay Requests"
      },
      "made_transactions_buyers": {
        "exact": 0,
        "approx": 0,
        "label": "0",
        "source": "kpi-2024.png — DO NOT SHOW"
      },
      "made_transactions_sellers": {
        "exact": 0,
        "approx": 0,
        "label": "0",
        "source": "kpi-2024.png — DO NOT SHOW"
      },
      "sales_egypt_egp": {
        "exact": 63090000,
        "approx": 63000000,
        "label": "~63M EGP",
        "source": "half of Egypt 2025 (user rule)"
      },
      "co2_egypt_t": {
        "exact": 4740.31,
        "approx": 4700,
        "label": "~4.7K t CO2 saved",
        "source": "half of Egypt 2025 (user rule)"
      },
      "co2_cars_equiv": {
        "exact": 1030.5,
        "approx": 1000,
        "label": "≈ 1,000 cars off the road for a year",
        "source": "co2_egypt_t / 4.6"
      },
      "tons_egypt": {
        "exact": 7068.59,
        "approx": 7100,
        "label": "~7.1K tons",
        "source": "half of Egypt 2025 (user rule)"
      },
      "companies_egypt": {
        "exact": 7.5,
        "approx": 8,
        "label": "~8 companies",
        "source": "half of Egypt 2025 (user rule)"
      },
      "top_categories": {
        "exact": null,
        "approx": null,
        "label": null,
        "source": "kpi-2024.png: 'No data' — DO NOT SHOW"
      }
    },
    "2025": {
      "theme": "Evolve the system: auctions and buyers",
      "buyers_registered": {
        "exact": 2057,
        "approx": 2100,
        "label": "~2.1K buyers",
        "source": "kpi-2025.jpg Buyers > Registered"
      },
      "buyers_new_active": {
        "exact": 464,
        "approx": 460,
        "label": "~460 active buyers",
        "source": "kpi-2025.jpg Buyers > New Registered and active"
      },
      "sellers_registered": {
        "exact": 374,
        "approx": 370,
        "label": "~370 sellers",
        "source": "kpi-2025.jpg Sellers > Registered"
      },
      "sellers_new_active": {
        "exact": 60,
        "approx": 60,
        "label": "~60 active sellers",
        "source": "kpi-2025.jpg Sellers > New Registered and active"
      },
      "products_listed": {
        "exact": null,
        "approx": 350,
        "label": "~350 products",
        "source": "kpi-2025.jpg bar chart (Egypt ~340 + Saudi sliver)"
      },
      "products_egypt": {
        "exact": null,
        "approx": 340,
        "label": "~340",
        "source": "kpi-2025.jpg bar chart"
      },
      "products_saudi": {
        "exact": null,
        "approx": 5,
        "label": "first Saudi listings",
        "source": "kpi-2025.jpg bar chart (tiny green sliver)"
      },
      "auctions_done": {
        "exact": 358,
        "approx": 360,
        "label": "~360 auctions run",
        "source": "kpi-2025.jpg Auctions table: Ended 200 + Sold 158"
      },
      "auctions_total": {
        "exact": 400,
        "approx": 400,
        "label": "~400 auctions",
        "source": "kpi-2025.jpg Auctions > Total"
      },
      "auctions_sold": {
        "exact": 158,
        "approx": 160,
        "label": "~160 auctions sold",
        "source": "kpi-2025.jpg Auctions > Sold"
      },
      "auction_success_rate": {
        "exact": 0.441,
        "approx": 0.44,
        "label": "~44% sold",
        "source": "158 / 358"
      },
      "pay_requests": {
        "exact": 2362,
        "approx": 2400,
        "label": "~2.4K pay requests",
        "source": "kpi-2025.jpg Pay Requests"
      },
      "made_transactions_buyers": {
        "exact": 19,
        "approx": 19,
        "label": "19",
        "source": "kpi-2025.jpg — small, avoid"
      },
      "made_transactions_sellers": {
        "exact": 16,
        "approx": 16,
        "label": "16",
        "source": "kpi-2025.jpg — small, avoid"
      },
      "sales_egypt_egp": {
        "exact": 126180000,
        "approx": 130000000,
        "label": "+126M EGP",
        "source": "sales-egypt-2025.png إجمالي السعر 126.18 مليون جنيه"
      },
      "co2_egypt_t": {
        "exact": 9480.62,
        "approx": 9500,
        "label": "~9.5K t CO2 saved",
        "source": "sales-egypt-2025.png إجمالي انبعاثات ثاني أكسيد الكربون"
      },
      "co2_cars_equiv": {
        "exact": 2061.0,
        "approx": 2100,
        "label": "≈ 2,100 cars off the road for a year",
        "source": "co2_egypt_t / 4.6"
      },
      "tons_egypt": {
        "exact": 14137.17,
        "approx": 14000,
        "label": "~14K tons",
        "source": "sales-egypt-2025.png إجمالي الكمية"
      },
      "companies_egypt": {
        "exact": 15,
        "approx": 15,
        "label": "15 companies",
        "source": "sales-egypt-2025.png عدد الشركات"
      },
      "top_categories": {
        "exact": {
          "cartoon": 93046566.4,
          "metal": 16328280,
          "plastic": 9899392
        },
        "approx": {
          "cartoon": 93000000,
          "metal": 16000000,
          "plastic": 9900000
        },
        "label": "Cartoon ~93M · Metal ~16M · Plastic ~9.9M EGP",
        "source": "kpi-2025.jpg Top 3 Categories"
      }
    },
    "2026": {
      "theme": "Everything in the app; sellers and their portal",
      "buyers_registered": {
        "exact": 3778,
        "approx": 3800,
        "label": "~3.8K buyers",
        "source": "kpi-2026.png Buyers > Registered"
      },
      "buyers_new_active": {
        "exact": 640,
        "approx": 640,
        "label": "~640 active buyers",
        "source": "kpi-2026.png Buyers > New Registered and active"
      },
      "sellers_registered": {
        "exact": 858,
        "approx": 860,
        "label": "~860 sellers",
        "source": "kpi-2026.png Sellers > Registered"
      },
      "sellers_new_active": {
        "exact": 166,
        "approx": 170,
        "label": "~170 active sellers",
        "source": "kpi-2026.png Sellers > New Registered and active"
      },
      "products_listed": {
        "exact": null,
        "approx": 700,
        "label": "~700 products",
        "source": "kpi-2026.png bar chart: Egypt ~580 + Saudi ~120"
      },
      "products_egypt": {
        "exact": null,
        "approx": 580,
        "label": "~580 Egypt",
        "source": "kpi-2026.png bar chart (pink, reads 570–600)"
      },
      "products_saudi": {
        "exact": null,
        "approx": 120,
        "label": "~120 Saudi",
        "source": "kpi-2026.png bar chart (green, reads 110–130)"
      },
      "auctions_done": {
        "exact": 219,
        "approx": 220,
        "label": "~220 auctions run",
        "source": "kpi-2026.png Auctions table: Ended 86 + Sold 133"
      },
      "auctions_total": {
        "exact": 471,
        "approx": 470,
        "label": "~470 auctions",
        "source": "kpi-2026.png Auctions > Total (incl. 162 new/waiting activation, 77 in inspection)"
      },
      "auctions_sold": {
        "exact": 133,
        "approx": 130,
        "label": "~130 auctions sold",
        "source": "kpi-2026.png Auctions > Sold"
      },
      "auctions_in_inspection": {
        "exact": 77,
        "approx": 77,
        "label": "77 in inspection",
        "source": "kpi-2026.png Auctions > Inspection"
      },
      "auction_success_rate": {
        "exact": 0.607,
        "approx": 0.61,
        "label": "~61% sold",
        "source": "133 / 219"
      },
      "pay_requests": {
        "exact": 3718,
        "approx": 3700,
        "label": "~3.7K pay requests",
        "source": "kpi-2026.png Pay Requests"
      },
      "made_transactions_buyers": {
        "exact": 74,
        "approx": 74,
        "label": "74",
        "source": "kpi-2026.png — small, avoid"
      },
      "made_transactions_sellers": {
        "exact": 38,
        "approx": 38,
        "label": "38",
        "source": "kpi-2026.png — small, avoid"
      },
      "sales_egypt_egp": {
        "exact": 154500000,
        "approx": 150000000,
        "label": "+154M EGP",
        "source": "sales-egypt-2026.png إجمالي السعر 154.5 مليون جنيه"
      },
      "co2_egypt_t": {
        "exact": 9196.59,
        "approx": 9200,
        "label": "~9.2K t CO2 saved",
        "source": "sales-egypt-2026.png"
      },
      "co2_cars_equiv": {
        "exact": 1999.3,
        "approx": 2000,
        "label": "≈ 2,000 cars off the road for a year",
        "source": "co2_egypt_t / 4.6"
      },
      "tons_egypt": {
        "exact": 19818.26,
        "approx": 20000,
        "label": "~20K tons",
        "source": "sales-egypt-2026.png إجمالي الكمية"
      },
      "companies_egypt": {
        "exact": 35,
        "approx": 35,
        "label": "35 companies",
        "source": "sales-egypt-2026.png عدد الشركات"
      },
      "top_categories": {
        "exact": {
          "cartoon": 59843835.14,
          "metal": 59164376.6,
          "wood": 14040845.33
        },
        "approx": {
          "cartoon": 60000000,
          "metal": 59000000,
          "wood": 14000000
        },
        "label": "Cartoon ~60M · Metal ~59M · Wood ~14M EGP",
        "source": "kpi-2026.png Top 3 Categories"
      }
    },
    "2027": {
      "ambition": true,
      "theme": "From auction system to a fully digitized scrap-management ERP",
      "note": "Targets are deliberately vague multiples, not figures (user request). Base = 2026.",
      "sellers_multiple": {
        "exact": null,
        "approx": 3,
        "label": "3x sellers",
        "source": "ambition; base 2026 sellers ~860"
      },
      "buyers_multiple": {
        "exact": null,
        "approx": 2,
        "label": "2x buyers",
        "source": "ambition; base 2026 buyers ~3.8K"
      },
      "trade_value_multiple": {
        "exact": null,
        "approx": 2,
        "label": "2x tons recycled (no money on screen — rev4)",
        "source": "ambition; base 2026 +154M EGP"
      },
      "tons_multiple": {
        "exact": null,
        "approx": 2,
        "label": "2x tons recycled",
        "source": "ambition; base 2026 ~20K t"
      },
      "digitized_scrap_flow": {
        "exact": null,
        "approx": 1.0,
        "label": "100% of the scrap flow digitized",
        "source": "ambition statement: one button starts it, the system finishes every step"
      },
      "positioning": {
        "exact": null,
        "approx": null,
        "label": "Not just an online auction — a full scrap-management ERP for every seller and buyer",
        "source": "BRIEF.md story"
      }
    }
  },
  "cumulative": {
    "period": "2024–2026 (2026 to date, 3 Dec)",
    "buyers_registered": {
      "exact": 9272,
      "approx": 9300,
      "label": "+9.3K buyers",
      "source": "3437 + 2057 + 3778"
    },
    "sellers_registered": {
      "exact": 2079,
      "approx": 2100,
      "label": "+2.1K sellers",
      "source": "847 + 374 + 858"
    },
    "buyers_total_active": {
      "exact": 2100,
      "approx": 2100,
      "label": "~2.1K active buyers",
      "source": "kpi 'Total Active' (same across year filters)"
    },
    "sellers_total_active": {
      "exact": 321,
      "approx": 320,
      "label": "~320 active sellers",
      "source": "kpi 'Total Active' (same across year filters)"
    },
    "products_listed": {
      "exact": null,
      "approx": 1500,
      "label": "+1.5K products listed",
      "source": "450 + 350 + 700 (chart reads)"
    },
    "auctions_done": {
      "exact": 819,
      "approx": 820,
      "label": "+800 auctions run",
      "source": "242 + 358 + 219"
    },
    "auctions_total": {
      "exact": 1128,
      "approx": 1100,
      "label": "+1.1K auctions created",
      "source": "257 + 400 + 471"
    },
    "auctions_sold": {
      "exact": 291,
      "approx": 290,
      "label": "~290 auctions sold",
      "source": "0 + 158 + 133"
    },
    "pay_requests": {
      "exact": 8708,
      "approx": 8700,
      "label": "+8.7K pay requests",
      "source": "2628 + 2362 + 3718"
    },
    "trade_value": {
      "egypt_egp": {
        "exact": 343770000,
        "approx": 340000000,
        "label": "+340M EGP",
        "source": "63.09M (2024, half rule) + 126.18M + 154.5M"
      },
      "saudi_sar": {
        "exact": 2180000,
        "approx": 2200000,
        "label": "+2.2M SAR",
        "source": "sales-saudi-all-years.png إجمالي السعر 2.18 مليون ريال"
      },
      "label": "+340M EGP in Egypt · +2.2M SAR in Saudi",
      "source": "two currencies shown separately, never converted"
    },
    "tons": {
      "egypt": {
        "exact": 41024.02,
        "approx": 41000,
        "label": "~41K tons",
        "source": "7068.59 + 14137.17 + 19818.26"
      },
      "saudi": {
        "exact": 2479.7,
        "approx": 2500,
        "label": "~2.5K tons",
        "source": "sales-saudi-all-years.png إجمالي الكمية"
      },
      "total": {
        "exact": 43503.72,
        "approx": 44000,
        "label": "+43K tons of scrap moved",
        "source": "Egypt + Saudi"
      }
    },
    "co2": {
      "egypt_t": {
        "exact": 23417.52,
        "approx": 23000,
        "label": "~23K t CO2",
        "source": "4740.31 + 9480.62 + 9196.59"
      },
      "saudi_t": {
        "exact": 2080.77,
        "approx": 2100,
        "label": "~2.1K t CO2",
        "source": "sales-saudi-all-years.png"
      },
      "total_t": {
        "exact": 25498.29,
        "approx": 25000,
        "label": "+25K t CO2 saved",
        "source": "Egypt + Saudi"
      },
      "cars_equiv": {
        "exact": 5543.1,
        "approx": 5500,
        "label": "≈ 5,500 cars off the road for a year",
        "source": "25498 / 4.6 t per car"
      }
    },
    "companies": {
      "egypt_2026": {
        "exact": 35,
        "approx": 35,
        "label": "35 selling companies (Egypt, 2026)",
        "source": "sales-egypt-2026.png"
      },
      "saudi": {
        "exact": 3,
        "approx": 3,
        "label": "3 companies (Saudi)",
        "source": "sales-saudi-all-years.png"
      }
    },
    "saudi_all_years": {
      "sales_sar": {
        "exact": 2180000,
        "approx": 2200000,
        "label": "+2.2M SAR",
        "source": "sales-saudi-all-years.png"
      },
      "co2_t": {
        "exact": 2080.77,
        "approx": 2100,
        "label": "~2.1K t CO2",
        "source": "sales-saudi-all-years.png"
      },
      "co2_cars_equiv": {
        "exact": 452.3,
        "approx": 450,
        "label": "≈ 450 cars off the road",
        "source": "2080.77 / 4.6"
      },
      "tons": {
        "exact": 2479.7,
        "approx": 2500,
        "label": "~2.5K tons",
        "source": "sales-saudi-all-years.png"
      },
      "companies": {
        "exact": 3,
        "approx": 3,
        "label": "3 companies",
        "source": "sales-saudi-all-years.png"
      }
    }
  },
  "growth": {
    "note": "Year-over-year ratios computed from exact values; 2024→2025 Egypt sales/tons/CO2 are +100% by construction of the half rule and should not be presented as measured.",
    "buyers_registered": {
      "2025_vs_2024": -0.4,
      "2026_vs_2025": 0.84,
      "label": "+84% buyers in 2026"
    },
    "sellers_registered": {
      "2025_vs_2024": -0.56,
      "2026_vs_2025": 1.29,
      "label": "2.3x sellers in 2026"
    },
    "sellers_new_active": {
      "2025_vs_2024": -0.36,
      "2026_vs_2025": 1.77,
      "label": "2.8x active sellers in 2026"
    },
    "buyers_new_active": {
      "2025_vs_2024": -0.53,
      "2026_vs_2025": 0.38,
      "label": "+38% active buyers in 2026"
    },
    "sales_egypt_egp": {
      "2025_vs_2024": 1.0,
      "2026_vs_2025": 0.22,
      "label": "+22% trade value in 2026"
    },
    "tons_egypt": {
      "2025_vs_2024": 1.0,
      "2026_vs_2025": 0.4,
      "label": "+40% tons in 2026"
    },
    "companies_egypt": {
      "2025_vs_2024": 1.0,
      "2026_vs_2025": 1.33,
      "label": "2.3x selling companies in 2026"
    },
    "pay_requests": {
      "2025_vs_2024": -0.1,
      "2026_vs_2025": 0.57,
      "label": "+57% pay requests in 2026"
    },
    "auction_success_rate": {
      "2025": 0.44,
      "2026": 0.61,
      "label": "44% → 61% auctions sold"
    },
    "auctions_sold": {
      "2026_vs_2025": -0.16,
      "label": "do not show"
    },
    "products_listed": {
      "2025_vs_2024": -0.22,
      "2026_vs_2025": 1.0,
      "label": "2x products listed in 2026"
    },
    "commits": {
      "2025_vs_2024": 2.01,
      "2026_vs_2025": 0.64,
      "label": "3x then +64% engineering output"
    }
  },
  "engineering": {
    "note": "Unique commit hashes across all branches (git log --all) per calendar year; release tags by creator date. Repos: mrkoon-backend, mrkoon-admin, mrkoon-frontend, mrkoon-app, mrkoon-portal. Tagging started 2025-02-13, so 2024 has 0 tags by design, not zero releases.",
    "per_year": {
      "2024": {
        "commits": {
          "exact": 2239,
          "approx": 2200,
          "label": "~2.2K commits",
          "source": "backend 1112 + admin 351 + frontend 354 + app 0 + portal 422"
        },
        "release_tags": {
          "exact": 0,
          "approx": 0,
          "label": "—",
          "source": "tagging began 2025-02"
        },
        "platforms_live": {
          "exact": 3,
          "approx": 3,
          "label": "3 products live",
          "source": "website + admin dashboard + backend API (all first commit 2024-03-17)"
        },
        "platforms": [
          "website (mrkoon-frontend, 2024-03)",
          "admin dashboard (mrkoon-admin, 2024-03)",
          "backend API (mrkoon-backend, 2024-03)"
        ]
      },
      "2025": {
        "commits": {
          "exact": 6730,
          "approx": 6700,
          "label": "~6.7K commits",
          "source": "backend 3360 + admin 1589 + frontend 1057 + app 569 + portal 155"
        },
        "release_tags": {
          "exact": 575,
          "approx": 580,
          "label": "~580 releases",
          "source": "backend 316 + admin 134 + frontend 112 + app 1 + portal 12"
        },
        "platforms_live": {
          "exact": 4,
          "approx": 4,
          "label": "4 products live",
          "source": "+ mobile app (mrkoon-app first commit 2025-02-16)"
        },
        "platforms": [
          "+ mobile app iOS/Android (mrkoon-app, 2025-02)"
        ]
      },
      "2026": {
        "commits": {
          "exact": 11012,
          "approx": 11000,
          "label": "~11K commits",
          "source": "backend 4605 + admin 2209 + frontend 793 + app 2398 + portal 1007"
        },
        "release_tags": {
          "exact": 537,
          "approx": 540,
          "label": "~540 releases",
          "source": "backend 258 + admin 136 + frontend 78 + app 0 + portal 65 (to 2026-11-30)"
        },
        "platforms_live": {
          "exact": 9,
          "approx": 9,
          "label": "9 products live",
          "source": "+ seller portal, PDF service, META WhatsApp, audit dashboard, OCR"
        },
        "platforms": [
          "+ seller portal (mrkoon-portal: repo scaffolded 2024-08, seller-portal build from 2026-02)",
          "+ PDF service (pdf-service, 2026-02-10)",
          "+ META WhatsApp integration (MRKOON-META, 2026-05-10, 744 commits)",
          "+ audit dashboard (mrkoon-audit, 2026-07-12, 165 commits)",
          "+ OCR service (mrkoon-ocr, 2026-09-01, 31 commits)"
        ]
      }
    },
    "cumulative": {
      "commits": {
        "exact": 19981,
        "approx": 20000,
        "label": "+20K commits",
        "source": "2239 + 6730 + 11012"
      },
      "release_tags": {
        "exact": 1112,
        "approx": 1100,
        "label": "+1.1K releases",
        "source": "574 + 270 + 190 + 1 + 77"
      },
      "platforms_live": {
        "exact": 9,
        "approx": 9,
        "label": "9 products",
        "source": "3 → 4 → 9"
      }
    },
    "per_repo": {
      "mrkoon-backend": {
        "first_commit": "2024-03-17",
        "commits": {
          "2024": 1112,
          "2025": 3360,
          "2026": 4605
        },
        "tags": {
          "2025": 316,
          "2026": 258
        }
      },
      "mrkoon-admin": {
        "first_commit": "2024-03-17",
        "commits": {
          "2024": 351,
          "2025": 1589,
          "2026": 2209
        },
        "tags": {
          "2025": 134,
          "2026": 136
        }
      },
      "mrkoon-frontend": {
        "first_commit": "2024-03-17",
        "commits": {
          "2024": 354,
          "2025": 1057,
          "2026": 793
        },
        "tags": {
          "2025": 112,
          "2026": 78
        }
      },
      "mrkoon-app": {
        "first_commit": "2025-02-16",
        "commits": {
          "2024": 0,
          "2025": 569,
          "2026": 2398
        },
        "tags": {
          "2025": 1,
          "2026": 0
        }
      },
      "mrkoon-portal": {
        "first_commit": "2024-08-01",
        "commits": {
          "2024": 422,
          "2025": 155,
          "2026": 1007
        },
        "tags": {
          "2025": 12,
          "2026": 65
        },
        "note": "2024 commits are the initial scaffold (Aug–Sep 2024); seller-portal feature work runs Feb 2026 onward"
      },
      "MRKOON-META": {
        "first_commit": "2026-05-10",
        "commits_total": 744
      },
      "mrkoon-audit": {
        "first_commit": "2026-07-12",
        "commits_total": 165
      },
      "mrkoon-ocr": {
        "first_commit": "2026-09-01",
        "commits_total": 31
      },
      "pdf-service": {
        "first_commit": "2026-02-10",
        "commits_total": 1
      }
    }
  },
  "public": {
    "factories_visited": {
      "exact": null,
      "approx": 180,
      "label": "180+ factories visited in 3 years",
      "source": "LinkedIn post (SELECT Dammam)"
    },
    "egypt_network_companies": {
      "exact": null,
      "approx": 6500,
      "label": "6,500+ specialised companies in Egypt",
      "source": "LinkedIn post"
    },
    "saudi_buyers_one_year": {
      "exact": null,
      "approx": 1500,
      "label": "1,500+ buyers in Saudi in one year",
      "source": "LinkedIn post"
    },
    "tagline": {
      "exact": null,
      "approx": null,
      "label": "End-to-End Scrap Management Platform — one button starts it, the system finishes every step",
      "source": "LinkedIn post"
    }
  },
  "display": {
    "rounding": "2 significant figures; thousands as K (3,437 → ~3.4K); millions as M (126.18M → +126M)",
    "prefix": "~ for rounded counts, + for floors/totals we are confident exceed the figure",
    "currencies": {
      "EGP": "EGP",
      "SAR": "SAR"
    },
    "never_convert_currencies": true,
    "co2_equivalence": "≈ N cars off the road for a year (4.6 t CO2 per car per year)",
    "hero_by_year": {
      "2024": [
        "~3.4K buyers",
        "~850 sellers",
        "~240 auctions run",
        "~2.6K pay requests"
      ],
      "2025": [
        "+126M EGP traded",
        "~14K tons",
        "~160 auctions sold",
        "≈ 2,100 cars off the road"
      ],
      "2026": [
        "+154M EGP traded",
        "~20K tons",
        "35 selling companies (2.3x)",
        "~860 sellers (2.3x) · 9 products live"
      ],
      "cumulative": [
        "+340M EGP · +2.2M SAR",
        "+43K tons of scrap",
        "+9.3K buyers · +2.1K sellers",
        "≈ 5,500 cars off the road",
        "+20K commits · +1.1K releases"
      ],
      "2027": [
        "3x sellers",
        "2x trade value",
        "100% digitized scrap flow",
        "Auction → ERP"
      ]
    },
    "do_not_show": [
      "2024 auctions sold = 0 and 2024 top categories (no data)",
      "Made transactions (0 / 19+16 / 74+38) — too small",
      "2025 vs 2024 registration drop (-40% buyers, -56% sellers)",
      "2026 auctions sold (133) vs 2025 (158) — show success rate 44% → 61% instead",
      "2024→2025 +100% on Egypt sales/tons/CO2 — artefact of the half rule",
      "2024 release tags = 0 — tagging started Feb 2025",
      "Exact EGP decimals; any currency conversion"
    ]
  },
  "rev4": {
    "rule": "Revision 4: NO money on screen (no EGP, no SAR, no category revenue, no +340M / +2.2M SAR). Quantity, tags, support, people only. 2 s.f.; ~ for rounded counts, + for floors; 2024 Egypt tons/CO2/companies = half of 2025 (user rule).",
    "tags_note": "No tag counts appear in kpi-2024.png / kpi-2025.jpg / kpi-2026.png (only a truncated 'Tag...' sidebar item). Use tags qualitatively (e.g. 'every lot tagged by material and grade'). 2024 release tags = 0 stays on the do-not-show list.",
    "co2_assumption": "cars = t CO2 / 4.6 (US EPA typical passenger vehicle per year)",
    "years": {
      "2024": {
        "tons": "~7.1K tons",
        "co2": "~4.7K t CO₂ avoided",
        "cars": "≈ 1,000 cars off the road for a year",
        "buyers": "~3.4K buyers registered",
        "sellers": "~850 sellers registered",
        "products": "~450 products listed",
        "auctions_run": "~240 auctions run",
        "auctions_sold": null,
        "success_rate": null,
        "companies": "~8 selling companies",
        "payouts": "~2.6K payouts handled",
        "tags": "qualitative only",
        "commits": "~2.2K commits",
        "releases": null,
        "products_live": "3 products live"
      },
      "2025": {
        "tons": "~14K tons",
        "co2": "~9.5K t CO₂ avoided",
        "cars": "≈ 2,100 cars off the road for a year",
        "buyers": "~2.1K buyers registered",
        "sellers": "~370 sellers registered",
        "products": "~350 products listed",
        "auctions_run": "~360 auctions run",
        "auctions_sold": "~160 auctions sold",
        "success_rate": "~44% sold",
        "companies": "15 selling companies",
        "payouts": "~2.4K payouts handled",
        "tags": "qualitative only",
        "commits": "~6.7K commits",
        "releases": "~580 releases",
        "products_live": "4 products live"
      },
      "2026": {
        "tons": "~20K tons",
        "co2": "~9.2K t CO₂ avoided",
        "cars": "≈ 2,000 cars off the road for a year",
        "buyers": "~3.8K buyers registered",
        "sellers": "~860 sellers registered",
        "products": "~700 products listed",
        "auctions_run": "~220 auctions run",
        "auctions_sold": "~130 auctions sold",
        "success_rate": "~61% sold",
        "companies": "35 selling companies",
        "payouts": "~3.7K payouts handled",
        "tags": "qualitative only",
        "commits": "~11K commits",
        "releases": "~540 releases",
        "products_live": "9 products live"
      }
    },
    "cumulative": {
      "tons": "+43K tons",
      "tons_split": "~41K Egypt · ~2.5K Saudi",
      "co2": "+25K t CO₂ avoided",
      "cars": "≈ 5,500 cars off the road for a year",
      "buyers": "+9.3K buyers",
      "sellers": "+2.1K sellers",
      "active_today": "~2.1K active buyers · ~320 active sellers",
      "products": "+1.5K products listed",
      "auctions_run": "+800 auctions run",
      "auctions_created": "+1.1K auctions created",
      "auctions_sold": "~290 auctions sold",
      "success_rate": "44% → 61%",
      "companies": "35 selling companies in Egypt · 3 in Saudi",
      "payouts": "+8.7K payouts handled",
      "tags": "qualitative only",
      "commits": "+20K commits",
      "releases": "+1.1K releases",
      "products_live": "3 → 4 → 9 products live"
    },
    "hero": {
      "2024": {
        "number": "~3.4K buyers",
        "sentence": "In 2024, ~3,400 buyers signed up before a single lot was sold — the market said yes first."
      },
      "2025": {
        "number": "~14K tons",
        "sentence": "~14,000 tons found a buyer in 2025."
      },
      "2026": {
        "number": "~20K tons",
        "sentence": "~20,000 tons moved through the app in 2026 — 35 companies selling, up from 15."
      },
      "cumulative": {
        "number": "+43K tons",
        "sentence": "+43,000 tons of scrap found a new life — the CO₂ of ≈ 5,500 cars taken off the road for a year."
      }
    },
    "money_figures_removed": [
      "~63M EGP",
      "+126M EGP",
      "126.18M",
      "+154M EGP",
      "154.5M",
      "+340M EGP",
      "343.77M",
      "+2.2M SAR",
      "2.18M SAR",
      "2.2M",
      "Cartoon ~93M",
      "Metal ~16M",
      "Plastic ~9.9M",
      "Cartoon ~60M",
      "Metal ~59M",
      "Wood ~14M",
      "93,046,566",
      "16,328,280",
      "9,899,392",
      "59,843,835",
      "59,164,376",
      "14,040,845",
      "trade value",
      "+22% trade value",
      "2x trade value",
      "EGP",
      "SAR",
      "جنيه",
      "ريال"
    ]
  }
};
