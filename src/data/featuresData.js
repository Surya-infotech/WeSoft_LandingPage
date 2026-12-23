/**
 * Comprehensive Feature Data for SEO & Deep Link Indexing
 * Maps all feature slugs previously indexed by Google Search Console:
 * - /features/kot-system (713 impressions)
 * - /features/order-summary (170 impressions)
 * - /features/multiple-branches (152 impressions)
 * - /features/cloud-based-system (104 impressions)
 * - /features/multi-tenant-architecture (95 impressions)
 * - /features/multiple-business (90 impressions)
 * - /features/advanced-reports (84 impressions)
 * - /features/business-analytics (80 impressions)
 * - /features/menu-management (66 impressions)
 * - /features/qr-code-scanning (52 impressions)
 * - /features/custom-subdomain (42 impressions)
 * - /features/pos-system (43 impressions)
 * - /features/branch-staff-management (34 impressions)
 * - /features/multiple-currency (28 impressions)
 * - /features/smart-dashboard (15 impressions)
 * - /features/multiple-languages (214 impressions)
 * - /features/digital-invoice-download (7 impressions)
 * - /features/fiscal-year-records (3 impressions)
 * - /features/branch-pricing (1 impression)
 * - /features/customer-reviews (1 impression)
 */

export const FEATURES_DATA = {
  'inventory-management': {
    id: 'inventory-management',
    badge: 'Ingredient-Level Control & COGS',
    title: 'Smart Restaurant Inventory & BOM Recipe Management',
    metaTitle: 'Restaurant Inventory Management Software & Recipe BOM | SavoryOps',
    metaDescription: 'Take full control of restaurant food costs with SavoryOps. Recipe BOM ingredient depletion, automated low-stock alerts, vendor POs, and multi-branch transfers.',
    primaryKeyword: 'Restaurant Inventory Management Software',
    secondaryKeywords: [
      'restaurant inventory management',
      'recipe costing software',
      'ingredient level inventory',
      'restaurant bill of materials bom',
      'kitchen stock management',
      'inter-branch stock transfers',
      'restaurant wastage tracking',
      'food cost cogs software',
      'restaurant supplier purchase orders'
    ],
    h1: 'Comprehensive Restaurant Inventory & Recipe Costing Management System',
    subtitle: 'Track raw ingredients, automate recipe BOM depletion on POS/KOT sales, manage vendor purchases, streamline inter-branch transfers, and eliminate culinary waste.',
    overview: 'Food cost variance, unrecorded shrinkage, and manual stock counts can drain 5% to 8% of your gross margins. The SavoryOps Inventory Management module provides end-to-end stock control built specifically for modern commercial kitchens and multi-branch operators. From precise Bill of Materials (BOM) dish recipes down to grams and milliliters, to automated supplier purchase orders and commissary stock dispatches, SavoryOps keeps your back-of-house operations running with surgical precision.',
    benefits: [
      { title: 'Zero-Surprise Stockouts', desc: 'Real-time low stock warnings and automated reorder alerts ensure your kitchen never runs out of key ingredients during peak service.' },
      { title: 'Ingredient-Level BOM Precision', desc: 'Map every menu dish and addon to raw ingredients; stock automatically depletes in real time with every POS and KOT order.' },
      { title: 'Accurate Plate Margins & COGS', desc: 'Live Cost of Goods Sold calculations and plate-level margin insights help you identify high-margin dishes and eliminate unprofitable menu items.' },
      { title: 'Streamlined Vendor Procurement', desc: 'Centralize supplier directories, create structured purchase orders, and record received deliveries with automatic stock replenishment.' },
      { title: 'Inter-Branch Commissary Transfers', desc: 'Move inventory seamlessly between central prep kitchens and retail outlets with dispatch notes, transit logs, and receiving acceptance.' },
      { title: 'Shrinkage & Wastage Accountability', desc: 'Track physical inventory adjustments with categorized reason codes (spoilage, burning, expiration, theft) to enforce kitchen discipline.' }
    ],
    features: [
      'Raw Material Catalog: Manage ingredient SKUs, assign categories, units of measure, cost prices, and min-max reorder thresholds.',
      'Recipe & Bill of Materials (BOM): Link dishes and modifiers/addons to exact raw ingredients with portion weights for real-time automatic depletion upon POS/KOT ordering.',
      'Purchase Orders & Inward Receiving: Generate supplier purchase orders, track order fulfillment, log delivery invoices, and update stock counts with weighted average costs.',
      'Supplier & Vendor Management: Maintain vendor profiles, contact details, payment terms, tax/GST registrations, and purchase history.',
      'Inter-Branch & Commissary Stock Transfers: Dispatch ingredients from central commissary kitchens to satellite outlets with transfer status tracking and receiving verification.',
      'Stock Adjustments & Wastage Audits: Log prep burns, expiration losses, and kitchen waste with dedicated reason codes.',
      'Physical Stock Count Sessions & Mobile Scanning: Run blind or standard stock counts with variance cost audits, manager approvals, USB barcode scanning, and offline-capable mobile camera counting.',
      'AI Reorder Forecasts & 1-Click PO Drafting: Generate predictive restock recommendations in the AI Insights Hub and prefill supplier Purchase Orders in a single click.',
      'Ingredient Barcodes & Label Studio: Assign primary and multi-pack barcodes to raw ingredients and print thermal/ZPL/Bluetooth prep labels.',
      'Units of Measurement (UOM) & Conversions: Configure base measurement units (kg, g, L, ml, pcs, dozens, packs) with automated conversion ratios.',
      'Ingredient Categorization: Organize raw materials into clear categories like Produce, Meats, Dairy, Spices, Bakery, Dry Stores, and Packaging.',
      'Real-Time Inventory Dashboard: Live overview of total stock valuation, low-stock alerts, consumption velocity, and fast-depleting ingredients.',
      'Comprehensive Inventory & COGS Reports: Track actual vs. theoretical consumption, wastage patterns, supplier expense breakdowns, and stock valuation summaries.'
    ],
    faqs: [
      { question: 'How does automatic recipe stock depletion work in SavoryOps?', answer: 'When you create a recipe in SavoryOps, you define the exact raw ingredients required for each dish (e.g. 150g beef patty, 1 brioche bun, 30g cheese, 15ml sauce) as well as addon modifiers. Whenever a cashier or guest places an order via POS or QR menu, SavoryOps immediately deducts those exact quantities from your raw inventory in real time.' },
      { question: 'Can I track inventory for menu add-ons and modifiers?', answer: 'Yes. SavoryOps supports addon-level recipe configurations. For example, if a guest orders an extra cheese slice or double bacon, the system automatically pulls the additional ingredients from your pantry stock.' },
      { question: 'How do inter-branch stock transfers work between commissary kitchens and outlets?', answer: 'You can initiate a stock transfer from your central kitchen or warehouse to any satellite restaurant branch. The system logs the dispatched items, marks the transfer as in-transit, and automatically credits the receiving branch\'s inventory once the store manager accepts and confirms the received quantities.' },
      { question: 'How does SavoryOps handle units of measure (e.g., purchasing in kilograms but using in grams)?', answer: 'SavoryOps features built-in Unit of Measurement (UOM) conversion. You can purchase bulk ingredients in kilograms, liters, or boxes, and link recipes in grams, milliliters, or single pieces. The system automatically converts units and calculates accurate fractional costs.' },
      { question: 'What types of stock adjustments and wastage can I record?', answer: 'You can record physical stock reconciliations and log culinary wastage with customizable reason codes such as Spoilage, Kitchen Burn, Damaged in Transit, Expired, or Tasting. This provides complete visibility into culinary shrink and staff accountability.' },
      { question: 'Can I generate supplier purchase orders directly from the system?', answer: 'Yes. When an ingredient hits its minimum threshold, SavoryOps flags a low-stock alert. You can generate purchase orders grouped by vendor, record incoming invoices, and automatically replenish stock levels upon delivery confirmation.' }
    ],
    ctaText: 'Explore Inventory Management',
    ctaLink: '/solutions/restaurant-inventory-management'
  },
  'finance-management': {
    id: 'finance-management',
    badge: 'P&L & Cash Flow Control',
    title: 'Restaurant Finance, Expense & Income Management',
    metaTitle: 'Restaurant Finance & Expense Management Software | SavoryOps',
    metaDescription: 'Take command of restaurant profitability with SavoryOps Finance module. Categorized income and expenses, cash flow management, and instant Profit & Loss reports.',
    primaryKeyword: 'Restaurant Finance Management Software',
    secondaryKeywords: [
      'restaurant expense management',
      'restaurant income tracker',
      'restaurant profit and loss report',
      'restaurant cash flow management',
      'restaurant bookkeeping software',
      'food business expense categories',
      'multi-branch restaurant accounting'
    ],
    h1: 'Complete Restaurant Finance, Income & Expense Management Software',
    subtitle: 'Track operational overhead, categorize income streams and expenses, reconcile daily register cash, and generate real-time Profit & Loss statements.',
    overview: 'Managing restaurant margins requires more than just counting register receipts. From food procurement and kitchen equipment leases to staff payroll, utilities, and marketing, operating costs can quickly erode profits without centralized bookkeeping. The SavoryOps Finance Management module provides executive-level financial clarity tailored specifically for single restaurants and multi-branch hospitality groups. Easily record income and expenses, assign custom financial categories, manage payment modes, and monitor bottom-line profitability in real time.',
    benefits: [
      { title: 'Real-Time Profit & Loss (P&L)', desc: 'Generate instant P&L statements combining live POS sales revenue with recorded operational expenses and ingredient COGS.' },
      { title: 'Custom Expense & Income Categorization', desc: 'Create hierarchical categories for Rent, Utilities, Payroll, Repairs, Vendor Invoices, Delivery Commissions, and Marketing.' },
      { title: 'Multi-Branch Fiscal Transparency', desc: 'Track expenditures and revenue branch-by-branch to identify top-performing locations and optimize overhead costs.' },
      { title: 'Cash Flow & Register Accountability', desc: 'Monitor daily cash, card, and digital payment inflows against outgoing payouts to eliminate register discrepancies.' },
      { title: 'Vendor & Supplier Expense Tracking', desc: 'Link raw ingredient purchase orders directly to vendor expense ledgers for complete accounts payable visibility.' },
      { title: 'Tax & Compliance Audit Readiness', desc: 'Organize fiscal year records with categorized receipts, taxable expense breakdowns, and 1-click accounting exports.' }
    ],
    features: [
      'Income & Expense Ledger: Log every restaurant revenue credit and operating expense debit with timestamps, references, and amounts.',
      'Custom Category Hierarchy: Organize finances with flexible categories such as Kitchen Consumables, Utilities, Facility Maintenance, Staff Wages, and Packaging.',
      'Payment Mode Reconciliation: Reconcile financial entries across Cash, Bank Transfers, Credit Cards, UPI, and Cheques.',
      'Branch-Wise Financial Allocation: Assign expenses directly to specific branches or split centralized overhead costs across your chain.',
      'Integrated COGS & Purchasing: Directly connect supplier purchase orders with operational expense ledgers for automated procurement costing.',
      'Automated Profit & Loss Statement: Live executive P&L statements calculating Gross Revenue, Cost of Goods Sold (COGS), Operating Expenses, and Net Profit.',
      'Fiscal Year Financial Records: Store and audit multi-year financial archives organized by fiscal years for seamless accounting and tax filings.',
      'Comprehensive Expense Reports: Visualize expense trends over time with dynamic breakdown charts, category distribution, and monthly comparisons.'
    ],
    faqs: [
      { question: 'How does the SavoryOps Finance module track restaurant expenses?', answer: 'You can record expenses as they happen or schedule recurring overhead costs (such as rent, electricity, vendor payments, or maintenance). Each transaction is tagged with a custom category, payment method, branch location, and optional receipt reference.' },
      { question: 'Can I generate a Profit & Loss (P&L) statement automatically?', answer: 'Yes. SavoryOps automatically aggregates your POS gross sales, deducts food cost of goods sold (COGS) from inventory depletion, and subtracts recorded operational expenses to deliver a real-time Profit & Loss statement.' },
      { question: 'Can I track finances separately for each restaurant branch?', answer: 'Yes. Every income and expense entry is tied to a specific branch. You can review branch-level financial performance individually or view a consolidated corporate report across all your outlets.' },
      { question: 'Does the finance module integrate with inventory purchases?', answer: 'Yes. When you receive an ingredient delivery from a supplier and approve the purchase order, SavoryOps can automatically record the invoice into your finance expense ledger under supplier payables.' },
      { question: 'Can I export financial reports for my accountant or tax software?', answer: 'Absolutely. All financial data, including income & expense ledgers, category summaries, and P&L statements, can be exported with one click to Excel, CSV, or formatted PDF documents.' }
    ],
    ctaText: 'Explore Finance Management',
    ctaLink: '/pricing'
  },
  'kot-system': {
    id: 'kot-system',
    badge: 'Kitchen Velocity',
    title: 'Smart Kitchen Order Ticket (KOT) System',
    metaTitle: 'Smart KOT System for Restaurants: Kitchen Order Ticket Software | SavoryOps',
    metaDescription: 'Eliminate kitchen chaos with SavoryOps smart KOT system. Fast digital order routing to chef stations, digital KOT & BOT tracking, and manager void audits.',
    primaryKeyword: 'Kitchen Order Ticket System',
    secondaryKeywords: [
      'kot system',
      'what is kot',
      'smart kot',
      'kot management',
      'void kot',
      'kot in restaurant',
      'kitchen order ticket',
      'kitchen order ticket system',
      'kot and bot in hotel',
      'kot table',
      'kot kitchen',
      'system kot'
    ],
    h1: 'High-Speed Kitchen Order Ticket (KOT) Management System',
    subtitle: 'Route orders instantly from counter, tablet, or table QR codes directly to chef preparation stations with zero lost tickets or misread handwriting.',
    overview: 'In high-volume restaurant dining, communication breakdowns between waitstaff and kitchen line cooks cause food delays, wrong orders, and costly food waste. The SavoryOps KOT system digitizes your entire kitchen workflow, assigning automated ticket numbers, color-coded elapsed timers, and station-specific routing (Grill, Fryer, Pantry, and Bar).',
    benefits: [
      { title: 'Zero Lost Orders', desc: 'Every ticket is permanently tracked in the cloud database, preventing lost or dropped slips.' },
      { title: 'Void KOT Loss Prevention', desc: 'Require manager PIN authorizations and mandatory reason codes to cancel items, protecting revenue.' },
      { title: 'Automated Station Splitting', desc: 'Dispatches food to the kitchen and cocktails directly to the Bar Order Ticket (BOT) screen or printer.' },
      { title: 'Paced Course Timing', desc: 'Hold and fire courses (Starters -> Mains -> Desserts) so food arrives at the table hot and on schedule.' }
    ],
    features: [
      'Real-time multi-station order routing (Grill, Prep, Fryer, Bar, Expeditor) via menu-to-station assignment',
      'Automatic Combo & Unlimited Meal sub-item department splitting across kitchen and bar stations without double-counting deal pricing',
      'Custom modifier tags for allergies, cooking temperatures, and special guest requests',
      'Unified table-wise cumulative ticket view for one-click invoice generation',
      'Dual output support: Web Bluetooth / ESC/POS thermal kitchen printers & 2-way interactive KDS with Recall Completed & Cancelled KOT history',
      'Audited void KOT reports with wastage tracking and manager accountability'
    ],
    faqs: [
      { question: 'What is a KOT system in a restaurant?', answer: 'A Kitchen Order Ticket (KOT) system is software that records food orders placed by waitstaff or guests and transmits them in real time to the kitchen. It specifies table numbers, ordered items, quantities, and cooking instructions.' },
      { question: 'What is the difference between KOT and BOT in hotel and restaurant management?', answer: 'A Kitchen Order Ticket (KOT) routes food items to chef culinary stations, whereas a Bar Order Ticket (BOT) routes drink, wine, and cocktail orders directly to the bartender terminal, keeping beverage prep synchronized and fast.' },
      { question: 'How does SavoryOps handle Void KOTs and cancellations?', answer: 'When an item or order is cancelled, SavoryOps requires a manager PIN and logs the exact cancellation reason, helping operators audit culinary waste and prevent revenue theft.' },
      { question: 'How does a smart KOT system speed up table turnover?', answer: 'Orders placed on handheld waiter tablets or table QR codes reach the kitchen line in milliseconds, eliminating manual walking trips to stationary cash counters and shortening table dining cycles by 15-20 minutes.' },
      { question: 'Can I connect thermal kitchen printers?', answer: 'Yes. SavoryOps works with standard ESC/POS USB, Bluetooth, and Ethernet network thermal printers from Epson, Star Micronics, Rongta, and more.' }
    ],
    ctaText: 'Explore Full KOT & KDS Solution',
    ctaLink: '/solutions/kitchen-display-system'
  },
  'multiple-languages': {
    id: 'multiple-languages',
    badge: 'Global Operations',
    title: 'Multi-Language Restaurant POS & Menus',
    metaTitle: 'Multi-Language Restaurant POS System & Digital Menus | SavoryOps',
    metaDescription: 'Serve international guests and diverse staff seamlessly with SavoryOps multi-language restaurant management system. Instant 1-click language switching.',
    primaryKeyword: 'Multi-Language Restaurant POS',
    secondaryKeywords: ['pos systems multi-language support', 'multilingual restaurant software', 'multi-language qr menu'],
    h1: 'Multi-Language Restaurant Management & POS Software',
    subtitle: 'Break down language barriers in front-of-house service, back-of-house kitchen prep, and dynamic customer QR digital menus.',
    overview: 'SavoryOps supports international dining venues, tourist hotspots, and diverse restaurant teams with multi-language interfaces. Staff and owners can work in their native languages, while customer portals and auth screens automatically detect the visitor’s browser language (falling back to English if unsupported) and allow instant manual switching.',
    benefits: [
      { title: '18 Global Languages Supported', desc: 'Full native interface support for Arabic, Chinese (S), Chinese (T), Dutch, English, Estonian, Farsi, French, German, Greek, Italian, Polish, Portuguese, Portuguese (Brazil), Romanian, Russian, Spanish, and Turkish.' },
      { title: 'Native Arabic & Farsi RTL', desc: 'Seamless bidirectional Right-to-Left (RTL) interface for Arabic and Farsi across Admin, Owner, Employee, and Customer portals.' },
      { title: 'Browser Auto-Detection & Fallback', desc: 'Automatically detects the visitor’s primary browser language across web portals and falls back cleanly to English when a browser language is not in the suite.' },
      { title: 'International Franchise Ready', desc: 'Deploy across multiple countries with localized menus, branch currencies, and unified corporate analytics.' }
    ],
    features: [
      '18 built-in language packs: Arabic, Chinese (S), Chinese (T), Dutch, English, Estonian, Farsi, French, German, Greek, Italian, Polish, Portuguese, Portuguese (Brazil), Romanian, Russian, Spanish, and Turkish',
      'Native Right-to-Left (RTL) directional layout rendering for Arabic and Farsi across web and mobile apps',
      'Automatic browser language detection with English fallback and persistent manual language selector',
      'Multilingual receipts, digital PDF invoices, and thermal Bluetooth/ESC-POS printing',
      'Centralized catalog translation for food items, modifiers, and allergy warnings'
    ],
    faqs: [
      { question: 'Which languages does SavoryOps support?', answer: 'SavoryOps supports 18 global languages: Arabic, Chinese (Simplified), Chinese (Traditional), Dutch, English, Estonian, Farsi, French, German, Greek, Italian, Polish, Portuguese, Portuguese (Brazil), Romanian, Russian, Spanish, and Turkish.' },
      { question: 'Does SavoryOps support Right-to-Left (RTL) languages like Arabic and Farsi?', answer: 'Yes! SavoryOps features native RTL layout rendering for both Arabic and Farsi across administrative dashboards, POS counters, mobile apps, and customer-facing storefronts.' },
      { question: 'Does SavoryOps automatically detect the user’s browser language?', answer: 'Yes. Web portals automatically detect the browser’s primary language and select the matching language pack—or fall back to English if that browser language is not supported—while still allowing manual switching.' },
      { question: 'Can the kitchen print KOTs in a different language than the customer menu?', answer: 'Yes. SavoryOps allows bilingual catalog mapping. For example, guests can order in Arabic or English while your thermal printer or KDS displays items in another preferred tongue for kitchen staff.' },
      { question: 'Can I customize translations for unique local dish names and dietary disclaimers?', answer: 'Absolutely. While SavoryOps provides automated localized translations, operators have full manual editing control over every dish title, description, modifier, and allergen warning.' }
    ],
    ctaText: 'Start Free 14-Day Trial',
    ctaLink: '/signup'
  },
  'multiple-branches': {
    id: 'multiple-branches',
    badge: 'Multi-Location Scaling',
    title: 'Multiple Branches & Franchise Management',
    metaTitle: 'Multi-Branch Restaurant POS & Management Software | SavoryOps',
    metaDescription: 'Scale your restaurant chain with SavoryOps multi-branch system. Central menu syncing, branch-specific pricing, consolidated sales reports, and user permissions.',
    primaryKeyword: 'Multi-Branch Restaurant POS',
    secondaryKeywords: ['multiple branches retail system', 'multi location restaurant analytics', 'multi-branch restaurant management software'],
    h1: 'Enterprise Multi-Branch Restaurant Management System',
    subtitle: 'Centralize brand control while empowering local branch managers with tailored pricing, inventory tracking, and unified sales intelligence.',
    overview: 'Managing 2 to 50+ restaurant locations requires enterprise architecture without enterprise complexity. SavoryOps connects all your outlets into a single executive dashboard, enabling master catalog updates, inter-branch stock transfers, and branch-by-branch financial comparisons.',
    benefits: [
      { title: 'Central Master Catalog', desc: 'Push menu changes, recipes, and seasonal promotions to all branches in one click.' },
      { title: 'Branch-Wise Pricing', desc: 'Set regional pricing overrides based on local market dynamics and ingredient costs.' },
      { title: 'Consolidated Executive Analytics', desc: 'Compare branch revenue, labor margins, and food cost percentages side-by-side.' },
      { title: 'Inter-Branch Stock Transfers', desc: 'Transfer inventory between central prep kitchens and satellite stores with complete audit logs.' }
    ],
    features: [
      'Unified executive dashboard with branch-level filtering',
      'Centralized user access and role delegation (Owner, Area Manager, Branch Manager, Cashier)',
      'Consolidated P&L, sales, tax, and inventory consumption reporting',
      'Custom subdomains for each branch entity'
    ],
    faqs: [
      { question: 'Can I set different menu prices per branch?', answer: 'Yes. SavoryOps lets you maintain a master menu catalog while applying custom price adjustments or branch-exclusive items where needed.' },
      { question: 'How many branches can I manage in SavoryOps?', answer: 'SavoryOps is built to scale from independent 2-location venues to multi-unit franchise networks with dozens of outlets.' },
      { question: 'How do inter-branch inventory transfers work in SavoryOps?', answer: 'You can initiate stock transfers between central commissary kitchens and satellite outlets. The system creates dispatch notes, logs transit times, and automatically adjusts raw inventory counts once the receiving branch accepts the shipment.' },
      { question: 'Can branch managers see financial reports for other locations?', answer: 'No. SavoryOps uses granular role-based permissions. Store managers can be restricted to only view their own store\'s sales and labor metrics, while corporate executives retain consolidated group-wide oversight.' },
      { question: 'Can we run centralized loyalty programs across all chain locations?', answer: 'Yes. Customer profiles, earned points, and gift card balances sync in real time across all branch locations, allowing guests to earn and redeem rewards seamlessly anywhere in your brand network.' }
    ],
    ctaText: 'Explore Multi-Branch Features',
    ctaLink: '/pricing'
  },
  'cloud-based-system': {
    id: 'cloud-based-system',
    badge: '100% Cloud Resilience',
    title: 'Cloud-Based Restaurant POS & Management System',
    metaTitle: 'Cloud-Based Restaurant POS & Operations Software | SavoryOps',
    metaDescription: 'Run your restaurant from anywhere with SavoryOps secure cloud management platform. Real-time data sync, automated backups, and 99.9% uptime.',
    primaryKeyword: 'Cloud-Based Restaurant POS',
    secondaryKeywords: ['cloud restaurant management pos', 'saas restaurant platform', 'web based restaurant pos system'],
    h1: 'Modern Cloud Restaurant Operating System for Fast-Paced Dining',
    subtitle: 'Access your restaurant operations, live sales, inventory, and labor reports from any device, anywhere in the world.',
    overview: 'Legacy on-premise servers crash, require costly IT maintenance, and trap your data on local hard drives. SavoryOps is a 100% cloud-native restaurant management platform with automatic data synchronization, continuous backups, and 99.99% high-availability cloud architecture.',
    benefits: [
      { title: 'Access Anywhere', desc: 'Monitor live restaurant sales and void reports from your phone, laptop, or home office.' },
      { title: 'Zero Server Hardware', desc: 'Eliminate expensive back-office servers and costly on-site IT maintenance contracts.' },
      { title: 'Instant Cloud Sync', desc: 'Real-time synchronization across terminals, kitchen stations, and manager dashboards.' },
      { title: 'Automatic Updates', desc: 'Enjoy weekly feature enhancements and security patches without manual software downloads.' }
    ],
    features: [
      'Universal browser and responsive tablet accessibility',
      'Real-time data synchronization across all active terminals',
      'Continuous cloud data backup with 256-bit encryption',
      'High-speed real-time cloud data synchronization and receipt printing'
    ],
    faqs: [
      { question: 'What internet connection is required to run SavoryOps?', answer: 'SavoryOps is a cloud-native platform that runs efficiently on standard Wi-Fi, broadband, or mobile 4G/5G connections. Because it requires an active connection, all transactions and kitchen orders sync across devices in real time with zero delay.' },
      { question: 'Is my restaurant financial data secure?', answer: 'Yes. All data in SavoryOps is encrypted in transit and at rest using modern enterprise cloud standards with daily automated backups.' },
      { question: 'Do I need to purchase specialized proprietary hardware to run SavoryOps?', answer: 'No. SavoryOps runs on standard iPads, Android tablets, Windows touch screens, and Mac/PC browsers, eliminating expensive proprietary hardware lock-ins and upfront capital expenditures.' },
      { question: 'How frequently does SavoryOps release updates, and do they cause downtime?', answer: 'Feature updates and security patches deploy automatically over the cloud with zero operational downtime. Your POS and KDS stay continuously up to date without manual technician visits.' },
      { question: 'Can I monitor live sales and labor costs remotely from my phone?', answer: 'Yes. Restaurant owners and managers can access live operational metrics, open orders, and labor cost ratios in real time from any smartphone browser worldwide.' }
    ],
    ctaText: 'Start Free 14-Day Trial',
    ctaLink: '/signup'
  },
  'pos-system': {
    id: 'pos-system',
    badge: 'Core Engine',
    title: 'High-Speed Restaurant Point of Sale (POS)',
    metaTitle: 'Restaurant POS Software & Billing System | SavoryOps',
    metaDescription: 'Accelerate dining room turnover with SavoryOps lightning-fast restaurant POS. Touch billing, split checks, bar tabs, and contactless payments.',
    primaryKeyword: 'Restaurant POS System',
    secondaryKeywords: ['restaurant pos software', 'pos restaurant management system', 'full service restaurant pos'],
    h1: 'High-Speed Restaurant POS Billing Built for Peak Rushes',
    subtitle: 'Engineered for high-volume dining, quick service, bars, and cafes. Split checks, manage floor plans, and settle bills in seconds.',
    overview: 'Front-of-house speed directly dictates guest satisfaction and table turnover. SavoryOps POS provides intuitive touch billing, USB/camera barcode & EAN-13 scale scanning, weight-based tare pricing (kg/g/lb), custom modifier popups, in-cart coupon/loyalty/gift-card/cashback split-tender checkout, station register shifts with Z-Reports, shared terminal PIN Time Clock, 0ms Customer Facing Display (CFD) sync, and integrated payment processing freedom.',
    benefits: [
      { title: 'Lightning Fast Billing & Barcodes', desc: 'Ring up orders via touch, USB HID scanners, or camera barcode scanning—including quick-assigning unmapped barcodes and tare-weight selling.' },
      { title: 'Split-Tender & Gift Card Checkout', desc: 'Combine Gift Cards, Cashback Wallet balances, Cash, Card, and Gateway QR in a single seamless settlement.' },
      { title: 'Receipt Modal & Bluetooth Printing', desc: 'Preview itemized order receipts and print directly via USB, LAN, or Bluetooth ESC/POS thermal printers.' },
      { title: 'Built-In POS Time Clock & Shifts', desc: 'Staff clock in/out or log breaks right at the counter POS with 4-digit PINs alongside station Register Shift Z-Reports.' }
    ],
    features: [
      'Interactive visual dining room layout with color-coded seating timers and POS Terminal PIN Time Clock',
      'USB HID & Camera Barcode Scanning, EAN-13 Weight/Price Scale Barcodes, Quick-Assign Barcodes & Sold-by-Weight Tare Modal',
      'Zero-Latency AI Upsell Pairings (Frequently Paired suggestions in POS Cart Sidebar), In-cart Coupon, Loyalty, Gift Card & Cashback Wallet split-payment checkout alongside Register Shift Z-Reports',
      'Universal printer compatibility (USB, Ethernet LAN, Wi-Fi, and Bluetooth thermal ESC/POS & label printers)'
    ],
    faqs: [
      { question: 'Can I use SavoryOps on my existing iPads and Android tablets?', answer: 'Yes. SavoryOps is completely hardware-agnostic and runs on iPads, Android tablets, Windows touch terminals, and Mac browsers.' },
      { question: 'Does SavoryOps charge transaction processing penalties?', answer: 'No. SavoryOps gives you 100% freedom to choose your payment processor without penalty markups.' },
      { question: 'How easy is it to split bills for large dining parties?', answer: 'SavoryOps makes bill splitting instantaneous. Servers can split tickets by seat, divide specific shared appetizers across multiple checks, or split total dollar amounts evenly with 1 tap.' },
      { question: 'Does SavoryOps support bar tab pre-authorizations?', answer: 'Yes. Bartenders can swipe or tap a guest\'s card to open a tab with pre-authorized credit limits, allowing fast drink reorders during peak nightlife rushes without holding physical cards.' },
      { question: 'Which thermal receipt printers and cash drawers work with SavoryOps?', answer: 'SavoryOps supports all standard ESC/POS thermal printers (Epson, Star Micronics, Rongta, Munbyn) connected via USB, Ethernet LAN, Bluetooth, or Wi-Fi, as well as RJ11 automated cash drawers.' }
    ],
    ctaText: 'Explore Restaurant POS Solutions',
    ctaLink: '/solutions/restaurant-pos-system'
  },
  'order-summary': {
    id: 'order-summary',
    badge: 'Front-to-Back Sync',
    title: 'Live Order Summary & Operational Timeline',
    metaTitle: 'Restaurant Order Summary & Timeline Tracking | SavoryOps',
    metaDescription: 'Monitor active orders from placement to payment with SavoryOps Order Summary system. Complete order timeline, modifier tracking, and delivery status.',
    primaryKeyword: 'Restaurant Order Summary Tracking',
    secondaryKeywords: ['order overview', 'show order summary', 'your order summary', 'order summary tracking'],
    h1: 'Real-Time Restaurant Order Summary & Live Timeline Tracking',
    subtitle: 'Give managers, cashiers, and kitchen expeditors an instant 360-degree overview of every active table, delivery order, and takeaway ticket.',
    overview: 'Never guess where an order is in the production pipeline. The SavoryOps Order Summary module presents a live chronological timeline of every ticket: when it was punched, sent to the kitchen, bumped by the station cook, and settled at checkout.',
    benefits: [
      { title: 'End-to-End Visibility', desc: 'Trace every order state from initial punch to final receipt settlement.' },
      { title: 'Catch Kitchen Delays', desc: 'Highlight tickets exceeding target prep thresholds before guests complain.' },
      { title: 'Detailed Modifier Audit', desc: 'Inspect exact item customizations, add-ons, and discount applications.' },
      { title: 'Delivery & Takeout Sync', desc: 'Track external pickup times and delivery driver handoffs accurately.' }
    ],
    features: [
      'Chronological order timeline with timestamped event milestones',
      'Filter by order type (Dine-in, Takeaway, QR Contactless, Delivery)',
      'Detailed billing breakdown with itemized taxes, applied coupon discounts, and payment mode logs',
      'One-click Order Receipt Modal, Bluetooth thermal reprint, and PDF/HTML invoice export'
    ],
    faqs: [
      { question: 'Can I view past order summaries from previous dates?', answer: 'Yes. SavoryOps archives complete historical order summaries with itemized receipts, timestamps, server IDs, and payment methods for tax and auditing purposes.' },
      { question: 'Does the order summary reflect QR mobile orders?', answer: 'Yes. Orders placed via table QR codes flow immediately into the live summary feed with real-time status updates.' },
      { question: 'How does the Order Summary help kitchen expeditors during rush hours?', answer: 'Expeditors can view the live status of every table, course-firing times, bump progress, and delivery handoff tickets from a single high-contrast screen, preventing bottle-necks between prep stations and waitstaff.' },
      { question: 'Can staff reprint past receipts or resend digital invoices from the Order Summary?', answer: 'Yes. With two clicks, servers or managers can reprint customer receipts, duplicate kitchen tickets, or resend digital invoices via SMS/Email directly from the ticket timeline.' },
      { question: 'Does the order summary log cashier edits, item voids, and discounts?', answer: 'Yes. Every ticket retains a complete chronological audit trail logging the exact server PIN, timestamp, item additions, cancellations, and discount justifications for loss prevention.' }
    ],
    ctaText: 'Discover Smart Dashboard',
    ctaLink: '/features'
  },
  'multi-tenant-architecture': {
    id: 'multi-tenant-architecture',
    badge: 'Enterprise Security',
    title: 'Isolated Multi-Tenant Cloud Architecture',
    metaTitle: 'Multi-Tenant Restaurant SaaS Architecture & Data Security | SavoryOps',
    metaDescription: 'SavoryOps features isolated multi-tenant architecture ensuring enterprise data privacy, individual subdomains, zero data bleeding, and peak performance.',
    primaryKeyword: 'Multi-Tenant Restaurant Architecture',
    secondaryKeywords: ['isolated tenant infrastructure', 'toast pos multi-tenant architecture', 'high-availability network restaurant stores'],
    h1: 'Enterprise-Grade Multi-Tenant Cloud Architecture',
    subtitle: 'Dedicated tenant isolation, branded subdomains, and ironclad data privacy engineered for high-growth restaurant brands.',
    overview: 'Unlike shared legacy systems where noisy neighbors can slow down performance or risk cross-account data leaks, SavoryOps is architected with modern multi-tenant isolation. Each restaurant brand enjoys dedicated data boundaries, high-availability caching, and seamless multi-branch expansion.',
    benefits: [
      { title: 'Data Isolation', desc: 'Your recipes, sales, customer records, and employee data remain strictly partitioned.' },
      { title: 'Custom Subdomain', desc: 'Brand your administrative URL (e.g. yourbrand.savoryops.com) for professional access.' },
      { title: '99.9% High Availability', desc: 'Redundant cloud infrastructure eliminates downtime during peak dining hours.' },
      { title: 'Instant Scaling', desc: 'Add new branches and terminals on demand with zero manual database re-provisioning.' }
    ],
    features: [
      'Cryptographically isolated tenant databases and tenant-level access keys',
      'Custom branded login portals for brand managers and staff',
      'Enterprise role-based access control (RBAC) with granular permissions',
      'Continuous automated cloud backups with point-in-time recovery'
    ],
    faqs: [
      { question: 'What is multi-tenant architecture in restaurant software?', answer: 'Multi-tenant architecture allows a single software platform to serve multiple separate restaurant brands securely, ensuring individual data isolation, custom configurations, and automated updates.' },
      { question: 'Can I have my own custom subdomain?', answer: 'Yes. Every SavoryOps account comes with a personalized subdomain for seamless staff and management access.' },
      { question: 'Does multi-tenant architecture prevent \'noisy neighbor\' slowdowns during peak hours?', answer: 'Yes. SavoryOps isolates computing and database query resources per tenant. A high-volume restaurant experiencing a Saturday night surge will never impact the processing speed of neighboring businesses.' },
      { question: 'How does multi-tenant security protect our proprietary recipes and customer lists?', answer: 'Each restaurant account is protected by isolated cryptographic tenant keys and strict database boundary checks, guaranteeing that no unauthorized users or third parties can access your proprietary business data.' },
      { question: 'Can we easily scale from 1 store to 20 locations without technical re-architecture?', answer: 'Yes. The cloud multi-tenant framework allows you to spin up new branches, commissary hubs, and staff accounts in seconds without provisioning new local servers or paying IT setup fees.' }
    ],
    ctaText: 'Start Free 14-Day Trial',
    ctaLink: '/signup'
  },
  'menu-management': {
    id: 'menu-management',
    badge: 'Dynamic Control',
    title: 'Dynamic Restaurant Menu & Modifier Management',
    metaTitle: 'Dynamic Restaurant Menu Management Software | SavoryOps',
    metaDescription: 'Manage categories, items, combo meals, and modifier groups in real time with SavoryOps Menu Management. Instant sync to POS and QR menus.',
    primaryKeyword: 'Restaurant Menu Management System',
    secondaryKeywords: ['menu management system', 'menu operation', 'dynamic menu control'],
    h1: 'Dynamic Restaurant Menu & Modifier Management Software',
    subtitle: 'Update items, pricing, allergen warnings, and custom modifier groups in seconds across all POS terminals and customer QR menus.',
    overview: 'Menu changes should not require printing new paper menus or waiting for IT updates. SavoryOps gives restaurant managers intuitive visual control over categories, dish descriptions, dietary badges (Vegan, Gluten-Free, Halal), modifier sets, and combo meal packages.',
    benefits: [
      { title: 'Real-Time Price Updates', desc: 'Change prices or 86 out-of-stock items instantly across all screens.' },
      { title: 'Flexible Modifiers', desc: 'Create mandatory or optional modifier groups (cooking temps, dressing choices, add-ons).' },
      { title: 'Combo & Bundle Builder', desc: 'Package meals with smart price rules to drive higher average check sizes.' },
      { title: 'Direct Recipe Linkage', desc: 'Connect menu dishes directly to raw inventory ingredients for automatic deduction.' }
    ],
    features: [
      'Drag-and-drop category and item sorting for fast cashier navigation',
      'Sold-by-weight item configuration (kg, g, lb) with tare support and primary/multi-pack item barcodes',
      'AI Menu Description Writer: Generate appetizing dish descriptions directly inside Add/Edit Item in your selected language',
      'Built-in Barcode Label Studio for printing thermal (40×30mm to 100×50mm), ZPL, and Bluetooth item labels',
      'Allergen declarations and high-resolution photo uploads for QR menus',
      'Time-based menu scheduling (Breakfast, Lunch, Dinner, Happy Hour)',
      'Branch-wise catalog overrides for regional availability'
    ],
    faqs: [
      { question: 'How quickly do menu updates appear on QR menus?', answer: 'Menu changes sync instantly. As soon as you save an item or price update in your manager dashboard, guests scanning the QR code see the new information immediately.' },
      { question: 'Can I temporarily disable (86) an item if ingredients run out?', answer: 'Yes. A single toggle 86s an item across POS and QR menus, preventing orders for dishes that the kitchen cannot fulfill.' },
      { question: 'Can I configure nested modifiers and mandatory cooking choices?', answer: 'Yes. You can build nested modifier sets with mandatory selections (such as meat temperature or bread choice) and optional paid add-ons (extra cheese, bacon, avocado) with minimum/maximum pick limits.' },
      { question: 'Does SavoryOps support scheduled daypart menus like Breakfast, Lunch, and Happy Hour?', answer: 'Yes. Menus can be scheduled to activate and deactivate automatically by time and day of week, seamlessly transitioning between breakfast, lunch, happy hour, and dinner offerings without manual intervention.' },
      { question: 'Can I customize combo meals with bundled pricing rules?', answer: 'Absolutely. You can bundle mains, sides, and beverages into combo meals with fixed package pricing or dynamic upgrade surcharges to increase average order values.' }
    ],
    ctaText: 'Start Free 14-Day Trial',
    ctaLink: '/signup'
  },
  'qr-code-scanning': {
    id: 'qr-code-scanning',
    badge: 'Contactless Dining',
    title: 'Contactless QR Code Menu & Table Ordering',
    metaTitle: 'Contactless QR Code Ordering & Digital Menu System | SavoryOps',
    metaDescription: 'Empower guests to view menus, order from tables, and pay from their smartphones with SavoryOps contactless QR system. Faster table turns and higher check averages.',
    primaryKeyword: 'Contactless QR Menu System',
    secondaryKeywords: ['scan qr code restaurant ordering', 'qr code scan for real-time restaurant service', 'contactless table ordering'],
    h1: 'Contactless QR Code Menu & Mobile Table Ordering',
    subtitle: 'Accelerate table turns, increase tips, and boost check averages by up to 20% with interactive smartphone digital menus.',
    overview: 'Guests expect modern, frictionless dining. SavoryOps generates table-specific dynamic QR codes that allow patrons to browse multimedia menus with dietary filters, place orders directly to the kitchen, and pay securely from their phones with zero app downloads required.',
    benefits: [
      { title: 'Faster Table Turns', desc: 'Guests order drinks and appetizers immediately upon seating without waiting for servers.' },
      { title: 'Higher Check Averages', desc: 'Vivid photos and automated add-on prompts increase upsell conversion by up to 20%.' },
      { title: 'Zero App Downloads', desc: 'Opens instantly in any mobile browser (Safari, Chrome) upon camera scan.' },
      { title: 'Server Efficiency', desc: 'Waitstaff focus on hospitality and food delivery instead of taking repetitive orders.' }
    ],
    features: [
      'Table-specific encrypted QR code generator with printable high-resolution templates',
      'Direct order routing from smartphone to menu-assigned kitchen KOT and bar BOT stations',
      'Table-Side Call Waiter Assistance Modal: 5 instant service triggers (General Assistance, Water Refill, Bring Bill, Cutlery & Napkins, Clean Table) with 60-second anti-spam cooldown',
      'Add More Items directly into open dine-in orders from the guest Order Details view without starting a duplicate check',
      'Timezone-aware operating hours & after-hours ordering rule enforcement',
      'Real-time item 86-ing so guests never order unavailable dishes'
    ],
    faqs: [
      { question: 'Do customers need to download an app to scan the QR code?', answer: 'No. The SavoryOps QR menu runs as a progressive web experience that opens instantly in any mobile browser.' },
      { question: 'Can table QR orders go directly to the kitchen KDS?', answer: 'Yes. Depending on your preference, QR orders can route directly to the kitchen or require quick server approval before firing.' },
      { question: 'Can guests pay their bill directly through the QR code menu?', answer: 'Yes. Guests can view their real-time live tab, select tip amounts, and settle payment directly from their mobile screen using Apple Pay, Google Pay, or credit/debit cards.' },
      { question: 'How do QR digital menus increase average spend per customer?', answer: 'High-resolution dish imagery, mouth-watering descriptions, and automated pairing prompts (like suggesting wine or dessert) typically boost average customer check sizes by 15% to 22%.' },
      { question: 'Are table QR codes secure against fraudulent off-premise ordering?', answer: 'Yes. SavoryOps utilizes dynamic session security and optional geofencing/Wi-Fi verification so that only diners physically seated at the table can place orders.' }
    ],
    ctaText: 'Start Free 14-Day Trial',
    ctaLink: '/signup'
  },
  'advanced-reports': {
    id: 'advanced-reports',
    badge: 'Actionable Intelligence',
    title: 'Advanced Restaurant Reports & Financial Analytics (40+ Reports)',
    metaTitle: 'Restaurant Analytics & POS Reports Software (40+ Reports) | SavoryOps',
    metaDescription: 'Make data-driven decisions with 40+ SavoryOps restaurant reports. Track daily sales, coupon usage, loyalty, gift card liability, cashback wallets, gateway transactions, and food cost variance.',
    primaryKeyword: 'Restaurant POS Reports',
    secondaryKeywords: [
      'restaurant pos reports',
      'restaurant analytics software',
      'advanced reporting system',
      'restaurant operations report',
      'food cost variance report',
      'accounts payable aging report',
      'restaurant asset valuation report'
    ],
    h1: 'Advanced Restaurant Reporting & Business Intelligence (40+ Reports)',
    subtitle: 'Transform dining room transactions, kitchen operations, inventory consumption, marketing promotions, and capital assets into actionable profit strategies across 40+ reports.',
    overview: 'Restaurant profitability hinges on mastering your prime costs: food, beverage, labor, promotions, and capital equipment. SavoryOps provides 40+ deep operational and financial reports in the Owner Panel Report Hub—covering Sales & Financial, Menu & Operations, Dining & Guests, Inventory & Stock, Marketing (Coupon Usage, Membership, Loyalty, Gift Card Liability, Cashback Wallet), Gateway Transactions, and Asset Management.',
    benefits: [
      { title: '40+ Enterprise Operational Reports', desc: 'Centralized Report Hub covering Sales & Financial, Menu & Operations, Dining & Guests, Marketing & Loyalty, Inventory & Stock, and Asset Management.' },
      { title: 'Executive Profit & Loss & AP Aging', desc: 'Instant P&L calculations comparing gross dining sales with COGS and overhead, plus aging breakdowns of accounts payable (0-30, 31-60, 61-90, 90+ days).' },
      { title: 'Void & Order Cancellation Audits', desc: 'Eliminate internal leakage and cashier theft with itemized cancellation reasons, lost revenue calculations, and refund tracking.' },
      { title: 'Delivery Fleet & Driver Analytics', desc: 'Monitor driver transit times from kitchen pass to doorstep, track on-time delivery rates, and optimize courier turnaround.' },
      { title: 'Table Reservation & Seating Intelligence', desc: 'Track booking fulfillment, reduce costly no-shows, analyze party size averages, and optimize meal session table yield.' },
      { title: 'Food Cost Variance & Menu Engineering', desc: 'Identify recipe leakage by comparing theoretical vs. actual ingredient consumption, alongside BCG-matrix item classification (Stars, Plowhorses, Puzzles, Dogs).' },
      { title: 'Supplier Spend & Procurement Audits', desc: 'Deep analytics into vendor purchase orders, price fluctuation tracking, and complete supplier statements of account.' },
      { title: 'Stock Balance, Movement & Low Stock Alerts', desc: 'Real-time stock valuation, stock ledger movement history, and automated low-stock reorder thresholds to prevent stockouts.' },
      { title: 'Asset Valuation & Maintenance Audit', desc: 'Track physical equipment net book value, preventative maintenance repair expenses, and inter-branch equipment transfer logs.' }
    ],
    features: [
      'Sales & Financial Reports: Gross & Net Revenue, Day Close & Register Shift Z-Reports (opening float, cash-in/cash-out, expected vs counted cash, discrepancy audits), Gateway Transactions Report, Coupon Usage Report, Membership Report, Gift Card Liability Report, Cashback Wallet Report, Branch-wise comparative sales, Date-wise trends, Tax compliance, Payment Mode tender split, Additional Charges breakdown, Profit & Loss (P&L), Expense & Income, Accounts Payable (AP) Aging Report, Supplier Spend Analysis, and Order Cancellation & Void Report.',
      'Menu & Operations Reports: Item-Wise sales velocity, Category contribution analysis, Menu Engineering Matrix (Stars, Plowhorses, Puzzles, Dogs), Food Cost Variance Analysis (Ideal vs Actual), Wastage & Loss tracking, Hourly Sales Rush heatmaps, and Kitchen Speed prep times.',
      'Dining & Guests Reports: Dynamic Table Utilization & Turnover (7-Day × 16-Hour Peak Occupancy Heatmap, Lunch vs. Dinner dwell benchmarking, Party Size Seating Duration 1–2 / 3–4 / 5–6 / 7+ Pax), Loyalty & Rewards Ledger Report, Customer Visit Frequency, Order Type distribution (Dine-In, Takeaway, Delivery, QR), Delivery Driver Performance Report, Table Reservation Analytics, Staff Sales & Tip Performance, and Guest Reviews & Feedback.',
      'Inventory & Stock Reports: Stock Balance valuation, Stock Ledger movement audit trails, Low Stock & Reorder Alert reports, ingredient consumption variance, and culinary shrinkage audits.',
      'Asset Management Reports: Asset Valuation & Depreciation report, Asset Maintenance & Service Logs report, and Inter-Branch Asset Transfer audit report.',
      'Custom Multi-Branch & Fiscal Year Filters: Filter by Branch, Fiscal Year, Day, Week, Month, Quarter, or custom date ranges with side-by-side comparative growth metrics.',
      'Multi-Format Exports: 1-click export of any report to Excel, CSV, or formatted presentation-ready PDF summaries.'
    ],
    faqs: [
      { question: 'What reports are included in the SavoryOps Report Hub?', answer: 'The SavoryOps Report Hub provides 40+ specialized reports across Sales & Financial (Revenue, Day Close, Register Shift Z-Reports, Branch-wise, Date-wise, Tax-wise, Payment Mode, Gateway Transactions, Additional Charges, Coupon Usage, Membership, Gift Card Liability, Cashback Wallet, Profit & Loss, Expense & Income, AP Aging, Supplier Spend, Order Cancellation & Voids); Menu & Operations (Item-wise, Category-wise, Menu Engineering Matrix, Food Cost Variance, Wastage Loss, Hourly Rush, Kitchen Speed); Dining & Guests (Table Utilization, Loyalty & Rewards Ledger, Customer Frequency, Order Type, Driver Performance, Reservation Analytics, Staff Performance, Reviews); Inventory & Stock (Stock Balance, Stock Ledger Movement, Low Stock & Reorder Alerts); and Asset Management (Asset Valuation, Asset Maintenance, Asset Transfer).' },
      { question: 'How does the Order Cancellation & Void Report prevent front-of-house revenue leakage?', answer: 'The Order Cancellation Report captures every cancelled order, voided bill, and customer refund alongside timestamped cashier authorization notes and specific reason codes (e.g. kitchen delay, item 86-ed, customer mind change), identifying suspicious patterns before they drain your revenue.' },
      { question: 'What insights does the Delivery Driver Performance Report deliver?', answer: 'It benchmarks delivery fleet efficiency by tracking dispatch-to-door transit minutes, active couriers, completed deliveries, and on-time percentages per driver so you can optimize delivery radiuses and courier scheduling.' },
      { question: 'How does Table Reservation Analytics help optimize dining room turnover?', answer: 'Reservation Analytics tracks booking fulfillment rates, no-show trends, cancellation percentages, average party sizes, and peak shift distribution across dining areas, helping operators set intelligent overbooking thresholds and eliminate empty tables.' },
      { question: 'What is the Food Cost Variance Report and how does it prevent kitchen leakage?', answer: 'The Food Cost Variance Report compares the theoretical cost of ingredients that should have been used based on POS recipe Bill of Materials (BOM) against the actual physical inventory consumed. Discrepancies immediately highlight over-portioning, unrecorded culinary burns, staff snacking, or theft.' },
      { question: 'How does the Accounts Payable (AP) Aging Report help manage cash flow?', answer: 'The AP Aging Report categorizes outstanding vendor invoices into aging buckets (Current, 1-30 days, 31-60 days, 61-90 days, 90+ days). This allows restaurant operators to forecast supplier obligations, prioritize critical vendor payments, and avoid late payment penalties.' },
      { question: 'What insights does the Asset Valuation Report provide?', answer: 'The Asset Valuation Report summarizes total physical capital equipment across all restaurant branches, calculating initial purchase costs, accumulated depreciation, current net book value, and an active vs. under-maintenance equipment valuation breakdown.' },
      { question: 'Can I export reports for my accountant or tax auditor?', answer: 'Yes. All SavoryOps financial, sales, tax, inventory, and asset reports export cleanly to Excel, CSV, and formatted PDF summaries with one click.' },
      { question: 'Can I compare sales and inventory performance between multiple restaurant branches?', answer: 'Yes. The Branch-Wise and consolidated reports give multi-location operators side-by-side comparisons of gross revenue, average check sizes, order counts, stock valuation, and equipment assets across all outlets.' }
    ],
    ctaText: 'Explore All 40+ Reports',
    ctaLink: '/features'
  },
  'order-cancellation-report': {
    id: 'order-cancellation-report',
    badge: 'Revenue Protection & Void Audits',
    title: 'Restaurant Order Cancellation & Void Audit Report',
    metaTitle: 'Order Cancellation & Void Audit Report for Restaurants | SavoryOps',
    metaDescription: 'Audit cancelled orders, voided receipts, and lost revenue with SavoryOps. Track cancellation reasons, monitor refund amounts, and prevent cashier fraud.',
    primaryKeyword: 'Restaurant Order Cancellation Report',
    secondaryKeywords: [
      'restaurant order cancellation report',
      'pos void report',
      'restaurant lost revenue tracking',
      'void audit report',
      'cashier cancellation log',
      'restaurant refund audit'
    ],
    h1: 'Restaurant Order Cancellation, Void & Refund Audit Intelligence',
    subtitle: 'Identify revenue leakage, prevent front-of-house fraud, audit voided checks, and analyze cancellation reasons across cashiers and branches.',
    overview: 'Uncontrolled order cancellations and undocumented cashier voids represent one of the most insidious sources of revenue leakage and internal theft in food service. The SavoryOps Order Cancellation Report gives restaurant owners complete transparency over every aborted transaction. Drill down into total lost revenue, voided tickets, refund amounts, specific cancellation reason codes (such as customer change of mind, delayed kitchen preparation, order entry mistake, or 86-ed inventory items), and the specific cashier or manager who authorized the action.',
    benefits: [
      { title: 'Zero Unaudited Voids', desc: 'Track every cancelled ticket with timestamped cashier signatures, void notes, and authorization levels.' },
      { title: 'Quantify Lost Revenue', desc: 'Measure the precise financial impact of abandoned checks and kitchen cancellations on your bottom line.' },
      { title: 'Root Cause Analytics', desc: 'Categorize cancellations by operational bottlenecks: kitchen delays, out-of-stock dishes, or ordering mistakes.' },
      { title: 'Refund Audit Trail', desc: 'Reconcile refunded customer payments across credit cards, UPI, and cash to ensure clean drawer balances.' }
    ],
    features: [
      'Real-Time Void & Cancellation KPIs: Live counters for Total Orders, Cancelled Count, Cancellation Rate %, Lost Revenue, Refunded Amount, and Voided Amount.',
      'Itemized Cancellation Auditing: View order numbers, order types (Dine-In, Takeaway, Delivery), item lists, timestamps, and customer details.',
      'Reason Code Attribution: Granular categorization of cancellation causes to distinguish guest mind-change from kitchen preparation bottlenecks or inventory outages.',
      'Employee Accountability Logs: Pinpoint which staff member entered, modified, or authorized the cancellation or refund to prevent unauthorized drawer adjustments.',
      'Multi-Branch & Fiscal Year Comparison: Compare cancellation rates and leakage percentages between branches to identify training or kitchen workflow deficiencies.',
      'Exportable Audit Reports: Export full void logs to Excel, CSV, or PDF for weekly management reviews and loss prevention auditing.'
    ],
    faqs: [
      { question: 'Why is tracking order cancellations critical for restaurant operations?', answer: 'Without strict cancellation tracking, dish voids can easily be used to conceal unauthorized cash transactions or waste caused by kitchen timing issues. Tracking cancellations pinpoints whether lost revenue stems from kitchen delays, 86-ed ingredients, or cashier input errors.' },
      { question: 'Does the report differentiate between voids before prep and refunds after prep?', answer: 'Yes. SavoryOps records both item voids before kitchen preparation and post-prep order cancellations, tracking refunded customer sums and wasted ingredient costs separately.' },
      { question: 'Can restaurant owners filter cancellations by branch and date range?', answer: 'Yes. You can isolate cancellations by branch, custom date ranges, meal shift, or specific fiscal year to benchmark cashier accountability.' }
    ],
    ctaText: 'Audit Your Order Voids',
    ctaLink: '/signup'
  },
  'driver-performance-report': {
    id: 'driver-performance-report',
    badge: 'Delivery Fleet Efficiency',
    title: 'Restaurant Delivery Driver Performance & Fleet Analytics',
    metaTitle: 'Delivery Driver Performance Report & Fleet Analytics | SavoryOps',
    metaDescription: 'Optimize restaurant food delivery with SavoryOps Driver Performance Report. Track dispatch-to-door transit times, on-time delivery rates, and driver completion stats.',
    primaryKeyword: 'Restaurant Delivery Driver Performance Report',
    secondaryKeywords: [
      'restaurant delivery driver report',
      'food delivery fleet analytics',
      'delivery transit time report',
      'driver on-time delivery rate',
      'restaurant fleet tracking software'
    ],
    h1: 'Delivery Driver Performance & Doorstep Fleet Intelligence',
    subtitle: 'Accelerate food delivery turnaround, benchmark driver transit speed, eliminate dispatch bottlenecks, and guarantee hot, on-time customer deliveries.',
    overview: 'In off-premise dining and fast food delivery, speed and reliability define customer retention. The SavoryOps Delivery Driver Performance Report provides comprehensive visibility into your in-house delivery fleet and courier logistics. Monitor total dispatched deliveries, completed drop-offs, transit duration from kitchen handoff to customer doorstep, fleet average transit minutes, on-time delivery percentages, and individual driver productivity benchmarks.',
    benefits: [
      { title: 'Dispatch-to-Door Speed', desc: 'Measure exact transit minutes per driver to eliminate bottlenecks between kitchen pass and customer arrival.' },
      { title: 'On-Time Fulfillment Benchmarks', desc: 'Track driver delivery completion rates and ensure orders arrive within promised delivery timeframes.' },
      { title: 'Driver Volume & Productivity', desc: 'Identify your most productive delivery personnel based on completed trips, order values, and customer reviews.' },
      { title: 'Fleet Accountability', desc: 'Maintain complete delivery histories with assigned driver names, phone contacts, vehicle details, and delivery statuses.' }
    ],
    features: [
      'Fleet Executive KPIs: Live fleet metrics including Total Delivery Orders, Fulfilled Deliveries, Active Drivers Count, Fleet Avg Transit Minutes, and On-Time Delivery Rate %.',
      'Dual Tab Drilldowns: Switch seamlessly between Driver Summary view (trips, transit speed, on-time rate) and Individual Orders view (order ID, address, dispatch time, delivery time).',
      'Transit Time Auditing: Calculate real-world transit minutes from the moment food leaves the kitchen dispatch counter to the customer handoff.',
      'Driver Contact & Vehicle Profiles: Quick reference for driver phone numbers, active status, and delivery vehicle types (bike, scooter, car).',
      'Branch Delivery Comparison: Compare delivery performance and transit times across different restaurant branches and delivery radiuses.',
      'Instant Data Exports: Download driver performance tables to CSV or Excel for payroll tip calculations and driver performance incentives.'
    ],
    faqs: [
      { question: 'How does SavoryOps calculate driver transit time?', answer: 'Transit time is measured from the instant an order is marked as Dispatched / Out for Delivery until the driver marks the order as Delivered at the customer location.' },
      { question: 'Can I track on-time delivery rates for individual drivers?', answer: 'Yes. SavoryOps calculates individual and fleet-wide on-time delivery percentages based on your restaurant\'s target delivery SLA.' },
      { question: 'Does this report support in-house delivery staff and third-party couriers?', answer: 'Yes. You can manage internal delivery staff profiles as well as freelance or third-party delivery partners assigned through the SavoryOps POS terminal.' }
    ],
    ctaText: 'Optimize Delivery Fleet',
    ctaLink: '/signup'
  },
  'reservation-analytics-report': {
    id: 'reservation-analytics-report',
    badge: 'Capacity & Seating Yield',
    title: 'Restaurant Table Reservation Analytics & Guest Booking Intelligence',
    metaTitle: 'Restaurant Reservation Analytics & Booking Intelligence | SavoryOps',
    metaDescription: 'Maximize dining room seating capacity with SavoryOps Reservation Analytics. Track fulfillment rates, no-show trends, party sizes, and peak meal sessions.',
    primaryKeyword: 'Restaurant Reservation Analytics Report',
    secondaryKeywords: [
      'restaurant reservation analytics report',
      'table booking report',
      'restaurant no-show rate tracking',
      'dining room capacity analytics',
      'restaurant seating utilization report'
    ],
    h1: 'Restaurant Table Reservation & Guest Booking Intelligence',
    subtitle: 'Eliminate costly no-shows, optimize table turnover yield, forecast dining room capacity, and analyze guest party sizes across lunch and dinner shifts.',
    overview: 'Empty reserved tables and unexpected guest no-shows directly eat into restaurant prime margins. The SavoryOps Table Reservation Analytics Report delivers data-backed intelligence on advance dining reservations, guest booking cadence, fulfillment ratios, no-show rates, party size averages, and dining area preferences. Equip your host stand and management team with the insights needed to implement optimal overbooking buffers, minimize waitlist churn, and maximize cover revenue during peak dinner services.',
    benefits: [
      { title: 'Drastically Reduce No-Shows', desc: 'Identify no-show patterns and cancellation trends to fine-tune booking confirmation reminders and deposit rules.' },
      { title: 'Maximize Table Seating Yield', desc: 'Match customer party sizes with optimal 2-top, 4-top, and banquet tables to prevent seat spoilage.' },
      { title: 'Shift & Meal Session Demand', desc: 'Analyze reservation concentration across lunch, dinner, and late-night seatings for balanced kitchen prep.' },
      { title: 'Dining Area Preference Trends', desc: 'Understand guest demand for patio, main dining hall, private dining, or rooftop seating zones.' }
    ],
    features: [
      'Reservation Performance KPIs: Live metrics for Total Reservations, Fulfilled Count, Fulfillment Rate %, No-Show Count & Rate %, and Cancellation Rate %.',
      'Guest Headcount & Party Size Metrics: Track total guests booked, average party size per reservation, and high-cover VIP bookings.',
      'Meal Session Breakdown: Visual distribution of bookings between Lunch and Dinner shifts to optimize front-of-house server scheduling.',
      'Dining Area Utilization: Analyze reservation demand by dining room section (e.g. Indoor AC, Patio, Rooftop, Private Dining Room).',
      'Chronological Booking Log: Comprehensive audit trail displaying reservation date, time, guest contact info, assigned table, and final status (Fulfilled, No-Show, Cancelled).',
      'One-Click Reporting Exports: Export reservation histories and guest attendance logs to CSV, Excel, or PDF for guest CRM analysis.'
    ],
    faqs: [
      { question: 'How does the Reservation Analytics Report help reduce dining room no-shows?', answer: 'By tracking your historical no-show percentage by day of week and meal session, you can determine when to introduce deposit requirements, phone confirmations, or SMS reminders to protect seating revenue.' },
      { question: 'Can I see which dining areas and tables have the highest booking demand?', answer: 'Yes. The Area Breakdown section details reservation fulfillment and popularity across Indoor, Outdoor/Patio, Rooftop, and Private Banquet zones.' },
      { question: 'Does this report integrate directly with the SavoryOps visual floor plan?', answer: 'Yes. When guests arrive and are seated via the SavoryOps visual table layout, the reservation status automatically updates to Fulfilled in real time.' }
    ],
    ctaText: 'Maximize Seating Capacity',
    ctaLink: '/signup'
  },
  'business-analytics': {
    id: 'business-analytics',
    badge: 'Growth Strategy',
    title: 'Restaurant Business Intelligence & Growth Analytics',
    metaTitle: 'Restaurant Business Intelligence & Growth Analytics | SavoryOps',
    metaDescription: 'Leverage predictive dining intelligence to forecast demand, reduce table wait times, and engineer high-margin menus with SavoryOps BI.',
    primaryKeyword: 'Restaurant Business Intelligence Software',
    secondaryKeywords: ['restaurant business intelligence & analytics software', 'multi location restaurant analytics', 'restaurant pos analytics'],
    h1: 'Executive Restaurant Business Intelligence & Analytics',
    subtitle: 'Uncover hidden profit levers, forecast dining room demand, and drive guest lifetime value with modern restaurant BI tools.',
    overview: 'SavoryOps Business Analytics looks beyond basic cash register receipts to deliver strategic insights. Understand customer re-visit frequency, average check sizes by dining party, server upselling performance, and seasonal menu trends.',
    benefits: [
      { title: 'Demand Forecasting', desc: 'Anticipate weekly customer volume and inventory requirements based on historical trends.' },
      { title: 'Customer Lifetime Value', desc: 'Track guest visit frequency, favorite dishes, and response to discount promotions.' },
      { title: 'Server Sales Benchmarks', desc: 'Identify your top-performing servers and incentivize high-margin beverage sales.' },
      { title: 'Waste Reduction Insights', desc: 'Discover which preparation batches generate the highest kitchen scrap.' }
    ],
    features: [
      'Interactive executive dashboards with visual revenue, margin, and guest charts',
      'Menu engineering quadrant (Stars, Plowhorses, Puzzles, Dogs)',
      'Average ticket size and guest spend tracking across lunch and dinner shifts',
      'Multi-branch consolidated financial benchmarking'
    ],
    faqs: [
      { question: 'What is the difference between reporting and business analytics?', answer: 'Reporting tells you what happened (e.g. $5,000 in sales yesterday). Business analytics tells you why it happened and what to do next (e.g. promoting high-margin appetizers during 6-8 PM dinner rush).' },
      { question: 'How does the BCG menu engineering matrix work in SavoryOps?', answer: 'The menu engineering matrix classifies your dishes into four quadrants: Stars (high profit, high popularity), Plowhorses (low profit, high popularity), Puzzles (high profit, low popularity), and Dogs (low profit, low popularity) to guide pricing and menu redesign.' },
      { question: 'Can SavoryOps forecast upcoming customer demand and inventory needs?', answer: 'Yes. By analyzing historical sales velocity, day-of-week trends, and seasonality, SavoryOps generates predictive demand curves to assist in smarter food prep and staff scheduling.' },
      { question: 'Can I measure customer visit frequency and dining retention rates?', answer: 'Yes. SavoryOps tracks repeat guest dining habits, average spend per party, and customer lifetime value (LTV) when paired with digital loyalty or customer phone receipts.' },
      { question: 'Does the analytics platform benchmark performance across different branch outlets?', answer: 'Yes. Multi-location operators can compare store-by-store sales velocity, prime cost ratios, and average table turn times side-by-side to identify top operational benchmarks.' }
    ],
    ctaText: 'Start Free 14-Day Trial',
    ctaLink: '/signup'
  },
  'custom-subdomain': {
    id: 'custom-subdomain',
    badge: 'Custom Branding',
    title: 'Custom Branded Subdomains for Restaurants',
    metaTitle: 'Custom Subdomain & Branded Portals | SavoryOps',
    metaDescription: 'Provide staff and managers with a secure, branded restaurant login portal on your custom subdomain with SavoryOps.',
    primaryKeyword: 'Custom Subdomain Restaurant Software',
    secondaryKeywords: ['custom subdomain', 'isolated tenant infrastructure', 'restaurant management pos'],
    h1: 'Custom Branded Subdomains for Your Restaurant Entity',
    subtitle: 'Elevate your brand presence with personalized URLs (e.g., yourrestaurant.savoryops.com) for management and staff access.',
    overview: 'Give your restaurant operation a professional corporate identity. SavoryOps provisions isolated subdomains for your business account, allowing team members and franchise partners to log in through your customized portal.',
    benefits: [
      { title: 'Professional Identity', desc: 'Staff log in to your dedicated brand URL rather than a generic portal.' },
      { title: 'Enhanced Security', desc: 'Tenant-level URL routing ensures strict separation of credentials and store data.' },
      { title: 'Custom Branding', desc: 'Display your restaurant logo and color palette on the authentication screen.' },
      { title: 'Seamless Multi-Branch Nav', desc: 'Switch between branch profiles under one corporate umbrella.' }
    ],
    features: [
      'Instant subdomain allocation upon registration',
      'Custom logo and branding customization',
      'HTTPS SSL encryption on all subdomains',
      'Role-based staff authentication'
    ],
    faqs: [
      { question: 'Can I choose my own subdomain name?', answer: 'Yes! When creating your SavoryOps account, you can select any available business handle.' },
      { question: 'Is SSL encryption included on my custom restaurant subdomain?', answer: 'Yes. Every custom subdomain automatically comes provisioned with free, dedicated SSL/TLS encryption ensuring bank-grade protection for customer transactions and staff logins.' },
      { question: 'Can I display my restaurant brand logo and color scheme on the portal?', answer: 'Yes. Your custom subdomain features custom branding, displaying your logo, corporate colors, and welcome messaging across staff login screens and customer portals.' },
      { question: 'Can we map our own custom root domain (e.g. pos.yourbrand.com)?', answer: 'Yes. Enterprise accounts can easily map their own custom domain or subdomain via standard CNAME DNS configuration with automated SSL certificate provisioning.' },
      { question: 'How does a dedicated subdomain enhance security for restaurant groups?', answer: 'By isolating your restaurant\'s administrative routing and authentication endpoints, a dedicated subdomain mitigates cross-site scripting risks and shields your operations against brute-force attacks.' }
    ],
    ctaText: 'Start Free 14-Day Trial',
    ctaLink: '/signup'
  },
  'branch-staff-management': {
    id: 'branch-staff-management',
    badge: 'Workforce Control',
    title: 'Branch-Wise Staff Scheduling & Permissions',
    metaTitle: 'Restaurant Staff Management & Shift Scheduling Software | SavoryOps',
    metaDescription: 'Manage restaurant staff by branch with SavoryOps. Role-based permissions, shift scheduling, clock-in tracking, and tip pooling.',
    primaryKeyword: 'Restaurant Staff Management Software',
    secondaryKeywords: ['branch staff', 'staff branch', 'staff and branch', 'restaurant employee scheduling'],
    h1: 'Branch-Wise Restaurant Staff & Role Management Software',
    subtitle: 'Streamline team scheduling, enforce granular POS permissions, track shift attendance, and automate tip distributions.',
    overview: 'Managing restaurant employees across different outlets requires clear permissions and reliable shift tracking. SavoryOps allows brand owners to assign custom roles (Manager, Head Chef, Line Cook, Cashier, Waiter, Delivery Driver) with precise access boundaries.',
    benefits: [
      { title: 'Prevent Theft & Collusion', desc: 'Restrict bill voiding, discounts, and cash drawer access to authorized managers.' },
      { title: 'Shift Clock-In & Out', desc: 'Track employee attendance and hours worked per branch with digital PIN verification.' },
      { title: 'Automated Tip Pooling', desc: 'Distribute server tips transparently based on hours worked or custom shift ratios.' },
      { title: 'Branch Scoping', desc: 'Ensure staff only view records and orders relevant to their assigned branch location.' }
    ],
    features: [
      'Role-based access control (RBAC) with granular security permissions',
      'PIN-based POS terminal authentication for fast staff switching',
      'Individual sales performance and tip distribution tracking',
      'Audit log of cashier register opens, cash drops, and shift end reconciliations'
    ],
    faqs: [
      { question: 'Can managers approve discounts while restricting cashiers?', answer: 'Yes. SavoryOps features granular permission toggles for discounts, refunds, void KOTs, and register reconciliations.' },
      { question: 'How does PIN-based terminal switching work during fast rushes?', answer: 'Servers and bartenders can quickly log in and out using 4-digit security PINs or magnetic swipe cards in under 1 second, ensuring order entries are accurately tied to individual staff members.' },
      { question: 'Does SavoryOps calculate overtime and shift attendance hours?', answer: 'Yes. The digital time-clock records exact employee clock-in and clock-out timestamps, tracks break times, and flags overtime hours for seamless payroll export.' },
      { question: 'How does automated tip pooling work across front and back-of-house teams?', answer: 'SavoryOps automates tip pooling calculations based on hours worked, custom point systems, or sales percentages, eliminating end-of-night manual math and tip disputes.' },
      { question: 'Can staff members work across multiple branch locations with one profile?', answer: 'Yes. Multi-unit operators can grant cross-branch roaming privileges to floating managers or experienced servers while keeping shift hours and labor costs allocated to the correct store.' }
    ],
    ctaText: 'Start Free 14-Day Trial',
    ctaLink: '/signup'
  },
  'smart-dashboard': {
    id: 'smart-dashboard',
    badge: 'Operational Cockpit',
    title: 'Smart Restaurant Operational Dashboard',
    metaTitle: 'Smart Restaurant Management Dashboard | SavoryOps',
    metaDescription: 'View real-time table status, open tabs, kitchen velocity, and net sales on the SavoryOps smart restaurant dashboard.',
    primaryKeyword: 'Smart Restaurant Dashboard',
    secondaryKeywords: ['smart dashboard', 'storeops dashboard', 'restaurant ops'],
    h1: 'Intelligent Real-Time Restaurant Management Dashboard',
    subtitle: 'Your dining room, kitchen line, and cash register synchronized in one high-velocity command cockpit.',
    overview: 'Restaurant managers do not have time to dig through complex menus during rush service. The SavoryOps Smart Dashboard displays live operational pulses: active table occupancy, pending kitchen tickets, low-stock inventory alerts, and real-time revenue counters.',
    benefits: [
      { title: 'Live Dining Room Pulse', desc: 'See how many tables are occupied, seated, or awaiting checkout.' },
      { title: 'Kitchen Alert Center', desc: 'Identify overdue kitchen orders immediately with flashing visual indicators.' },
      { title: 'Daily Revenue Counter', desc: 'Track hourly sales volume against previous week benchmarks.' },
      { title: 'Quick Action Shortcuts', desc: 'Fire tickets, settle tables, or 86 menu items in two clicks.' }
    ],
    features: [
      'Real-time WebSocket data updates with zero browser refreshes',
      'Customizable widget cards for sales, tables, inventory, and staff',
      'Low inventory stock warnings triggered automatically',
      'Responsive design accessible on tablets, desktop monitors, and phones'
    ],
    faqs: [
      { question: 'Does the dashboard update in real time?', answer: 'Yes. As cashiers punch orders or line cooks bump tickets, the smart dashboard updates instantaneously.' },
      { question: 'Can I customize the dashboard widgets to prioritize metrics I care about?', answer: 'Yes. Managers can rearrange, pin, or collapse metric widgets such as live sales counters, table occupancy percentages, kitchen prep timers, and low-stock ingredient alerts.' },
      { question: 'Does the dashboard trigger alerts when kitchen orders take too long?', answer: 'Yes. The dashboard features customizable color-coded visual alerts that flag tables and tickets when kitchen prep exceeds your target service thresholds (e.g. 15 or 20 minutes).' },
      { question: 'Can I monitor multiple store locations from the dashboard simultaneously?', answer: 'Yes. Multi-branch operators can toggle between individual branch views or view a real-time aggregate feed of all active restaurant outlets.' },
      { question: 'Is the smart dashboard accessible on mobile smartphones?', answer: 'Yes. The dashboard is fully responsive and optimized for touchscreens, desktop monitors, tablets, and smartphones, letting you supervise service from anywhere.' }
    ],
    ctaText: 'Start Free 14-Day Trial',
    ctaLink: '/signup'
  },
  'digital-invoice-download': {
    id: 'digital-invoice-download',
    badge: 'Paperless Billing & Archiving',
    title: 'Digital Invoice Download, SMS Receipts & Cloud Tax Archives',
    metaTitle: 'Digital Invoice Storage & Receipt Download Software | SavoryOps',
    metaDescription: 'Generate digital PDF invoices, SMS receipts, and paperless tax archives with SavoryOps. Reduce thermal paper costs and streamline audit compliance.',
    primaryKeyword: 'Digital Invoice Storage Restaurant',
    secondaryKeywords: [
      'digital invoice storage',
      'digital invoice download',
      'restaurant receipt generator',
      'paperless restaurant billing',
      'sms digital receipt restaurant',
      'restaurant tax invoice download'
    ],
    h1: 'Paperless Digital Invoice Storage & Customer Receipts System',
    subtitle: 'Save paper costs, accelerate guest checkout, and store compliance-ready tax invoices in secure, searchable digital archives.',
    overview: 'Paper thermal receipts fade over time, create clutter, and cost busy restaurants hundreds of dollars in paper rolls every year. SavoryOps generates crisp, professional digital invoices that guests can view directly on their smartphones or download as itemized PDFs, while maintaining a permanent cloud audit archive organized fiscal year-wise for your bookkeeper.',
    benefits: [
      { title: 'Substantial Paper Cost Savings', desc: 'Eliminate expensive thermal paper roll reorders while offering modern digital conveniences.' },
      { title: 'Instant Mobile PDF Downloads', desc: 'Guests and corporate diners can download itemized tax invoices with one tap from their smartphones.' },
      { title: 'Permanent Cloud Tax Archives', desc: 'Never lose a receipt; maintain a searchable, permanent digital record of every customer invoice.' },
      { title: 'Custom Restaurant Bill Branding', desc: 'Feature your restaurant logo, Wi-Fi details, tax registration numbers, and social links on every invoice.' },
      { title: 'Instant SMS & Email Receipts', desc: 'Cashiers can dispatch receipts with one tap directly from the POS to the customer phone or email.' },
      { title: 'Corporate Expense Compliance', desc: 'Provide itemized tax breakdowns, payment tender details, and VAT/GST numbers for corporate reimbursements.' }
    ],
    features: [
      'One-click PDF invoice generation with professional corporate layout options',
      'Instant SMS and Email digital receipt dispatch directly from the POS terminal',
      'Compliant tax breakdown itemization (GST, VAT, Sales Tax, Service Charges, and Gratuity)',
      'Historical receipt search by invoice number, table number, server PIN, or guest phone',
      'Dynamic QR code on guest receipts enabling one-tap invoice downloads and reorders',
      'Full compliance with global electronic invoice archiving standards for restaurant audits'
    ],
    faqs: [
      { question: 'Can guests download digital invoices via QR code?', answer: 'Yes. When settling payments via mobile QR, guests can immediately view and download their itemized digital PDF invoice.' },
      { question: 'Are SavoryOps digital invoices legally compliant for business expense tax deductions?', answer: 'Yes. SavoryOps digital invoices contain full legal entity details, registered VAT/GST/Tax IDs, itemized order breakdowns, timestamped transaction IDs, and payment tender summaries accepted by corporate accounting departments.' },
      { question: 'Can cashiers email or SMS digital receipts directly from the POS terminal?', answer: 'Yes. Cashiers can enter the customer phone number or email address with 1 tap to send an instant, paperless receipt via SMS or Email without needing to print thermal paper.' },
      { question: 'How long are historical customer invoices stored in the cloud?', answer: 'SavoryOps stores your digital invoices permanently with continuous encrypted cloud backups, allowing you or your accountant to search and retrieve receipts from any past date or fiscal year.' },
      { question: 'Can we customize the branding, logo, and footer messages on digital invoices?', answer: 'Yes. You can upload your restaurant logo, customize thank-you notes, print Wi-Fi credentials, and link your social media profiles or feedback survey on every digital receipt.' },
      { question: 'Does digital invoicing help our restaurant go green?', answer: 'Absolutely. Transitioning to digital receipts cuts down hundreds of meters of non-recyclable, BPA-coated thermal receipt paper every month, reducing your carbon footprint.' }
    ],
    ctaText: 'Start Free 14-Day Trial',
    ctaLink: '/signup'
  },
  'multiple-currency': {
    id: 'multiple-currency',
    badge: 'International Commerce',
    title: 'Multi-Currency Restaurant POS Transactions',
    metaTitle: 'Multi-Currency Restaurant Billing & POS Software | SavoryOps',
    metaDescription: 'Accept payments in multiple global currencies with SavoryOps multi-currency POS engine. Perfect for hotels, airports, and tourist destinations.',
    primaryKeyword: 'Multi Currency Restaurant POS',
    secondaryKeywords: ['multi currency website', 'how global restaurants manage multi-currency payments', 'multiple currency'],
    h1: 'Multi-Currency Restaurant Billing & POS Software',
    subtitle: 'Serve international travelers, hotel dining rooms, and border venues with multi-currency billing and automated exchange rates.',
    overview: 'Airport restaurants, resort hotels, and international travel hubs cater to patrons from around the world. SavoryOps supports multi-currency billing, displaying menu prices and converting checkout totals accurately according to configured currency exchange rates.',
    benefits: [
      { title: 'Frictionless Tourist Payments', desc: 'Display guest bills in their home currency for complete billing transparency.' },
      { title: 'Configurable Exchange Rates', desc: 'Manage base currency conversion rates with customizable adjustment margins.' },
      { title: 'Unified Base Reporting', desc: 'Consolidate multi-currency transactions into your home reporting currency for accounting.' },
      { title: 'Airport & Hotel Ready', desc: 'Integrate seamlessly into high-traffic international dining hubs.' }
    ],
    features: [
      'Multi-currency payment acceptance at cashier counters',
      'Automated or fixed exchange rate matrix configuration',
      'Receipts printing both local base currency and converted tender',
      'Consolidated P&L reporting in primary corporate currency'
    ],
    faqs: [
      { question: 'Can I accept USD, EUR, and local currency simultaneously?', answer: 'Yes. SavoryOps lets cashiers tender payments in secondary currencies while tracking change in your primary currency.' },
      { question: 'How are currency exchange rates updated in SavoryOps?', answer: 'You can configure automated live currency exchange rate feeds or define manual fixed exchange rates with custom buffer percentages to protect against daily currency volatility.' },
      { question: 'Can receipts show both the foreign payment amount and local base currency?', answer: 'Yes. Dual-currency receipt layouts display the transaction total in both the guest\'s tender currency and the restaurant\'s local base currency alongside the exact exchange rate applied.' },
      { question: 'How are multi-currency transactions consolidated for corporate accounting?', answer: 'All transactions, regardless of tendered foreign currency, are automatically converted and recorded into your primary base reporting currency in the general ledger and financial reports.' },
      { question: 'Is multi-currency POS billing suitable for hotel dining and airport concessions?', answer: 'SavoryOps is ideally architected for international hotels, airport terminals, border towns, and resort destinations catering to international travelers.' }
    ],
    ctaText: 'Start Free 14-Day Trial',
    ctaLink: '/signup'
  },
  'multiple-business': {
    id: 'multiple-business',
    badge: 'Multi-Brand Portfolio',
    title: 'Multi-Business & Brand Portfolio Management',
    metaTitle: 'Multi-Entity & Brand Restaurant Management | SavoryOps',
    metaDescription: 'Manage multiple restaurant brands, concepts, and corporate entities from a single unified login with SavoryOps.',
    primaryKeyword: 'Multiple Business Restaurant Management',
    secondaryKeywords: ['multiple business', 'multi entity restaurant software', 'restaurant group management'],
    h1: 'Multi-Business & Brand Portfolio Management Software',
    subtitle: 'Manage ghost kitchens, restaurant groups, and diverse hospitality concepts from a single unified corporate cockpit.',
    overview: 'Hospitality groups often operate multiple distinct concepts: a fine-dining steakhouse, a fast-casual pizzeria, and a ghost kitchen brand. SavoryOps empowers multi-concept owners to switch between distinct business entities with a single login while maintaining completely separate financial books.',
    benefits: [
      { title: 'Single Corporate Login', desc: 'Seamlessly toggle between distinct brand accounts without logging in and out.' },
      { title: 'Separate Financial Books', desc: 'Individual tax profiles, bank accounts, and P&L statements for each entity.' },
      { title: 'Shared Ingredient Catalogs', desc: 'Share commissary recipes and supplier lists across sister concepts.' },
      { title: 'Ghost Kitchen Ready', desc: 'Operate multiple virtual delivery brands out of a single kitchen footprint.' }
    ],
    features: [
      '1-click enterprise entity switching from the top navigation bar',
      'Isolated accounting, tax registrations, and bank routing per business',
      'Consolidated group revenue rollups for hospitality holding companies',
      'Custom user permissions across different business entities'
    ],
    faqs: [
      { question: 'Can I run a ghost kitchen with multiple virtual brands in SavoryOps?', answer: 'Yes! SavoryOps is ideal for ghost kitchens. You can run multiple virtual brands from one physical prep line with distinct menus and branding.' },
      { question: 'Can I switch between different restaurant business entities without logging out?', answer: 'Yes. The top navigation bar includes an instant entity switcher allowing group owners and area managers to toggle between concepts (e.g. Italian Bistro, Burger Bar, Cloud Bakery) in 1 click.' },
      { question: 'Are financial books, tax accounts, and bank payouts kept completely separate?', answer: 'Yes. Each business entity operates with its own isolated tax registration, banking details, accounting ledger, and employee permissions, preventing co-mingling of corporate assets.' },
      { question: 'Can sister businesses share the same ingredient catalog and vendor suppliers?', answer: 'Yes. You can establish master commissary ingredient lists and recipe templates that can be linked across multiple brands while tracking store-specific ingredient consumption.' },
      { question: 'Can enterprise executives view a consolidated group P&L report?', answer: 'Yes. Corporate leaders can view an executive rollup summarizing total group revenue, overall labor percentages, and consolidated profit margins across all distinct business entities.' }
    ],
    ctaText: 'Start Free 14-Day Trial',
    ctaLink: '/signup'
  },
  'fiscal-year-records': {
    id: 'fiscal-year-records',
    badge: 'Financial Compliance',
    title: 'Fiscal Year Records & Compliance Archiving',
    metaTitle: 'Fiscal Year Restaurant Accounting & Tax Records | SavoryOps',
    metaDescription: 'Keep organized fiscal year tax records, sales archives, and audit-ready financial summaries with SavoryOps.',
    primaryKeyword: 'Fiscal Year Restaurant Records',
    secondaryKeywords: ['fiscal year records', 'restaurant tax reports', 'restaurant accounting compliance'],
    h1: 'Fiscal Year Restaurant Accounting & Compliance Records',
    subtitle: 'Keep audit-ready financial archives, sales summaries, and tax records organized neatly year by year.',
    overview: 'Tax audits and year-end financial reconciliations can be stressful for restaurant owners. SavoryOps automatically organizes all historical transaction data, invoices, and tax summaries by fiscal year, allowing instant one-click report exports for your accountant.',
    benefits: [
      { title: 'Audit Ready Archives', desc: 'Access complete transaction histories for any past fiscal year in seconds.' },
      { title: 'Year-Over-Year Growth', desc: 'Compare annual revenue, food cost drift, and net margins across fiscal periods.' },
      { title: 'Simplified Tax Filing', desc: 'Export standardized year-end tax summaries formatted for your CPA.' },
      { title: 'Zero Data Loss', desc: 'Permanent secure cloud storage ensures your financial history is never lost.' }
    ],
    features: [
      'Configurable fiscal year calendars matching your country or corporate cycle',
      'Consolidated annual revenue, COGS, and expense summaries',
      'Exportable audit trails for tax inspectors and auditors',
      'Historical recipe cost and vendor purchase price archives'
    ],
    faqs: [
      { question: 'Can I set a custom fiscal year start date?', answer: 'Yes. SavoryOps supports custom fiscal year start months (e.g. April to March or January to December) matching your regional tax requirements.' },
      { question: 'How do fiscal year records help during tax audits?', answer: 'SavoryOps locks and archives historical fiscal year records, producing audit-ready transaction logs, daily Z-reports, tax collected breakdowns, and void summaries that can be handed directly to tax authorities or CPAs.' },
      { question: 'Can I compare year-over-year financial performance across fiscal periods?', answer: 'Yes. Built-in comparative analytics let you benchmark gross revenue, food cost percentage drift, labor margins, and average spend per guest across consecutive fiscal years.' },
      { question: 'Can past fiscal year records be accidentally altered or deleted by staff?', answer: 'No. Closed fiscal periods are archived under read-only security locks with tamper-evident audit logs to ensure strict compliance with international accounting standards.' },
      { question: 'What formats are available for exporting year-end financial packages?', answer: 'You can export full fiscal year data packages in formatted Excel spreadsheets, comma-separated CSV files, and multi-page printable PDF accounting ledgers.' }
    ],
    ctaText: 'Start Free 14-Day Trial',
    ctaLink: '/signup'
  },
  'branch-pricing': {
    id: 'branch-pricing',
    badge: 'Margin Optimization',
    title: 'Branch-Wise Menu Pricing & Regional Rates',
    metaTitle: 'Branch-Wise Restaurant Menu Pricing Software | SavoryOps',
    metaDescription: 'Set location-specific menu prices across restaurant branches with SavoryOps. Optimize margins based on regional ingredient costs and demographics.',
    primaryKeyword: 'Branch Wise Restaurant Pricing',
    secondaryKeywords: ['branch pricing', 'regional menu pricing', 'multi location pricing'],
    h1: 'Branch-Wise Menu Pricing & Regional Margin Control',
    subtitle: 'Adjust item prices dynamically by store location to account for local rent, shipping costs, and regional competition.',
    overview: 'A burger sold in an airport or prime downtown spot naturally requires different pricing than one sold in a suburban location. SavoryOps lets multi-unit operators maintain one centralized master recipe catalog while applying targeted price adjustments per branch location.',
    benefits: [
      { title: 'Protect Prime Margins', desc: 'Factor higher regional ingredient transport or rent costs into local menu pricing.' },
      { title: 'Centralized Control', desc: 'Update branch prices from corporate headquarters without needing store manager input.' },
      { title: 'Regional Promotions', desc: 'Test discount campaigns or special combo prices in select test markets.' },
      { title: 'Synchronized Catalog', desc: 'Changes to dish descriptions and photos stay unified while prices remain flexible.' }
    ],
    features: [
      'Location-based price override toggles per menu item and modifier',
      'Bulk price adjustment by percentage across branch categories',
      'Regional tax rate integration per branch territory',
      'Branch margin variance comparison reports'
    ],
    faqs: [
      { question: 'Can I change prices for just one branch without affecting others?', answer: 'Yes! SavoryOps branch pricing allows individual price overrides while keeping your master menu synchronized.' },
      { question: 'Can I apply bulk percentage price increases or decreases to a specific branch?', answer: 'Yes. You can adjust prices across an entire category or menu by a fixed percentage (e.g. +10% for airport outlets or premium downtown locations) in seconds.' },
      { question: 'Does branch pricing also apply to modifiers and add-ons?', answer: 'Yes. You can set location-specific prices for dish modifications (e.g. extra cheese or premium sides) to reflect regional supplier and transport costs.' },
      { question: 'Do branch price overrides affect dishes on QR digital menus and online ordering?', answer: 'Yes. Branch pricing applies uniformly across in-store POS terminals, handheld waiter tablets, and table QR digital menus for that specific location.' },
      { question: 'Can I run location-specific promotions or happy hour pricing in test markets?', answer: 'Yes. You can launch localized discount rules, happy hour schedules, or promotional bundles in select test branches without impacting your broader chain.' }
    ],
    ctaText: 'Start Free 14-Day Trial',
    ctaLink: '/signup'
  },
  'customer-reviews': {
    id: 'customer-reviews',
    badge: 'Reputation Engine',
    title: 'Customer Reviews & Dining Feedback Management',
    metaTitle: 'Restaurant Customer Reviews & Feedback Software | SavoryOps',
    metaDescription: 'Collect direct guest ratings, improve service quality, and protect your online reputation with SavoryOps Customer Reviews system.',
    primaryKeyword: 'Restaurant Customer Reviews Management',
    secondaryKeywords: ['customer reviews', 'reviews and feedback', 'restaurant feedback management'],
    h1: 'Restaurant Customer Feedback & Reputation Management',
    subtitle: 'Capture real-time dining feedback, resolve guest issues before they reach public review sites, and boost your 5-star ratings.',
    overview: 'A single bad review on Google or TripAdvisor can cost a restaurant thousands in lost revenue. SavoryOps enables guests to leave instant digital ratings directly via their table QR code or digital invoice, alerting managers to dissatisfaction in real time so issues can be resolved tableside.',
    benefits: [
      { title: 'Tableside Recovery', desc: 'Receive instant alerts when a diner rates service under 3 stars to intervene before they leave.' },
      { title: 'Direct Guest Insights', desc: 'Gather actionable feedback on specific dishes, wait times, and server friendliness.' },
      { title: 'Boost 5-Star Reviews', desc: 'Automatically prompt satisfied guests to share their experience on Google and TripAdvisor.' },
      { title: 'Server Coaching', desc: 'Track employee ratings over time to reward excellence and identify training needs.' }
    ],
    features: [
      'Interactive star ratings and text feedback prompts on digital receipts and QR menus',
      'Manager SMS and dashboard notifications on low rating submissions',
      'Item-level satisfaction ratings to pinpoint dishes needing culinary refinement',
      'Direct links driving happy diners to Google Business Profiles and review sites'
    ],
    faqs: [
      { question: 'Can guests leave reviews without downloading an app?', answer: 'Yes. The feedback form displays directly on the guest’s mobile screen upon viewing their digital bill or scanning the table QR.' },
      { question: 'How does tableside recovery prevent negative reviews on Google and Yelp?', answer: 'When a diner submits a low rating (e.g. 1 or 2 stars) on their mobile bill, manager smartphones and dashboard alerts ping immediately, enabling managers to visit the table and resolve complaints before the guest leaves.' },
      { question: 'Can SavoryOps route happy diners directly to our Google Business Profile?', answer: 'Yes. Guests submitting 4 or 5-star ratings are automatically presented with a 1-tap shortcut to copy their praise and post directly onto your Google, TripAdvisor, or Yelp page.' },
      { question: 'Can we collect feedback on specific menu items?', answer: 'Yes. Diners can give thumbs-up/down or star ratings on specific ordered dishes, helping executive chefs identify recipes that need refinement or portion adjustments.' },
      { question: 'Can management track customer satisfaction ratings by server?', answer: 'Yes. Because each review is linked to the table ticket and server PIN, operators can track guest satisfaction scores by employee to identify top performers and coaching opportunities.' }
    ],
    ctaText: 'Start Free 14-Day Trial',
    ctaLink: '/signup'
  },
  'asset-management': {
    id: 'asset-management',
    badge: 'Equipment Lifecycle & Capital Control',
    title: 'Restaurant Asset Management & Equipment Maintenance Software',
    metaTitle: 'Restaurant Asset Management & Equipment Maintenance Software | SavoryOps',
    metaDescription: 'Track kitchen machinery, POS hardware, and restaurant furniture across branches. Preventative maintenance schedules, inter-branch transfers, and asset valuation reports.',
    primaryKeyword: 'Restaurant Asset Management Software',
    secondaryKeywords: [
      'restaurant asset management software',
      'commercial kitchen equipment maintenance',
      'restaurant equipment tracking',
      'inter-branch asset transfers',
      'restaurant asset valuation report',
      'kitchen equipment repair log',
      'pos hardware inventory software'
    ],
    h1: 'Comprehensive Restaurant Asset Management & Equipment Maintenance System',
    subtitle: 'Track high-value commercial kitchen machinery, POS terminals, and dining furniture across all branches. Schedule preventative maintenance, log repair costs, manage multi-branch equipment transfers, and monitor real-time asset valuation.',
    overview: 'Unexpected commercial kitchen equipment breakdowns, unmonitored warranty expirations, and missing POS hardware can cripple dining room service and drain profitability. The SavoryOps Asset Management module provides complete physical capital oversight built specifically for restaurants and multi-location operators. From master asset registration and QR/barcode tracking to preventative maintenance scheduling, technician service logs, and inter-branch equipment relocation audits, SavoryOps keeps your back-of-house physical operations running smoothly.',
    benefits: [
      { title: 'Zero Surprise Kitchen Downtime', desc: 'Schedule preventative maintenance servicing and receive automated advance alerts before ovens, fryers, or refrigeration units fail during dinner rush.' },
      { title: 'Centralized Master Asset Registry', desc: 'Catalog every piece of kitchen machinery, POS hardware, dining furniture, and HVAC unit with brand, model, serial number, purchase cost, and warranty dates.' },
      { title: 'Warranty & Service History Protection', desc: 'Log technician repair details, invoices, and service notes under a 360° asset profile so you never pay out-of-pocket for equipment still under vendor warranty.' },
      { title: 'Seamless Inter-Branch Transfers', desc: 'Relocate machinery, backup POS terminals, or patio furniture between branches or central commissaries with transit status tracking and delivery acceptance.' },
      { title: 'Live Asset Valuation & Depreciation', desc: 'Track total physical capital book value, accumulated depreciation, and active vs. under-maintenance equipment valuation across every store location.' },
      { title: 'Full 360° Audit Accountability', desc: 'Maintain complete chronological audit trails of equipment acquisitions, service repairs, condition checks, and inter-store movements.' }
    ],
    features: [
      'Master Asset Registry: Record asset name, unique code/ID, category, brand, model, serial number, purchase date, cost price, vendor, and warranty expiration dates.',
      'Equipment Categorization: Organize physical assets into structured categories: Kitchen Cooking Equipment, Cold Storage & Refrigeration, POS & Billing Hardware, Dining Furniture, Cutlery & Tableware, and HVAC Utilities.',
      'Preventative & Corrective Maintenance: Schedule routine servicing, log emergency repair work, track technician labor costs, attach service bills, and set automated upcoming maintenance alert triggers.',
      'Inter-Branch Asset Transfers: Dispatch equipment between satellite branches and central commissary warehouses with transfer reason logs, condition verification, transit tracking, and receiver confirmation.',
      '360° Asset Lifecycle Overview: Dedicated overview page for each asset displaying complete maintenance logs, relocation transfer history, warranty status, and audit records.',
      'Condition & Status Tracking: Real-time operational status flags: In Use, Under Maintenance, Disposed, or Transferred across individual restaurant branches.',
      'Asset Valuation Reports: Instant financial summaries of total asset capital value, category-wise book valuation, and active vs. maintenance-split asset values.',
      'Maintenance & Repair Reports: Track service frequency, recurring equipment breakdown patterns, vendor service performance, and cumulative maintenance expenditures.',
      'Transfer Audit Reports: Complete audit log of inter-branch equipment movements, dispatch and receiving timestamps, and equipment condition checks.',
      'Multi-Branch Consolidated Control: Oversee equipment across single or multi-outlet restaurant networks with localized branch filters and centralized executive visibility.'
    ],
    faqs: [
      { question: 'What types of restaurant equipment can I track in SavoryOps Asset Management?', answer: 'You can track all physical assets across your restaurant, including heavy kitchen cooking equipment (combi ovens, fryers, ranges, grills), refrigeration units (walk-in coolers, freezers, prep tables), POS & IT hardware (terminals, receipt printers, KDS screens, barcode scanners), dining room furniture (tables, chairs, booths), bar equipment (espresso machines, draft dispensers), and facility infrastructure (HVAC, exhaust hoods, generators).' },
      { question: 'How does preventative maintenance scheduling prevent kitchen downtime?', answer: 'SavoryOps allows you to set recurring maintenance intervals (e.g. quarterly hood cleaning, bi-monthly refrigeration coil service, annual combi oven descaling). The system alerts managers well before service is due, enabling timely technician visits and preventing disastrous breakdowns during peak service hours.' },
      { question: 'How do inter-branch equipment transfers work?', answer: 'When you need to move equipment (like a spare POS terminal or backup fryer) to another branch, you initiate an Asset Transfer in the Owner Panel. The system records the origin branch, destination, dispatch date, transfer reason, and equipment condition. The receiving branch manager inspects and confirms the delivery, automatically updating the asset\'s location in the master catalog.' },
      { question: 'Can I track equipment warranties and vendor contacts?', answer: 'Yes. Every asset profile stores supplier details, purchase invoices, warranty start and expiration dates, and vendor support contacts. When logging a maintenance request, staff can immediately verify whether the repair is covered under warranty.' },
      { question: 'What asset reports are available in the Report Hub?', answer: 'SavoryOps provides three dedicated Asset Management reports: (1) Asset Valuation Report (book value, purchase price, category-wise valuation, and maintenance condition splits), (2) Asset Maintenance Report (repair history, servicing costs, technician logs, and breakdown frequency), and (3) Asset Transfer Report (audit trail of inter-branch equipment dispatches and arrivals).' },
      { question: 'Is Asset Management included across multi-branch and multi-business setups?', answer: 'Yes. You can manage assets across multiple branches or separate restaurant entities from a single unified Owner Panel with localized branch filters and consolidated executive reporting.' }
    ],
    ctaText: 'Start Free 14-Day Trial',
    ctaLink: '/signup'
  },
  'help-center': {
    id: 'help-center',
    badge: 'Self-Service Staff Hub',
    title: 'In-App Restaurant Knowledge Base, SOP Guides & Staff Help Center',
    metaTitle: 'Restaurant In-App Knowledge Base & Staff Help Center Module | SavoryOps',
    metaDescription: 'Empower restaurant staff with built-in SOP guides, hardware setup checklists, interactive cashier training videos, and integrated support ticketing inside SavoryOps.',
    primaryKeyword: 'Restaurant POS In-App Knowledge Base and Staff Guides',
    secondaryKeywords: [
      'restaurant staff training software',
      'pos knowledge base software',
      'restaurant sop documentation system',
      'restaurant hardware setup guides',
      'pos staff onboarding tool',
      'restaurant operational knowledge base'
    ],
    h1: 'In-App Restaurant Knowledge Base & Staff Help Center Module',
    subtitle: 'Embedded operational guides, hardware configuration manuals, interactive video cheat-sheets, and instant self-serve training right inside your POS.',
    overview: 'In high-volume restaurant operations, employee turnover and new hire onboarding require instant, frictionless access to standard operating procedures (SOPs). The SavoryOps embedded Help Center module provides kitchen crews, cashiers, and floor managers with interactive training checklists, hardware wiring diagrams, and searchable guides directly on POS terminals and mobile apps without disrupting active shift workflows.',
    benefits: [
      { title: 'Embedded POS Training Manuals', desc: 'Allow new servers and cashiers to look up SOPs and discount rules directly from their terminal screen.' },
      { title: 'Step-by-Step Hardware Setup Guides', desc: 'Plug-and-play guides for ESC/POS thermal receipt printers, kitchen display systems, network routers, and cash drawers.' },
      { title: 'Interactive Video Walkthroughs', desc: 'Accelerate staff onboarding with 2-minute visual micro-lessons for KOT routing, refund approvals, and table transfers.' },
      { title: 'Zero Service Interruptions', desc: 'Proactive system status tracking, automatic cloud updates, and redundant backup systems to protect your service continuity.' }
    ],
    features: [
      'Searchable Knowledge Base with 100+ operational guides covering POS billing, KOT routing, BOM inventory, and analytics',
      'Built-in staff troubleshooting library with visual diagrams for Epson, Star, and Sunmi thermal hardware',
      'Step-by-step role-based onboarding checklists for waiters, cashiers, line chefs, and store managers',
      'Interactive video tutorials and employee training cheat sheets for new waitstaff and kitchen line cooks',
      'Dedicated migration assistance: seamless menu and inventory data imports from legacy POS systems',
      'Real-time system health and uptime monitor with transparent maintenance announcements'
    ],
    faqs: [
      { question: 'Is the Help Center accessible directly from the POS and mobile app?', answer: 'Yes. Staff can tap the Help icon on any POS terminal or mobile app to search operational SOPs and hardware guides without needing external devices.' },
      { question: 'Can restaurant owners upload custom SOPs and training materials?', answer: 'Yes. Multi-location brands can upload custom recipe cards, opening/closing checklists, and employee policies accessible only by their staff.' },
      { question: 'Does SavoryOps assist with onboarding and menu data migration?', answer: 'Yes! Our onboarding team offers complimentary menu setup and ingredient database migration from legacy POS systems (such as Toast, Square, Lightspeed, and TouchBistro).' },
      { question: 'Where can I find hardware setup guides for thermal printers and cash drawers?', answer: 'Our Help Center includes illustrated setup guides covering network LAN, USB, Bluetooth, and Wi-Fi configurations for all major commercial printer brands including Epson, Star Micronics, Rongta, and Munbyn.' },
      { question: 'Is there training documentation for servers and kitchen staff?', answer: 'Yes. We provide quick-start 1-page visual cheat sheets and 3-minute video guides designed specifically for rapid cashier training, table ordering, and kitchen KDS bump-bar operations.' }
    ],
    ctaText: 'Explore Platform Features',
    ctaLink: '/features'
  },
  'table-reservation': {
    id: 'table-reservation',
    badge: 'Dining Room Optimization',
    title: 'Restaurant Table Reservation & Floor Plan Management Software',
    metaTitle: 'Restaurant Table Reservation Software & Floor Plan | SavoryOps',
    metaDescription: 'Maximize dining capacity, eliminate overbooking, manage real-time table turnover, and delight guests with SavoryOps Table Reservation system.',
    primaryKeyword: 'Restaurant Table Reservation Software',
    secondaryKeywords: [
      'table reservation software',
      'restaurant floor plan software',
      'dining room management system',
      'restaurant waitlist app',
      'online table booking software',
      'restaurant seat management'
    ],
    h1: 'Intelligent Table Reservation & Dining Floor Plan Management',
    subtitle: 'Maximize dining room seating capacity, streamline guest arrivals, track table turnover in real time, and eliminate overbooking with zero cover fees.',
    overview: 'Managing dining room turns and reservation books manually or paying exorbitant third-party per-cover commissions cuts deeply into your restaurant profits. The SavoryOps Table Reservation and Floor Plan module allows operators to design interactive visual floor maps, accept direct online table bookings with zero per-cover fees, track waitlists, and optimize seat turnover seamlessly.',
    benefits: [
      { title: 'Zero Per-Cover Commission Fees', desc: 'Accept direct reservations through your website and social channels without paying third-party booking fees.' },
      { title: 'Visual Interactive Floor Plans', desc: 'Drag-and-drop tables, combine seating for large parties, and monitor live table occupancy status at a glance.' },
      { title: 'Faster Table Turnover', desc: 'Real-time dining duration timers alert servers when tables are ready for check presentation and busing.' },
      { title: 'Automated Guest SMS Confirmations', desc: 'Send automated booking reminders and confirmation texts to reduce costly no-shows.' }
    ],
    features: [
      'Interactive visual floor map & Floor Plan Picker allowing guests and hosts to select dining zones and tables during booking',
      'Configurable Table Reservation Deposits collected securely online via Stripe, Razorpay, or PayPal to eliminate no-shows',
      'Direct online table reservation flow across your Customer Website, Customer App, and Employee Host Mode',
      'Real-time table status tracking: Reserved, Seated, Order Placed, Billed, and Cleaning',
      'Guest dining preference history, VIP tags, dietary restrictions, and celebration notes',
      'Automated party size pacing to prevent overwhelming kitchen line cooks at the top of the hour'
    ],
    faqs: [
      { question: 'Does SavoryOps charge per-cover fees for online table reservations?', answer: 'No! Unlike OpenTable or Resy that charge $1.00 to $1.50 per guest cover, SavoryOps includes direct table reservations with zero commission fees.' },
      { question: 'Can we customize our restaurant floor plan layout?', answer: 'Yes. You can build multi-room floor plans (Main Dining, Patio, Bar, Private Dining) with custom table shapes, sizes, seat counts, and physical landmarks like pillars or kitchen entrances.' },
      { question: 'Can guests reserve tables directly online?', answer: 'Yes. SavoryOps provides a lightweight, mobile-responsive booking widget that integrates into your website, Google Reserve, and social media pages.' },
      { question: 'How does the system prevent table overbooking?', answer: 'You can configure seating duration windows (e.g. 90 minutes for 2-top, 120 minutes for large parties), maximum capacity thresholds, and kitchen pacing caps per 15-minute intervals.' },
      { question: 'How does the digital waitlist work for walk-in guests?', answer: 'Hosts can enter walk-in names and mobile numbers. When their table is ready, 1 tap sends an automated SMS alert inviting them to the host stand.' }
    ],
    ctaText: 'Start Free 14-Day Trial',
    ctaLink: '/signup'
  },
  'qsr': {
    id: 'qsr',
    badge: 'Express Counter Velocity',
    title: 'Quick Service Restaurant (QSR) & Fast Food POS Software',
    metaTitle: 'QSR POS Software: Fast Food & Counter Service Billing | SavoryOps',
    metaDescription: 'Speed up rush-hour counter ordering with SavoryOps QSR POS. Sub-second billing, combo menu shortcuts, token number displays, and drive-thru routing.',
    primaryKeyword: 'QSR POS System',
    secondaryKeywords: [
      'quick service restaurant pos',
      'fast food billing software',
      'counter service pos',
      'qsr ordering system',
      'token number display system',
      'fast food cash register'
    ],
    h1: 'High-Speed POS Software for Quick Service Restaurants (QSR)',
    subtitle: 'Engineered for sub-second counter transactions, token number calling, combo meal shortcuts, and high-velocity rushes in fast food, cafes, and food trucks.',
    overview: 'In fast food and quick service venues, every second waiting in line directly costs sales and frustrates hungry patrons. SavoryOps QSR POS is stripped of unnecessary clicks, engineered for rapid touchscreen keying, instant barcode scanning, integrated cashless payment taps, and automated order token number routing to overhead pickup screens.',
    benefits: [
      { title: 'Sub-Second Counter Billing', desc: 'Complete high-volume orders in just 2 to 3 screen touches with optimized category grids and quick keys.' },
      { title: 'Customer Order Token Calling', desc: 'Automate sequential order token numbers displayed on overhead kitchen and customer pickup screens.' },
      { title: 'Rapid Combo & Modifier Workflows', desc: 'Seamlessly prompt cashiers for size upgrades, drink choices, and side selections without interrupting speed.' },
      { title: 'Integrated Contactless Payments', desc: 'Accept taps, cards, mobile wallets, and QR payments in under 3 seconds per customer.' }
    ],
    features: [
      'High-speed touch grid layout optimized for cafes, burger joints, pizza counters, and QSR chains',
      'Automated customer token numbering and integration with overhead kitchen readiness displays',
      'Fast modifier popups for quick size selections, meal upgrades, and dipping sauce add-ons',
      'Dual-screen customer display (CFD) support showing live itemization, promotions, and totals',
      'Barcode and QR code scanner integration for fast merchandise and packaged snack ringing',
      'High-speed cashier mode with instant ticket punching so lines never stop moving'
    ],
    faqs: [
      { question: 'What makes SavoryOps ideal for quick service restaurants (QSR)?', answer: 'SavoryOps QSR mode is engineered specifically for fast-paced counter environments with large touch targets, minimal screen transitions, instant token number printing, and high-speed card processing.' },
      { question: 'Does SavoryOps support customer token number displays (Queue Management)?', answer: 'Yes. SavoryOps automatically prints order token numbers on receipts and syncs with TV/monitor displays showing Preparing and Ready for Pickup status.' },
      { question: 'Can cashiers customize combo meals and upgrades quickly?', answer: 'Yes. One tap on a combo meal opens an intuitive popup guiding the cashier through drink, side, and size selections with automated price adjustments.' },
      { question: 'How reliable is the cloud infrastructure for QSR counters?', answer: 'SavoryOps operates on a 99.99% high-availability cloud architecture with real-time replication to keep counter transactions fast and uninterrupted.' },
      { question: 'Can we connect customer-facing displays (CFD)?', answer: 'Yes. Connect a secondary monitor or tablet facing the customer to display live order items, order total, tax breakdown, and promotional banner graphics.' }
    ],
    ctaText: 'Explore QSR Solutions',
    ctaLink: '/solutions/restaurant-pos-system'
  },
  'tax-report': {
    id: 'tax-report',
    badge: 'Fiscal Compliance',
    title: 'Restaurant Tax Reports, GST & VAT Compliance Software',
    metaTitle: 'Restaurant Tax Reports, GST & VAT Compliance Software | SavoryOps',
    metaDescription: 'Simplify restaurant tax accounting with SavoryOps tax reporting. Automated GST, VAT, and sales tax calculations, taxable vs exempt splits, and 1-click audit exports.',
    primaryKeyword: 'Restaurant Tax Reporting Software',
    secondaryKeywords: [
      'restaurant tax reports',
      'restaurant gst filing software',
      'vat tax report restaurant',
      'sales tax calculation restaurant',
      'restaurant tax compliance software',
      'restaurant fiscal reports'
    ],
    h1: 'Automated Restaurant Tax Reporting & Regulatory Compliance',
    subtitle: 'Eliminate end-of-month accounting stress with automatic GST, VAT, and sales tax summaries, tax category splits, and one-click accountant exports.',
    overview: 'Restaurant tax regulations are notoriously complex, with differing rates for dine-in, alcohol, packaged retail items, and delivery sales. The SavoryOps Tax Report module automates tax tracking across every transaction, itemizing applicable sales tax, GST/HST, VAT, and municipal hospitality surcharges so your bookkeeper has 100% audit-ready numbers.',
    benefits: [
      { title: '100% Audit-Ready Financials', desc: 'Maintain complete digital tax archives with transaction-level breakdowns for frictionless tax filing.' },
      { title: 'Itemized Tax Category Splitting', desc: 'Automatically separate food tax rates, liquor taxes, service charges, and tax-exempt transactions.' },
      { title: '1-Click Accounting Exports', desc: 'Export standardized Excel, CSV, and PDF summaries formatted for your accountant or ERP software.' },
      { title: 'Zero Manual Math Errors', desc: 'Eliminate register math mistakes with automated tax calculations applied at the POS point of sale.' }
    ],
    features: [
      'Comprehensive tax liability dashboard displaying gross sales, net taxable sales, and collected taxes',
      'Multi-tax tier support: split standard sales tax, alcohol excise levies, luxury food taxes, and service fees',
      'Detailed transaction tax ledger listing invoice numbers, timestamps, tax brackets, and totals',
      'Tax exemption tagging for registered diplomatic, military, or resale wholesale clients',
      'Monthly, quarterly, and annual fiscal tax comparison reports for multi-branch organizations',
      'Automated integration with general expense ledgers for input tax credit (ITC) reconciliation'
    ],
    faqs: [
      { question: 'How does SavoryOps handle multiple tax rates (e.g. food vs. alcohol)?', answer: 'SavoryOps allows you to assign specific tax groups to menu categories or individual items. For example, food items can be taxed at 5% while beer and wine are taxed at 12%, with each calculated automatically on the guest check.' },
      { question: 'Can I export tax summaries directly for my accountant?', answer: 'Yes! All tax reports can be exported in one click to Excel (XLSX), CSV, or formatted PDF documents ready for tax filing.' },
      { question: 'Does the system support GST / VAT input tax credit (ITC) calculations?', answer: 'Yes. By recording vendor procurement invoices in the Inventory and Finance modules alongside POS sales, SavoryOps helps you calculate net tax liability (Output Tax collected minus Input Tax paid).' },
      { question: 'Are tax details printed clearly on customer receipts?', answer: 'Yes. Receipts print compliant tax breakdowns showing itemized tax names, percentages, and amounts along with your registered business tax ID numbers.' },
      { question: 'Can we configure tax-inclusive vs. tax-exclusive menu pricing?', answer: 'Yes. You can choose whether prices displayed on menus include tax or whether taxes are computed and added at checkout.' }
    ],
    ctaText: 'Start Free 14-Day Trial',
    ctaLink: '/signup'
  },
  'branch-tax-management': {
    id: 'branch-tax-management',
    badge: 'Multi-Jurisdiction Tax',
    title: 'Multi-Branch & Regional Restaurant Tax Management',
    metaTitle: 'Multi-Location Restaurant Tax Management Software | SavoryOps',
    metaDescription: 'Configure municipal, state, and regional tax brackets across multi-unit restaurant chains. Manage branch-specific GST, VAT, and local levies from one portal.',
    primaryKeyword: 'Multi Branch Restaurant Tax Management',
    secondaryKeywords: [
      'multi branch tax management',
      'regional tax pos restaurant',
      'restaurant tax configuration',
      'multi-location restaurant tax rates',
      'chain restaurant tax software'
    ],
    h1: 'Centralized Multi-Branch & Regional Restaurant Tax Management',
    subtitle: 'Manage differing city, state, provincial, and national tax rules across multiple restaurant branches from a single unified owner portal.',
    overview: 'Multi-unit restaurant operators often face differing tax jurisdictions across cities, counties, and states. SavoryOps Branch Tax Management centralizes all regional tax rules into a single dashboard, allowing brand executives to configure localized tax rates, municipal hospitality surcharges, and branch legal IDs without manual store-level updates.',
    benefits: [
      { title: 'Centralized Headquarters Control', desc: 'Configure regional tax brackets from the main corporate portal and push them instantly to local branches.' },
      { title: 'Multi-Jurisdiction Compliance', desc: 'Comply with varying municipal, county, state, and national restaurant tax mandates effortlessly.' },
      { title: 'Separate Legal Tax IDs', desc: 'Assign unique GSTIN, VAT, or State EIN identifiers to individual franchise branches or corporate entities.' },
      { title: 'Branch-Wise Tax Reconciliation', desc: 'Compare collected taxes branch-by-branch with consolidated corporate executive overviews.' }
    ],
    features: [
      'Location-specific tax rule assignment across unlimited restaurant branches and franchises',
      'Support for composite taxes, state surcharges, municipal tourism levies, and green eco-taxes',
      'Dynamic tax override scheduling for regional tax holidays or temporary statutory rate changes',
      'Independent legal entity profile setup per branch with distinct tax registration certificates',
      'Consolidated multi-branch tax liability reports and branch-by-branch compliance audits',
      'Granular manager permissions preventing unauthorized local modification of statutory tax percentages'
    ],
    faqs: [
      { question: 'Can different branches have different sales tax rates in SavoryOps?', answer: 'Yes. Each branch can be assigned its own localized tax profile to match municipal and regional tax codes.' },
      { question: 'What happens when statutory tax rates change in a specific region?', answer: 'Corporate administrators can update the tax rate for that specific branch in the central Owner Panel, and all POS terminals at that branch will update immediately.' },
      { question: 'Can franchise partners maintain separate tax registration numbers?', answer: 'Yes. Each branch profile maintains independent legal business names, registered tax IDs (GST, VAT, EIN), and invoice numbering prefixes.' },
      { question: 'Can corporate leadership view a consolidated tax report across all branches?', answer: 'Yes. The Owner Dashboard aggregates collected taxes across all outlets while providing 1-click branch filtering for local filings.' },
      { question: 'Does branch tax management prevent store managers from tampering with tax rates?', answer: 'Yes. Role-based access controls strictly restrict tax rate edits to authorized corporate administrators.' }
    ],
    ctaText: 'Explore Multi-Branch POS',
    ctaLink: '/features/multiple-branches'
  },
  'combo-unlimited-meal': {
    id: 'combo-unlimited-meal',
    badge: 'Menu Engineering & Bundles',
    title: 'Combo Meals, Value Packs & Unlimited Dining Management',
    metaTitle: 'Restaurant Combo Meals & Buffet Management Software | SavoryOps',
    metaDescription: 'Create dynamic fixed-price combo deals, meal bundles, and all-you-can-eat unlimited dining tickets with automated recipe depletion in SavoryOps.',
    primaryKeyword: 'Restaurant Combo Meal Management POS',
    secondaryKeywords: [
      'restaurant combo meals',
      'buffet management software',
      'unlimited meal pos',
      'fixed price menu pos',
      'value meal packages restaurant',
      'all you can eat pos system'
    ],
    h1: 'Flexible Combo Meals, Bundles & Unlimited Dining Management',
    subtitle: 'Boost check sizes and delight hungry diners with customizable combo meals, beverage pairings, and unlimited buffet dining configurations.',
    overview: 'Combo deals and unlimited all-you-can-eat dining promotions are proven revenue drivers, but tracking food costs and ordering rules manually can lead to kitchen chaos. SavoryOps provides robust combo meal engineering: bundle main courses with sides and beverages, enforce upgrade pricing, and manage unlimited dining rounds with automated ingredient stock depletion.',
    benefits: [
      { title: 'Higher Check Sizes', desc: 'Incentivize guests to upgrade to higher-margin meal bundles and beverage pairings.' },
      { title: 'Controlled Unlimited Dining', desc: 'Track table-wise reorder rounds and pacing for buffets and all-you-can-eat packages.' },
      { title: 'Precise Recipe BOM Depletion', desc: 'Automatically deplete the exact raw ingredients for each selected combo component.' },
      { title: 'Frictionless Cashier Ordering', desc: 'Guided ordering workflows prompt servers through required combo selections in seconds.' }
    ],
    features: [
      'Intuitive combo bundle creator with step-by-step selection groups (e.g. Choose 1 Burger, Choose 1 Side, Choose 1 Drink)',
      'Custom modifier upgrade surcharges (e.g. +$1.50 for waffle fries or premium shake upgrade)',
      'Unlimited dining mode with per-head cover pricing and round-by-round reorder tracking',
      'Automatic ingredient depletion across all selected combo components upon POS/KOT dispatch',
      'Time-restricted combo availability (e.g. Lunch Specials, Weekend Buffets, Late-Night Bundles)',
      'Combo performance analytics: identify most popular pairing choices and margin contributions'
    ],
    faqs: [
      { question: 'How do combo meals work on the POS touchscreen?', answer: 'When a server taps a combo item, an intuitive step-by-step popup guides them through customer selections (e.g. Step 1: Entree, Step 2: Side, Step 3: Drink) with clear upgrade pricing buttons.' },
      { question: 'Does SavoryOps support all-you-can-eat (AYCE) or buffet dining?', answer: 'Yes! You can charge a flat per-cover price for unlimited dining and allow servers to punch subsequent reorder rounds without charging additional base ticket fees.' },
      { question: 'How does inventory depletion work for combo meals?', answer: 'SavoryOps automatically breaks down the combo into its individual recipe ingredients and depletes raw stock accurately based on the guest exact chosen items and size options.' },
      { question: 'Can we schedule combos for specific lunch hours or days?', answer: 'Yes. You can configure day-of-week and time-of-day availability rules so lunch combos automatically deactivate during dinner hours.' },
      { question: 'Can guests order combo meals via table QR code menus?', answer: 'Yes. Guests scanning table QR codes get the same guided step-by-step combo selection flow directly on their smartphone screens.' }
    ],
    ctaText: 'Start Free 14-Day Trial',
    ctaLink: '/signup'
  },
  'coupon': {
    id: 'coupon',
    badge: 'Omnichannel Promotions',
    title: 'Omnichannel Restaurant Coupon & Promotion Management',
    metaTitle: 'Restaurant Coupon & Discount Management Software | SavoryOps',
    metaDescription: 'Create business- or branch-scoped percentage and flat coupons across Website, Customer App, Owner POS, and Employee Cashier App with usage caps and Coupon Usage Reports.',
    primaryKeyword: 'Restaurant Coupon and Discount Management',
    secondaryKeywords: [
      'restaurant coupon management',
      'omnichannel pos coupons',
      'restaurant promo codes',
      'coupon usage report',
      'branch scoped restaurant discounts',
      'restaurant voucher software'
    ],
    h1: 'Omnichannel Restaurant Coupon & Promotion Engine',
    subtitle: 'Run targeted promo codes across your Customer Website, Diner Mobile App, Owner Web POS, and Employee Cashier App with business/branch scoping, order-type rules, per-customer caps, and live Coupon Usage Reports.',
    overview: 'Promotions drive repeat orders and higher basket sizes, but uncontrolled discounting erodes margins. SavoryOps delivers a unified, subscription-gated Coupon Engine across every ordering channel—Customer Website, Customer Mobile App, Owner & Public POS, and Employee Cashier App. Operators define percentage or flat discounts with maximum discount caps, minimum order amounts, business or branch-level scoping, order-type restrictions, and total or per-customer redemption limits—backed by automatic expiry/exhaustion deactivation and real-time Coupon Usage Reports.',
    benefits: [
      { title: '4-Channel Omnichannel Sync', desc: 'Target coupons specifically to Website, Customer App, Owner/Public POS, or Employee Cashier App—or enable them everywhere.' },
      { title: 'Business & Branch Scoping', desc: 'Launch brand-wide campaigns across all locations or restrict promo codes to selected restaurant branches.' },
      { title: 'Smart Checkout Eligibility', desc: 'Diners and cashiers browse an Available Coupons drawer showing eligible offers, best-savings highlights, and exact minimum-spend gaps.' },
      { title: 'Audit Logs & Coupon Usage Reports', desc: 'Track every redeemed and released coupon by order alongside KPIs for total redemptions, discount given, average discount, and attributed revenue.' }
    ],
    features: [
      'Percentage or Fixed-amount discounts with configurable Maximum Discount Cap and Minimum Order Amount thresholds',
      'Channel & Order-Type Targeting: restrict coupons to Website, Customer App, POS, or Employee App and specific order types (Dine-In, Delivery, Pickup, Takeaway, Quick Order)',
      'Business-level or Multi-Branch scoping with branch-timezone start/end validity dates and automatic deactivation on expiry or exhaustion',
      'Unlimited or Limited total usage caps, Per-Customer redemption limits, and Show-on-Frontend visibility toggle',
      'One-tap Available Coupons drawer & manual code entry across Website (CouponBox), Customer App, Owner POS, and Employee Cashier App',
      'AI Campaign Copywriter: Generate promo headlines, SMS, WhatsApp, email copy, and coupon ideas directly inside Coupon & Marketing screens',
      'Order Redemption & Release audit logs (auto-releasing redeemed counts when orders are cancelled) plus dedicated Coupon Usage Reports and CSV/PDF/Excel exports',
      'Included in flexible subscription plans with instant module activation across your restaurant branches'
    ],
    faqs: [
      { question: 'Where can customers and staff apply SavoryOps coupons?', answer: 'Coupons work seamlessly across all 4 ordering channels: your dedicated Customer Website, the Customer Mobile App, Owner Web / Public POS terminals, and the Employee Cashier Mobile App.' },
      { question: 'Can I restrict a coupon to specific branches, channels, or order types?', answer: 'Yes. Each coupon can be scoped to an entire business or selected branches, restricted to specific channels (Website, User App, POS, Employee App), and limited to chosen order types such as Delivery, Pickup, or Dine-In.' },
      { question: 'How do usage limits and expiry dates work?', answer: 'You can set total redemption caps (unlimited or limited), per-customer usage limits, and branch-timezone start/end dates. Coupons automatically deactivate once expired or when their total usage limit is reached, and cancelled orders automatically release their redemption.' },
      { question: 'Can customers see available promo codes during checkout?', answer: 'Yes. When "Show on Frontend" is enabled, checkout displays an Available Coupons drawer highlighting eligible offers, the highest-savings coupon, and the exact remaining amount needed for locked coupons.' },
      { question: 'How can owners track coupon ROI and discount spend?', answer: 'The Owner Panel includes a dedicated Coupon Usage Report showing Total Redemptions, Total Discount Given, Average Discount, Total Order Revenue, and Unique Coupons Used, filterable by branch, fiscal year, date range, and coupon.' }
    ],
    ctaText: 'Start Free 14-Day Trial',
    ctaLink: '/signup'
  },
  'referral-system': {
    id: 'referral-system',
    badge: 'Organic Growth Engine',
    title: 'Restaurant Customer Referral Program & Loyalty Marketing Software',
    metaTitle: 'Restaurant Referral Program & Loyalty Marketing Software | SavoryOps',
    metaDescription: 'Turn loyal diners into brand ambassadors with automated customer referral links, dining reward credits, and tracked viral restaurant marketing.',
    primaryKeyword: 'Restaurant Customer Referral Program',
    secondaryKeywords: [
      'restaurant referral software',
      'diner referral program',
      'word of mouth restaurant marketing',
      'restaurant customer rewards',
      'restaurant loyalty referrals',
      'restaurant guest acquisition'
    ],
    h1: 'Automated Restaurant Customer Referral & Advocate System',
    subtitle: 'Reward your most enthusiastic diners for recommending your restaurant to friends and colleagues with frictionless digital referral links and dining credits.',
    overview: 'Word of mouth is the most credible and cost-effective marketing channel in the restaurant industry. The SavoryOps Referral System enables your guests to share personalized referral links directly via SMS, WhatsApp, and social media from their digital invoices. When a referred friend dines with you, both the advocate and the new guest earn automatic dining credits.',
    benefits: [
      { title: 'Lower Customer Acquisition Costs', desc: 'Acquire high-value new diners at a fraction of the cost of social media ads or delivery platform commissions.' },
      { title: 'Frictionless Mobile Sharing', desc: '1-tap WhatsApp, SMS, and link sharing embedded directly into digital receipts and guest accounts.' },
      { title: 'Automatic Reward Crediting', desc: 'Dining reward credits apply automatically to future POS tickets or QR orders upon successful referral.' },
      { title: 'Track Top Brand Advocates', desc: 'Identify your most influential customers and reward them with VIP perks and invitations.' }
    ],
    features: [
      'Unique customer referral link and QR code generation linked to guest phone numbers',
      'Two-sided reward incentives: reward the referring diner and offer welcome discounts to their friends',
      'Automated SMS notifications when a friend completes their first dining visit',
      'Instant POS reward ledger integration: cashiers can apply accumulated referral credits at checkout',
      'Fraud prevention safeguards preventing self-referrals and duplicate telephone registrations',
      'Referral analytics dashboard tracking viral coefficient, new guest spend, and advocacy ROI'
    ],
    faqs: [
      { question: 'How do customers share their referral link?', answer: 'When guests receive their digital invoice via SMS/Email or scan their table QR, they see a personalized referral invite they can share with 1 tap to WhatsApp, iMessage, or social apps.' },
      { question: 'What rewards can we offer for successful customer referrals?', answer: 'You have complete flexibility: offer fixed dollar credits (e.g. $10 dining voucher), percentage discounts (e.g. 15% off next visit), or complimentary menu items (like a free dessert).' },
      { question: 'How are referral credits redeemed at the restaurant?', answer: 'When the diner provides their registered mobile number at the cashier counter or via table QR checkout, their available referral credits appear automatically and can be applied with 1 tap.' },
      { question: 'How does SavoryOps prevent referral abuse?', answer: 'The system validates new guest phone numbers, cross-checks transaction history, and enforces minimum spend thresholds before releasing referral credits.' },
      { question: 'Can multi-branch restaurants use the referral system across all locations?', answer: 'Yes. Customers can earn and redeem referral credits across any of your brand participating locations.' }
    ],
    ctaText: 'Start Free 14-Day Trial',
    ctaLink: '/signup'
  },
  'floor-plan-management': {
    id: 'floor-plan-management',
    badge: 'Visual Floor & Dining Rooms',
    title: 'Interactive Floor Plan & Visual Table Management System',
    metaTitle: 'Restaurant Table Floor Plan & Seating Management Software | SavoryOps',
    metaDescription: 'Design custom dining zones, track live table statuses in real-time color codes, merge tables for large parties, and accelerate table turnover with SavoryOps.',
    primaryKeyword: 'Restaurant Floor Plan Management Software',
    secondaryKeywords: [
      'restaurant table management',
      'visual dining floor plan',
      'table status color codes',
      'table turnover software',
      'restaurant seating management',
      'table merging and shifting'
    ],
    h1: 'Dynamic Visual Floor Plan & Real-Time Restaurant Seating Management',
    subtitle: 'Build visual dining layouts across indoor, patio, bar, and private dining areas. Monitor table occupancy, merge tickets, and eliminate guest waiting bottlenecks.',
    overview: 'Managing dining room flow during peak rush hours requires instant visual clarity. SavoryOps Floor Plan Management replaces confusing clipboards and rigid table lists with an interactive 2D floor designer. Create custom dining zones (e.g. Main Dining Room, Rooftop Lounge, Outdoor Patio, VIP Suites, Bar Counter) and track live table occupancy in real time. Color-coded indicators update instantly when guests are seated, ordering, dining, or waiting for their bill.',
    benefits: [
      { title: 'Faster Table Turnover', desc: 'Identify unoccupied and dirty tables immediately to seat incoming guests up to 25% faster.' },
      { title: 'Custom Zone Layouts', desc: 'Design custom floor layouts matching your physical architecture across indoor, outdoor, bar, and private dining rooms.' },
      { title: 'Live 5-Color Statuses', desc: 'Instantly recognize table states: Green (Available), Blue (Occupied), Orange (Reserved), Purple (Billed), and Gray (Dirty).' },
      { title: 'Effortless Merging & Shifting', desc: 'Shift guests to another table or combine multiple tables for large parties without losing active order tickets.' },
      { title: 'Real-Time Waitstaff Sync', desc: 'Updates made on mobile waiter tablets reflect instantly across cashier POS terminals and the host stand.' },
      { title: 'Occupancy & Turn Time Metrics', desc: 'Track average dining duration per zone and optimize server section assignments for peak efficiency.' }
    ],
    features: [
      'Drag-and-Drop Floor Plan Builder: Customize square, round, and counter seating with precise table numbers and chair capacities.',
      'Multi-Zone Dining Rooms: Seamlessly toggle between Indoor, Outdoor Patio, Rooftop Terrace, Bar, and Private Dining Rooms.',
      'Live Table Status Color Indicators: Instantly monitor Available (Green), Dining in Progress (Blue), Reserved (Orange), Billed (Purple), and Dirty (Gray).',
      'Table Merging & Order Consolidation: Join tables for banquets or split seats with 1-tap ticket transferring.',
      'Server Section Allocation: Assign specific waiter teams to designated floor sections for balanced service distribution.',
      'Elapsed Dining Time Tracking: View minutes elapsed since seating to prevent neglected tables and anticipate bill requests.',
      'Seamless POS & KOT Integration: Tapping any table directly opens active KOT tickets, customer notes, and payment checkout.'
    ],
    faqs: [
      { question: 'Can I design different floor plans for multiple dining areas?', answer: 'Yes. SavoryOps supports unlimited dining zones such as Indoor Dining, Rooftop, Patio, Garden, and Bar. You can switch between zones with a single click.' },
      { question: 'How do the live color-coded table statuses work?', answer: 'Tables dynamically change colors based on real-time order lifecycle: Green indicates an open table ready for seating, Blue shows active dining, Orange flags an upcoming reservation, Purple means the bill has been printed and is awaiting payment, and Gray flags a table needing bussing.' },
      { question: 'What happens when a large party requires multiple tables to be combined?', answer: 'You can select multiple tables and merge them into a single order. The POS combines the checks while preserving individual item histories, and returns tables to their individual states once the check is paid.' },
      { question: 'Can waitstaff view the floor plan on mobile devices?', answer: 'Yes. The SavoryOps Employee Mobile App includes the interactive visual floor plan, allowing servers to tap tables to place orders table-side.' },
      { question: 'Does table management sync with online reservations?', answer: 'Yes. When an online table booking arrives via the Customer App or website, the reserved table automatically highlights in orange during the booked time slot.' }
    ],
    ctaText: 'Explore Table Management',
    ctaLink: '/features/table-reservation'
  },
  'kitchen-display-system': {
    id: 'kitchen-display-system',
    badge: 'Paperless Kitchen Flow',
    title: 'Smart Kitchen Display System (KDS) & Urgency Routing',
    metaTitle: 'Restaurant Kitchen Display System (KDS) Software | SavoryOps',
    metaDescription: 'Eliminate lost paper tickets and speed up order turnaround with SavoryOps Kitchen Display System. Station routing, color urgency timers, and 1-tap order bumping.',
    primaryKeyword: 'Kitchen Display System Software',
    secondaryKeywords: [
      'restaurant KDS software',
      'kitchen order display screen',
      'paperless kitchen management',
      'kitchen ticket routing',
      'cooking urgency timer',
      'station based kitchen routing'
    ],
    h1: 'Paperless Kitchen Display System (KDS) & Real-Time Order Routing',
    subtitle: 'Streamline back-of-house culinary operations, route orders to dedicated prep stations, track cooking countdown timers, and eliminate kitchen chaos.',
    overview: 'In a bustling restaurant kitchen, lost paper tickets, illegible handwriting, and miscommunicated order modifications lead to wasted food and dissatisfied diners. The SavoryOps Kitchen Display System (KDS) replaces messy thermal paper tickets with crisp digital screens. Orders placed at the counter POS, waiter mobile app, or customer table QR route instantly to the appropriate kitchen prep station with real-time cooking countdown timers.',
    benefits: [
      { title: '40% Faster Order-to-Kitchen Prep', desc: 'Orders appear instantly on kitchen screens the microsecond they are placed at the POS or table.' },
      { title: 'Zero Lost or Illegible Tickets', desc: 'Digital tickets display clear modification badges (e.g., "Extra Spicy", "Gluten Free", "No Onions").' },
      { title: 'Color Urgency Countdown Timers', desc: 'Tickets visually transition from Green to Amber to Red as elapsed cooking times approach service thresholds.' },
      { title: 'Multi-Station Order Routing', desc: 'Automatically split orders: grill dishes go to Grill KDS, drinks to Bar KDS, and desserts to Pastry station.' },
      { title: '1-Tap Ticket Bumping', desc: 'Line chefs easily bump dishes from Cooking to Ready using touchscreens or bump bars.' },
      { title: 'Instant Waiter Pickup Notifications', desc: 'When a dish is marked Ready, the assigned server receives a mobile vibration alert for immediate food pickup.' }
    ],
    features: [
      'Real-Time Kitchen Ticket Dispatching: Instant order sync from POS terminals, mobile waiter apps, and QR menus.',
      'Station-Based Routing: Route specific dish categories to dedicated kitchen display screens (Grill, Fry, Salad, Bar, Pastry).',
      'Visual Urgency Timers: Automatic color shift (Green → Amber → Red) based on elapsed preparation duration.',
      'Multi-Stage Order Lifecycle: Update ticket states from Pending to Cooking, Ready, and Dispatched.',
      'Preparation Notes & Modifier Badges: Bold visual highlights for allergy warnings, dietary flags, and customer cooking preferences.',
      'Expo Screen & Master Pass View: Head chefs can monitor aggregate kitchen queue health and identify station bottlenecks.',
      'Kitchen Performance Analytics: Track average cook times per station, ticket turnaround velocity, and peak rush intervals.'
    ],
    faqs: [
      { question: 'Can the KDS route different items on the same order to different kitchen stations?', answer: 'Yes. If a guest orders a steak, a cocktail, and an ice cream sundae, the steak routes to the Grill KDS, the cocktail to the Bar KDS, and the sundae to the Pastry station.' },
      { question: 'What hardware is required to run SavoryOps KDS?', answer: 'SavoryOps KDS runs on any standard web browser, Android tablet, iPad, or commercial commercial touchscreen KDS monitor.' },
      { question: 'How do line chefs mark dishes as ready?', answer: 'Chefs simply tap the item or ticket on the touchscreen or use a hardware bump bar. The status updates across the entire restaurant instantly.' },
      { question: 'How does the KDS alert waitstaff when food is ready?', answer: 'The moment a ticket or dish is bumped to "Ready", a push notification and vibration alert are dispatched to the assigned server’s mobile app.' },
      { question: 'Does the system track kitchen preparation speeds?', answer: 'Yes. The SavoryOps reporting suite records the exact duration from order placement to bumping, giving you deep insights into prep speed by station, item, and shift.' }
    ],
    ctaText: 'Explore KDS Solutions',
    ctaLink: '/solutions/kitchen-display-system'
  },
  'employee-mobile-app': {
    id: 'employee-mobile-app',
    badge: 'Universal Mobile App',
    title: '6-in-1 Role-Adaptive Employee Mobile App',
    metaTitle: '6-in-1 Restaurant Employee Mobile App | SavoryOps',
    metaDescription: 'One single cross-platform mobile app that dynamically morphs into 6 distinct staff roles: Waiter, Cashier, Head Chef, Line Chef, Host, and Delivery Driver.',
    primaryKeyword: 'Restaurant Employee Mobile App',
    secondaryKeywords: [
      'waiter ordering app',
      'mobile POS billing app',
      'kitchen mobile KDS',
      'restaurant delivery driver app',
      'host reservation app',
      'restaurant staff scheduling app'
    ],
    h1: 'Universal 6-in-1 Role-Adaptive Mobile Application for Restaurant Staff',
    subtitle: 'One single mobile app that dynamically transforms its entire interface and capabilities based on the authenticated employee’s job role.',
    overview: 'Deploying separate applications for waitstaff, kitchen chefs, delivery couriers, and cashiers creates operational chaos, version mismatches, and expensive staff training. The SavoryOps Employee Mobile App solves this with a revolutionary role-adaptive architecture: one unified mobile app that dynamically switches its complete UI and workflow based on the logged-in staff member’s role.',
    benefits: [
      { title: 'Zero Learning Curve', desc: 'Intuitive, purpose-built interfaces for each job role ensure staff become productive in under 15 minutes.' },
      { title: '6 Roles in 1 Single App', desc: 'Waiter, Cashier, Head Chef, Line Chef, Host, and Delivery Driver all use the same lightweight mobile application.' },
      { title: 'Cross-Trained Staff Flexibility', desc: 'Employees who work as hosts on weekdays and waiters on weekends simply log in—no multiple app installations needed.' },
      { title: 'Table-Side Ordering Speed', desc: 'Waiters capture orders at table-side with instant modifier options, reducing order entry time by 50%.' },
      { title: 'Mobile Checkout & Payments', desc: 'Collect cash, credit cards, or UPI QR payments directly from guests without walking back and forth to a central terminal.' },
      { title: 'Real-Time Delivery & GPS', desc: 'Couriers receive assigned delivery addresses with 1-tap customer phone calling and Google Maps turn-by-turn routing.' }
    ],
    features: [
      'Role-Adaptive UI Morphing: Dynamic interface rendering based on JWT authenticated staff role permissions.',
      'Waiter Mode & Guest Insights: Visual floor plan table selector, digital catalog ordering, sold-by-weight item entry (kg, g, lb), AI Upsell Strip pairings, Waiter Call alert banners, and Customer 360° Guest Insight Strip & Customer Search.',
      'Cashier Mode & Mobile Stock Counts (v4.0.8): Portable billing terminal with AI Upsell Strip item recommendations, Camera Barcode Scanner, Quick-Assign unmapped barcodes, Physical Stock Count List & Camera Scan with offline sync queue, Pay-by-QR Payment Links, Coupons, Loyalty Redemption, Gift Card Issuance, station Register Shift bar (Cash In/Out, Drawer Summary & Z-Reports), and thermal printer sync.',
      'Built-In Employee HRMS: Mobile Time Clock check-in/out, My Schedule & Shift Swaps, and downloadable My Payslips.',
      'Head Chef & Line Chef Modes: Kitchen queue management with preparation timing alerts, station bottleneck tracking, and 1-tap item bumping to "Ready" status.',
      'Host / Greeter Mode: Create and manage table reservations with visual Floor Plan Picker, reservation deposit tracking, and seating allocation.',
      'Delivery Driver Mode: Assigned dispatch queue, turn-by-turn GPS navigation, in-app customer calling, and doorstep payment confirmation.'
    ],
    faqs: [
      { question: 'Does each employee need to download a different app from the app store?', answer: 'No. Every staff member downloads the same "SavoryOps Employee App". Once they sign in with their credentials, the app detects their assigned role and displays only the features relevant to their job.' },
      { question: 'What platforms is the Employee App available on?', answer: 'The SavoryOps Employee App runs smoothly on both iOS (iPhones/iPads) and Android phones/tablets.' },
      { question: 'Can an employee with multiple roles switch modes?', answer: 'Yes. If a staff member is assigned multiple roles (for instance, Manager and Cashier), they can toggle between authorized roles directly within the app profile settings.' },
      { question: 'What network requirements are needed for the Employee App?', answer: 'The app is optimized for low-bandwidth environments, consuming minimal data while ensuring lightning-fast updates across waitstaff, kitchen display, and cashier stations.' }
    ],
    ctaText: 'Start Free 14-Day Trial',
    ctaLink: '/signup'
  },
  'customer-mobile-app': {
    id: 'customer-mobile-app',
    badge: 'Diner Loyalty & QR',
    title: 'Customer Mobile App & Live Order Tracking System',
    metaTitle: 'Restaurant Customer Mobile App & Online Ordering | SavoryOps',
    metaDescription: 'Delight diners with branded digital menu browsing, QR table ordering, curbside pickup, home delivery with live 5-stage progress tracking, and 1-click reorders.',
    primaryKeyword: 'Restaurant Customer Mobile App',
    secondaryKeywords: [
      'contactless QR ordering app',
      'restaurant online delivery app',
      'live food order tracker',
      'restaurant table reservation app',
      'restaurant customer loyalty app',
      'restaurant 1-click reorder'
    ],
    h1: 'Branded Customer Mobile Ordering & Real-Time Order Tracking App',
    subtitle: 'Engage diners with digital menu browsing, contactless QR ordering, takeout, home delivery, 5-stage live order tracking, and table reservations.',
    overview: 'Third-party delivery platforms charge exorbitant 25% to 35% commission fees while keeping your valuable customer relationship data. The SavoryOps Customer Mobile App gives you direct, commission-free digital ordering for Dine-In, Takeaway, and Home Delivery. Diners enjoy visual food menus with dietary filters, real-time step-by-step order tracking, advance table reservations, and 1-tap reordering of their favorite dishes.',
    benefits: [
      { title: 'Zero Third-Party Commissions', desc: 'Retain 100% of your delivery and takeout revenue without paying 30% aggregator platform fees.' },
      { title: 'Seamless QR Table Ordering', desc: 'Diners scan table QR codes to browse the menu, customize items, and place orders directly from their personal phones.' },
      { title: 'Live 5-Stage Order Tracking', desc: 'Guests follow real-time progress: Placed → Cooking → Ready → Out for Delivery → Delivered.' },
      { title: 'Instant Advance Table Booking', desc: 'Guests select dining dates, time slots, guest counts, and special dietary or celebration notes.' },
      { title: 'Loyalty & 1-Click Reorders', desc: 'Saved past orders, favorite items, and stored delivery addresses make re-ordering fast and effortless.' },
      { title: 'Direct Customer Reviews & Feedback', desc: 'Collect verified star ratings and photo feedback directly to safeguard your online reputation.' }
    ],
    features: [
      'Multi-Channel Ordering & AI Smart Search (v4.0.8): Unified support for Dine-In QR ordering (via built-in QR Scanner), Curbside Takeaway, Scheduled Home Delivery with Weight Selector (kg/g/lb), and natural-language AI Smart Dish Search.',
      'HomeMenuShowcase & Showcase Details: Curated homepage carousels for featured menus, categories, dishes, combos, and deals.',
      'Dedicated CartScreen, AI Pairings & Checkout: Floating cart bar, AI Cart Recommendations ("Frequently Paired"), operating status banners, centralized tax breakdown, Coupons, Membership Perks, Loyalty Redemptions, Gift Cards, Cashback Wallet, and online Gateway Checkout.',
      'Post-Order Bill Settlement & Wallets: Settle unpaid active dine-in/QR bills anytime via OrderPayBillModal, view Gift Card QR details, Digital Membership Cards, and Cashback Wallet ledgers.',
      'Live Step-by-Step Order Tracker: Real-time visual progress timeline keeping diners informed at every preparation stage, plus digital invoice export.',
      'Digital Table Reservation Engine: Diners pick tables via Floor Plan Picker, pay optional reservation deposits, and receive instant confirmation.',
      'Multiple Saved Delivery Addresses & Dish Reviews: Store Home/Work pins and rate individual menu dishes with comments and photos.'
    ],
    faqs: [
      { question: 'Can customers order food while sitting at their table without downloading the app?', answer: 'Yes. Scanning the table QR opens the responsive web version instantly without requiring an app download, while regular diners can use the native mobile app for saved preferences.' },
      { question: 'How does live order tracking work for delivery orders?', answer: 'As the kitchen updates order status and dispatches the delivery driver, the customer’s app timeline updates in real time showing preparation, pickup, and delivery.' },
      { question: 'Can guests make special cooking requests on their orders?', answer: 'Yes. Diners can add custom preparation instructions to any dish (such as "No cilantro" or "Extra crispy") before adding to cart.' }
    ],
    ctaText: 'Explore QR Ordering',
    ctaLink: '/features/qr-code-scanning'
  },
  'automated-dns-routing': {
    id: 'automated-dns-routing',
    badge: 'Cloud DNS Engine',
    title: 'Automated Tenant Subdomain & Custom DNS Routing',
    metaTitle: 'Automated Tenant Custom Domain & Cloud DNS Routing | SavoryOps',
    metaDescription: 'Instant programmatic custom domain and subdomain provisioning. Multi-tenant restaurant SaaS branding with automated SSL routing.',
    primaryKeyword: 'Automated SaaS Domain Routing',
    secondaryKeywords: [
      'cloud SaaS routing',
      'tenant custom domain management',
      'restaurant custom domain',
      'automated subdomain provisioning',
      'multi-tenant DNS management'
    ],
    h1: 'Automated Tenant Subdomain & Custom Domain DNS Routing Engine',
    subtitle: 'Provision custom branded subdomains and custom restaurant domains instantly with programmatic cloud routing.',
    overview: 'In enterprise hospitality platforms, restaurant chains and premium operators demand their own customized web address (e.g., pos.myrestaurant.com or branch1.savoryops.com). SavoryOps includes integrated cloud DNS automation that programmatically registers and routes restaurant hostnames the instant an account is created or upgraded.',
    benefits: [
      { title: 'Zero Manual DNS Configuration', desc: 'No manual DNS record adding or server restarts needed when new restaurant locations register.' },
      { title: 'Branded Restaurant Subdomains', desc: 'Tenants instantly receive a dedicated, secure subdomain (e.g. pizzapalace.savoryops.com).' },
      { title: 'Custom Branded Domains', desc: 'Enterprise restaurant groups can connect their own branded root or subdomains.' },
      { title: 'High-Availability Cloud Scalability', desc: 'Built on redundant cloud infrastructure for 100% DNS availability and global low latency routing.' },
      { title: 'Automated SSL & Security', desc: 'Enforces HTTPS encryption across all tenant endpoints to safeguard billing and payment transactions.' }
    ],
    features: [
      'Automated Cloud DNS Engine: Automated management for creating, updating, and routing hosted domain records.',
      'Instant Subdomain Provisioning: Newly signed-up restaurant accounts instantly resolve to their assigned workspace.',
      'Custom Domain Verification: Automated validation checks for verifying third-party domain ownership.',
      'Dynamic Tenant Routing: Smart cloud routing directs traffic to the correct restaurant database automatically.',
      'Universal SSL Certificate Support: Automatic HTTPS encryption covering all subdomains and custom domains.'
    ],
    faqs: [
      { question: 'How quickly does a new tenant subdomain become active?', answer: 'Thanks to automated cloud record creation, restaurant subdomains are provisioned and active within seconds of account creation.' },
      { question: 'Can restaurant owners use their own domain name?', answer: 'Yes. On supported subscription tiers, restaurant owners can point their custom domain (e.g. order.myrestaurant.com) via a simple CNAME record.' }
    ],
    ctaText: 'Explore Cloud Platform',
    ctaLink: '/features/cloud-based-system'
  },
  'menu-engineering': {
    id: 'menu-engineering',
    badge: 'BCG Profitability Matrix',
    title: 'Menu Engineering Matrix & Dish Profitability Intelligence',
    metaTitle: 'Restaurant Menu Engineering Matrix Software (BCG Matrix) | SavoryOps',
    metaDescription: 'Maximize restaurant gross margins. Automatically categorize menu dishes into Stars, Plowhorses, Puzzles, and Dogs using live POS sales and recipe BOM food costs.',
    primaryKeyword: 'Restaurant Menu Engineering Software',
    secondaryKeywords: [
      'menu engineering matrix',
      'BCG restaurant menu matrix',
      'dish profitability analysis',
      'menu item contribution margin',
      'menu optimization software',
      'food cost margin matrix'
    ],
    h1: 'Automated Menu Engineering Matrix & Dish Profitability Intelligence',
    subtitle: 'Harness the power of the BCG Menu Matrix. Uncover which dishes generate true profit versus high-volume low-margin items, and optimize your menu for maximum revenue.',
    overview: 'Most restaurateurs make menu decisions based on gut feeling or simple sales volume, without realizing that their best-selling dish might actually have the lowest profit margin. The SavoryOps Menu Engineering Matrix combines live POS transaction data with ingredient-level Recipe BOM costs to automatically plot every dish onto the classic BCG 4-quadrant matrix: Stars, Plowhorses, Puzzles, and Dogs.',
    benefits: [
      { title: 'Identify "Stars" (High Profit, High Popularity)', desc: 'Highlight and promote dishes that diners love and that deliver maximum gross profit margin.' },
      { title: 'Re-engineer "Plowhorses" (Low Profit, High Popularity)', desc: 'Adjust portion sizes or modestly raise prices on top-selling items with slim margins to boost bottom-line revenue.' },
      { title: 'Market "Puzzles" (High Profit, Low Popularity)', desc: 'Improve menu placement, train servers to upsell, or redesign descriptions for high-margin hidden gems.' },
      { title: 'Eliminate "Dogs" (Low Profit, Low Popularity)', desc: 'Remove sluggish, unprofitable dishes that tie up ingredient capital and clutter kitchen prep lines.' },
      { title: 'Automated Margin Calculations', desc: 'No complex spreadsheet formulas—dish contribution margins calculate continuously in real time.' }
    ],
    features: [
      'Automated 4-Quadrant BCG Matrix Plotting: Visual scatter chart classifying dishes into Stars, Plowhorses, Puzzles, and Dogs.',
      'Live Contribution Margin Tracking: Real-time calculation: Selling Price minus Recipe BOM Ingredient Cost.',
      'Popularity Index Benchmarking: Compares individual dish sales volume against category average sales velocity.',
      'Price Elasticity Simulation: Test hypothetical price adjustments and review projected impact on category profitability.',
      'Category-Wise Menu Auditing: Filter the matrix by Appetizers, Entrees, Cocktails, and Desserts for focused optimization.',
      'AI Menu Optimization & Copilot Guidance: Receive automated AI menu optimization alerts and launch the AI Copilot from the report to explore price and margin improvements.'
    ],
    faqs: [
      { question: 'What is the BCG Menu Engineering Matrix?', answer: 'The BCG Menu Engineering Matrix is a proven hospitality framework that evaluates menu items based on two key metrics: Profitability (Contribution Margin) and Popularity (Sales Volume). It groups dishes into Stars (High Profit, High Sales), Plowhorses (Low Profit, High Sales), Puzzles (High Profit, Low Sales), and Dogs (Low Profit, Low Sales).' },
      { question: 'How does SavoryOps calculate dish profitability?', answer: 'SavoryOps pulls the exact ingredient consumption costs from the recipe Bill of Materials (BOM) and subtracts it from the POS selling price to calculate the true contribution margin of every dish.' },
      { question: 'What actions should I take for Plowhorse dishes?', answer: 'Plowhorses sell very well but have thin margins. Successful tactics include slightly increasing the menu price, renegotiating bulk ingredient costs with suppliers, or subtly altering recipe portions.' }
    ],
    ctaText: 'Explore Advanced Reports',
    ctaLink: '/features/advanced-reports'
  },
  'food-cost-variance': {
    id: 'food-cost-variance',
    badge: 'Food Waste Reduction',
    title: 'Food Cost Variance & Kitchen Wastage Reduction Engine',
    metaTitle: 'Restaurant Food Cost Variance & Wastage Reduction Software | SavoryOps',
    metaDescription: 'Cut restaurant food waste by up to 35%. Compare theoretical ingredient consumption with physical kitchen counts to identify shrinkage, over-portioning, and waste.',
    primaryKeyword: 'Food Cost Variance Software',
    secondaryKeywords: [
      'kitchen waste reduction software',
      'theoretical vs actual food cost',
      'restaurant culinary shrinkage',
      'food cost percentage tracker',
      'restaurant waste logging',
      'over-portioning prevention'
    ],
    h1: 'Food Cost Variance & Kitchen Wastage Reduction Engine',
    subtitle: 'Eliminate unrecorded kitchen shrinkage, control over-portioning, and recover up to 35% in culinary food waste with precision variance auditing.',
    overview: 'Culinary waste, employee theft, and over-portioning quietly steal 4% to 10% of restaurant food expenditure. The SavoryOps Food Cost Variance Engine compares theoretical ingredient consumption (calculated from recipe BOM orders) with physical pantry stock counts. Any discrepancy is flagged immediately with monetary valuations and categorized reason codes.',
    benefits: [
      { title: 'Save Up to 35% on Food Waste', desc: 'Identify kitchen prep waste, over-portioning, and pilferage before they destroy monthly profit margins.' },
      { title: 'Theoretical vs. Actual Variance', desc: 'Compare exact ingredient amounts that should have been used against actual physical pantry audits.' },
      { title: 'Categorized Reason Codes', desc: 'Track why inventory was lost: Spoilage, Kitchen Burns, Expired Dates, Spillage, Tasting, or Unaccounted Shrink.' },
      { title: 'Staff Portion Discipline', desc: 'Spot patterns of line cook over-portioning or unchecked kitchen staff snacking.' },
      { title: 'Monetary Valuation of Waste', desc: 'View the exact dollar amount of discarded raw ingredients per shift, day, and month.' }
    ],
    features: [
      'Theoretical vs. Actual Consumption Comparison: Automated variance audits comparing recipe sales with physical stock counts.',
      'Waste & Spoilage Log Book: Digital logging of spoiled produce, burned steaks, spilled sauces, and expired items.',
      'Daily Variance Discrepancy Alerts: Immediate notifications when ingredient variance exceeds safe percentage thresholds.',
      'Staff Accountability Tracking: Logs the kitchen shift and employee who recorded or caused the waste incident.',
      'Supplier Quality Returns: Record and credit deliveries that arrived spoiled or substandard from vendors.',
      'Food Cost Percentage KPI Tracking: Continuous monitoring of your target food cost percentage (e.g. 28% to 32%).'
    ],
    faqs: [
      { question: 'What is theoretical vs. actual food cost variance?', answer: 'Theoretical food cost is the ideal cost of ingredients that should have been consumed based on your POS sales and recipe BOMs. Actual food cost is the real quantity of ingredients depleted from your storage rooms. The difference between the two is your variance—caused by waste, over-portioning, spillage, or theft.' },
      { question: 'How does SavoryOps help reduce food waste by up to 35%?', answer: 'By making every gram and milliliter accountable. When cooks know that ingredient usage is tracked against dish sales, over-portioning stops, prep waste is reported and minimized, and shrinkage is virtually eliminated.' }
    ],
    ctaText: 'Explore Food Cost Guide',
    ctaLink: '/resources/food-cost-percentage-guide'
  },
  'day-close-register': {
    id: 'day-close-register',
    badge: 'Cash Drawer & Z-Reports',
    title: 'Restaurant Day-End Register Closing & Z-Report Reconciliation',
    metaTitle: 'Restaurant Day-End Register Closing & Cash Drawer Reconciliation | SavoryOps',
    metaDescription: 'Eliminate register discrepancies with SavoryOps Day-Close. Opening float counts, cash/card/UPI settlements, manager void audits, and automated Z-Report generation.',
    primaryKeyword: 'Restaurant Day-End Register Closing',
    secondaryKeywords: [
      'restaurant day close report',
      'z report restaurant',
      'pos register reconciliation',
      'cash drawer reconciliation',
      'shift handover restaurant',
      'end of day sales summary',
      'cash float tracking',
      'pos tender balancing'
    ],
    h1: 'Restaurant Day-End Register Closing & Z-Report Balancing Engine',
    subtitle: 'Reconcile daily cash drawers, audit digital payment settlements, review manager discounts/voids, and generate audit-ready Z-Reports with zero discrepancies.',
    overview: 'High-volume restaurant service requires rigorous end-of-shift accountability. From cash float mismatches to unrecorded register payouts and discrepancies between credit card gateway settlements and POS receipts, manual day-close accounting leaves room for costly errors and internal theft. The SavoryOps Day-Close & Register Reconciliation module digitizes the entire register closing workflow. Cashiers count physical currency, declare till balances, and the system automatically matches tender against recorded sales—highlighting variances down to the cent.',
    benefits: [
      { title: 'Zero Cash Discrepancies', desc: 'Blind cash counts enforce staff honesty: cashiers count bills and coins before the system reveals recorded POS totals.' },
      { title: 'Automated Z-Report Generation', desc: 'Instantly produce statutory Z-Reports compiling gross sales, net revenue, taxes, discounts, refunds, and tender breakdowns.' },
      { title: 'Multi-Tender Balancing', desc: 'Reconcile cash, credit cards, debit cards, UPI, digital wallets, and room charges in dedicated settlement ledgers.' },
      { title: 'Float & Payout Auditing', desc: 'Track opening morning float, mid-shift cash drops, petty cash expense payouts, and closing deposits.' },
      { title: 'Manager Void & Discount Audit', desc: 'Review every discounted bill, refunded item, and voided KOT authorized throughout the shift to prevent collusion.' },
      { title: 'Multi-Branch Fiscal Lock', desc: 'Lock the fiscal business day across all terminals to prevent backdated order tampering and ensure clean books.' }
    ],
    features: [
      'Opening Cash Float & Station Shift Setup: Select the POS station and operator, declare initial till float, and open daily-numbered shifts per register across Owner Web POS, Public POS, and the Cashier Employee App.',
      'Mid-Shift Cash In / Cash Out Movements: Record petty cash top-ups (CASH_IN) and vendor/expense payouts (CASH_OUT) with mandatory reasons and employee attribution.',
      'Live Drawer Summary & Blind Register Counting: View real-time expected cash while enforcing blind physical currency counting at shift close to eliminate bias.',
      'Automated Discrepancy Calculation: Instant surplus/shortage calculation comparing actual counted cash against opening float + cash sales + cash-in - cash-out - cash refunds.',
      'Comprehensive Multi-Payment Reconciliation: Detailed tender breakdown across Cash, Card, Online/UPI, and Other payment modes.',
      'Executive Shift & Day-Close Z-Report: 1-click viewing and printing of official Z-Report slips from POS modals, Cashier mobile app, or the dedicated Register Shift Report.',
      'Shift-Wise & Station-Wise Closures: Run multiple shift handovers per POS station throughout the day with daily per-station shift resets in the branch timezone.',
      'Historical Register Shift Archive: Filterable Register Shift Report across stations, status, and date ranges with KPI cards and itemized Z-Report drilldowns.'
    ],
    faqs: [
      { question: 'What is the difference between an X-Report and a Z-Report in SavoryOps?', answer: 'An X-Report is an interim, mid-shift sales reading that can be run anytime without resetting register counters or locking the shift. A Z-Report is the final end-of-day register closure report that balances tenders, records cash variances, and locks the business day for accounting and tax records.' },
      { question: 'What is a blind cash count and why is it important?', answer: 'A blind count means the cashier enters physical bill and coin counts into the system without knowing the POS recorded total in advance. This prevents cashiers from guessing or pocketing minor overages, guaranteeing 100% financial transparency.' },
      { question: 'Can multiple cashiers run separate shift closings on the same terminal?', answer: 'Yes. SavoryOps supports multi-shift workflows. Shift 1 can balance and close out at 3:00 PM with their own cashier settlement report, and Shift 2 opens a fresh drawer with their own opening float.' }
    ],
    ctaText: 'Explore Financial Reports',
    ctaLink: '/features/advanced-reports'
  },
  'delivery-driver-dispatch': {
    id: 'delivery-driver-dispatch',
    badge: 'In-House Fleet Management',
    title: 'In-House Restaurant Delivery Fleet Dispatch & Driver Tracking',
    metaTitle: 'Restaurant Delivery Fleet Dispatch & Driver Tracking Software | SavoryOps',
    metaDescription: 'Eliminate third-party aggregator commissions. Dispatch orders to your in-house delivery fleet, track turn-by-turn routes, manage cash on delivery (COD), and analyze driver performance.',
    primaryKeyword: 'Restaurant Delivery Dispatch Software',
    secondaryKeywords: [
      'in-house delivery fleet management',
      'restaurant driver tracking app',
      'food delivery dispatch system',
      'doorstep delivery routing',
      'cod cash on delivery reconciliation',
      'driver turnaround time report',
      'restaurant fleet management'
    ],
    h1: 'In-House Delivery Fleet Dispatch & Real-Time Driver Tracking Engine',
    subtitle: 'Assign delivery orders in 1 click, route drivers with Google Maps navigation, collect doorstep Cash on Delivery (COD), and monitor fleet delivery speed.',
    overview: 'Third-party delivery aggregators charge up to 30% in punishing commissions, taking away your restaurant margins and customer relationships. The SavoryOps In-House Delivery Dispatch module gives you complete control over your own delivery operations. From the POS order terminal or dispatcher screen, assign orders to available drivers, monitor dispatch-to-door transit times, provide turn-by-turn map navigation on the Employee Mobile App, and reconcile collected Cash on Delivery (COD) seamlessly.',
    benefits: [
      { title: 'Save Up to 30% on Commissions', desc: 'Fulfill direct website and mobile app delivery orders with your own drivers and keep 100% of your gross margins.' },
      { title: '1-Tap Order Dispatching', desc: 'Assign packed orders to available drivers from the POS terminal, dispatcher console, or Head Chef expo station.' },
      { title: 'Dedicated Driver Mobile Workflow', desc: 'Drivers receive instant order alerts, customer addresses, phone calling shortcuts, and map routing on the Employee App.' },
      { title: 'Accurate Cash on Delivery (COD) Balancing', desc: 'Track cash collected at customer doorsteps and reconcile balances against the cashier register at shift end.' },
      { title: 'Live 5-Stage Customer Tracking', desc: 'Keep diners informed with real-time updates: Placed → In Kitchen → Packed → Out for Delivery → Delivered.' },
      { title: 'Fleet Speed & Productivity Metrics', desc: 'Identify top-performing drivers, track average trip durations, and optimize delivery zone radii.' }
    ],
    features: [
      'Visual Dispatcher Queue: Real-time board showing active delivery orders, assigned drivers, transit times, and unassigned tickets.',
      'Driver Mobile App Integration: In-app turn-by-turn navigation, 1-click customer phone dialer, gate access instructions, and delivery confirmation.',
      'Cash on Delivery (COD) Management: Track driver-held cash balances and reconcile tender upon return to the restaurant.',
      'Delivery Zone & Radius Configuration: Define delivery radii, minimum order thresholds, and neighborhood delivery charges per branch.',
      'Driver Turnaround Analytics Report: Measure dispatch speed, transit duration, on-time percentage, and orders delivered per hour.',
      'Contactless Doorstep Proof of Delivery: Mark orders as delivered with customer signature or driver timestamp verification.'
    ],
    faqs: [
      { question: 'Do my delivery drivers need separate hardware or devices?', answer: 'No. Delivery drivers simply install the SavoryOps Employee App on their Android or iOS smartphone. Logging in with their driver credentials automatically presents the optimized delivery screen.' },
      { question: 'How does Cash on Delivery (COD) reconciliation work?', answer: 'When an order is marked as Cash on Delivery, the system logs the exact payable amount against the assigned driver. Upon returning to the restaurant, the cashier opens the Driver Reconciliation screen, accepts the cash, and balances the order.' },
      { question: 'Can customers track their delivery driver in real time?', answer: 'Yes. Diners using the SavoryOps User Website or Customer Mobile App receive live status notifications and step-by-step order progress tracking.' }
    ],
    ctaText: 'Explore Employee App',
    ctaLink: '/features/employee-mobile-app'
  },
  'deals-and-bundles': {
    id: 'deals-and-bundles',
    badge: 'Average Ticket Maximizer',
    title: 'Restaurant Combo Deals, Meal Bundles & Package Engine',
    metaTitle: 'Restaurant Combo Meals & Deals Bundle Management Software | SavoryOps',
    metaDescription: 'Maximize restaurant average order value with SavoryOps Deals & Bundles. Build customizable combos, fixed value packs, meal bundles with recipe BOM depletion, and lunch special promotions.',
    primaryKeyword: 'Restaurant Combo Meals and Deals Software',
    secondaryKeywords: [
      'restaurant meal bundles',
      'combo meal builder pos',
      'value pack restaurant promotion',
      'fixed price set menu',
      'customizable combo deals',
      'average order value boost',
      'bundle recipe bom depletion'
    ],
    h1: 'Dynamic Combo Deals, Meal Bundles & Value Package Engine',
    subtitle: 'Create customizable meal combinations, fixed-price family bundles, lunch specials, and happy hour packages that skyrocket average basket size.',
    overview: 'Diners love bundled value, and operators love higher average ticket sizes. The SavoryOps Deals & Bundles engine empowers restaurateurs to construct sophisticated promotional packages in minutes. Whether configuring fixed set menus (Burger + Fries + Drink for $14.99), flexible multi-step bundles (Choose 1 Appetizer, 2 Entrees, and 1 Dessert), or premium modifier upgrades (+ $2.00 for truffle fries), SavoryOps ensures seamless POS cashier selection and accurate ingredient recipe depletion.',
    benefits: [
      { title: 'Skyrocket Average Ticket Size', desc: 'Incentivize diners to spend more per visit with attractive, high-margin combos and bundled pairings.' },
      { title: 'Customizable Multi-Choice Bundles', desc: 'Allow customers to pick their preferred mains, sides, and beverages with step-by-step modifier flows.' },
      { title: 'Accurate Recipe BOM Stock Depletion', desc: 'Each component selected in a combo automatically deducts the exact raw ingredients from inventory in real time.' },
      { title: 'Dynamic Modifier Upgrade Fees', desc: 'Upsell premium sides and drinks with automated incremental pricing (e.g. +$1.50 for waffle fries).' },
      { title: 'Scheduled Time & Day Availability', desc: 'Set automated launch and expiry rules for Lunch Specials (Mon-Fri 11am-2pm) or Weekend Family Feasts.' },
      { title: 'Bundle Margin & Profit Analytics', desc: 'Track sales velocity, contribution margins, and most popular bundle configurations to optimize profitability.' }
    ],
    features: [
      'Multi-Tier Bundle Creator: Build fixed combos or flexible packages with item quantities and unlimited round flags.',
      'Timezone-Aware Availability Scheduling: Configure Always, Weekly day-of-week schedules, or Custom Date promotional windows evaluated automatically in the branch local timezone.',
      'Meal Session & Order-Type Gating: Restrict Unlimited Meals to Breakfast, Lunch, or Dinner sessions and enforce Dine-In / Quick Order eligibility at checkout.',
      'Multi-Station KOT Splitting & Order Consolidation: Route individual bundle sub-items to their assigned kitchen/bar stations while consolidating split deal rows cleanly on customer order details and invoices.',
      'Dynamic Homepage Menu Showcases: Spotlight curated Menu, Category, Item, Combo, and Unlimited Meal sections directly on your Customer App and Restaurant Website.',
      'Recipe-Level Inventory Depletion: Automatically depletes ingredient inventories based on the specific items chosen inside the bundle.'
    ],
    faqs: [
      { question: 'Can customers customize items inside a combo deal?', answer: 'Yes. SavoryOps supports both fixed bundles and flexible customizable combos. For example, in a "Family Meal Deal", the customer can choose 2 pizzas from a selected list, 1 appetizer, and 2 soda flavors.' },
      { question: 'Does a combo bundle correctly deplete raw ingredients in inventory?', answer: 'Yes. SavoryOps links each combo component to its underlying recipe Bill of Materials (BOM). When a combo is sold, the system deducts the precise ingredients for the chosen items.' }
    ],
    ctaText: 'Explore Menu Management',
    ctaLink: '/features/menu-management'
  },
  'public-kot-display': {
    id: 'public-kot-display',
    badge: 'Standalone Kitchen Monitor',
    title: 'Public Kitchen Display Screen (KDS) & Wall-Mounted KOT Display',
    metaTitle: 'Standalone Kitchen Display Screen & Public KOT Live Display | SavoryOps',
    metaDescription: 'Mount any smart TV, tablet, or monitor in your kitchen with SavoryOps Public KOT Display. Zero-login setup, real-time ticket streaming, acoustic chimes, and color urgency timers.',
    primaryKeyword: 'Public Kitchen Order Ticket Display',
    secondaryKeywords: [
      'standalone kitchen display system',
      'public kot display',
      'live kitchen screen monitor',
      'wall mounted kitchen display',
      'restaurant bump bar screen',
      'paperless kitchen monitor',
      'expo station display'
    ],
    h1: 'Zero-Login Public Kitchen Display (KDS) & Wall-Mounted Screen',
    subtitle: 'Streamline kitchen communication with zero-login live displays. Mount on any browser-enabled screen, smart TV, or tablet with real-time ticket sync and audio alerts.',
    overview: 'Commercial kitchens are fast, hot, and noisy environments where logging in with passwords and managing app sessions causes friction. The SavoryOps Public KDS Display provides a frictionless, dedicated kitchen monitor that runs on any smart TV, HDMI monitor, or tablet. Just open the dedicated secure URL, and the kitchen screen stays live 24/7—streaming incoming tickets, flashing color-coded urgency timers, and playing acoustic alerts whenever a new order is fired.',
    benefits: [
      { title: 'Zero Login Friction', desc: 'Launch directly via a secure dedicated URL on any kitchen monitor, smart TV, or mounted tablet without needing staff user accounts.' },
      { title: 'Hardware-Agnostic Setup', desc: 'Save thousands on proprietary hardware. Works on standard Android TVs, Fire TV sticks, iPads, or budget commercial monitors.' },
      { title: 'Acoustic Chime Alerts', desc: 'Plays distinct audio notification sounds when new tickets arrive so line cooks never miss an incoming order during rush hours.' },
      { title: 'Color-Coded Cook Urgency', desc: 'Tickets automatically transition from Green (Fresh) to Amber (Warning) and Red (Urgent) based on elapsed prep minutes.' },
      { title: 'Station-Specific Filtering', desc: 'Display all kitchen orders or filter by station: Grill Line, Fry Station, Cold Prep & Salads, Pizza Oven, or Bar.' },
      { title: 'High-Contrast Kitchen Visibility', desc: 'Engineered with large high-contrast fonts, clear order type badges (Dine-in, Takeaway, Delivery), and allergy highlights visible from 15 feet away.' }
    ],
    features: [
      '24/7 Always-On Live Ticket Stream: Real-time polling and station-specific Public KDS links display orders the instant they are placed on POS, Employee App, or QR menus.',
      'Menu-Assigned Kitchen & Bar Routing: Configure named, color-coded KOT stations and assign specific menus so Grill, Tandoor, Chinese, or Bar screens only show relevant items—including split Combo sub-items.',
      'Interactive 2-Way Ticket Bumping & Item Checklists: Chefs tap individual dish checklists and bump tickets sequentially through Open → Confirmed → Running → Ready to Serve.',
      'Recall Completed & Cancelled KOT Modals: Review recently bumped or voided tickets and restore accidentally bumped orders back to active preparation.',
      'Web Bluetooth ESC/POS Auto-Printing & Acoustic Chimes: Connect thermal kitchen printers directly from the browser for automatic KOT printing alongside audible rush-hour chimes.',
      'Visual Urgency Timers & Diet Badges: Live elapsed minute counters color-code tickets (Green → Amber → Red) with clear Veg/Non-Veg indicators and modifier badges.',
      'Full-Screen Kiosk Mode & Order Type Filtering: Filter tickets by Dine-In, Takeaway, Delivery, or Quick Order in distraction-free full-screen mode.'
    ],
    faqs: [
      { question: 'What hardware do I need to run the Public KOT Display?', answer: 'Any device with a modern web browser! You can use an inexpensive Smart TV, a TV with a Fire Stick / Google Chromecast, an Android tablet, an iPad, or a standard PC monitor.' },
      { question: 'Do kitchen cooks need to remember a username and password?', answer: 'No. The Public KOT Display operates via a secure branch-specific URL with token authentication, meaning staff never have to type passwords on grease-covered keyboards or touchscreens.' },
      { question: 'Can I have multiple screens for different kitchen sections?', answer: 'Yes. You can open separate screens filtered for specific preparation stations, such as Grill Station, Pizza Station, Bar & Beverages, and a Master Expo screen for the Head Chef.' }
    ],
    ctaText: 'Explore Kitchen Display System',
    ctaLink: '/features/kitchen-display-system'
  },
  'dedicated-restaurant-website': {
    id: 'dedicated-restaurant-website',
    badge: 'White-Label Storefront',
    title: 'Restaurant-Wise Dedicated Online Ordering Website & Storefront',
    metaTitle: 'Dedicated Restaurant Website & Online Ordering Storefront | SavoryOps',
    metaDescription: 'Every restaurant receives its own dedicated, white-labeled online ordering website. 100% direct commission-free orders, digital table reservations, custom subdomains, and visual menus.',
    primaryKeyword: 'Dedicated Restaurant Website',
    secondaryKeywords: [
      'restaurant wise dedicated website',
      'white label restaurant website',
      'dedicated online ordering website',
      'commission free restaurant website',
      'custom domain restaurant ordering',
      'restaurant branded storefront',
      'direct customer ordering portal',
      'online food ordering website'
    ],
    h1: 'Restaurant-Wise Dedicated Online Ordering Website & Brand Storefront',
    subtitle: 'Give your restaurant its own standalone, white-labeled website with direct commission-free ordering, real-time table reservations, visual interactive menus, and custom domain routing.',
    overview: 'Third-party delivery platforms hide your brand, charge 15% to 30% commissions, and withhold your customer contact data. With SavoryOps, every onboarded restaurant automatically gets its own dedicated, standalone customer storefront website (powered by SavoryOps User Website). Diners visit your independent domain or subdomain (e.g. order.yourbrand.com), browse your mouthwatering photo menus, customize dishes with modifiers, place direct takeaway or doorstep delivery orders, book dining tables, and track orders in real time—with zero middleman commissions.',
    benefits: [
      { title: '100% White-Label Brand Identity', desc: 'Your own logo, custom colors, brand story, chef philosophy, and hero banners. No third-party marketplace logos or competitor dish suggestions.' },
      { title: 'Zero Commission Fees (Save 15-30%)', desc: 'Accept direct online delivery and takeaway orders without paying crippling commissions to food delivery aggregators.' },
      { title: 'Custom Subdomain & Custom Domains', desc: 'Host on a dedicated subdomain (yourbrand.savoryops.com) or map your own custom domain (order.yourbrand.com) with automated SSL.' },
      { title: 'Online Table Reservations Engine', desc: 'Guests can reserve dining tables in advance with date, time slot, party size, seating preferences, and special celebration notes.' },
      { title: 'Direct Customer Data Ownership', desc: 'Build your own diner database with guest names, verified emails, phone numbers, delivery addresses, and ordering habits for direct marketing.' },
      { title: 'Complete Owner Control via Owner Panel', desc: 'Manage your website status (Online/Maintenance), customize homepage showcases, announcement marquees, and About Us pillars directly from the Owner Web portal.' }
    ],
    features: [
      'Dedicated Brand Storefront Architecture: Fully isolated web portal engineered specifically for your restaurant with zero marketplace distractions.',
      'Direct Multi-Channel Ordering: Diners choose between Doorstep Delivery (with saved addresses & pins), Takeaway Pickup, or Contactless Dine-In ordering.',
      'Visual Interactive Menu & AI Smart Search: Rich photo menus categorized by courses with dietary badges (Vegan, Halal, Gluten-Free), spice levels, natural-language AI Smart Search, and AI Cart Pairing suggestions.',
      'Multi-Step Modifier & Add-on Customizer: Guests customize dishes with sauces, toppings, portion sizes, preparation temperatures, and cooking notes.',
      'Homepage Showcases & Deals Filtering: Curate highlighted carousels for Chef Specials, Category Spotlights, Combo Meal Bundles, and Unlimited Buffets with timezone-aware deal filtering.',
      'Coupons, Loyalty, Memberships, Gift Cards & Cashback: Diners apply Coupons, redeem Loyalty points, use Membership VIP perks, purchase/redeem Gift Cards, and spend Cashback Wallet balances with full wallet ledger history.',
      'Online Table Booking & Post-Order Bill Pay: Self-service table booking with visual Floor Plan Picker and deposits, plus OrderPayBillModal to pay unpaid active dine-in/QR orders directly from Order Details.',
      'Online Gateway Checkout & Live 5-Stage Tracker: Pay via Stripe, Razorpay, or PayPal and track orders in real time from Placed → Delivered.',
      'Digital Tax Invoice Generation: 1-click download of beautifully styled, branded HTML/PDF tax invoices for orders and memberships.',
      'Promotional Banners & Newsletter Subscribers: Manage hero banners, announcement bars, and direct email subscriber campaigns from the Owner Panel.',
      'Verified Reviews & Star Ratings: Collect verified guest reviews, ratings, and feedback directly on menu items to build diner social proof.'
    ],
    faqs: [
      { question: 'Is this a shared marketplace or my restaurant’s own dedicated website?', answer: 'It is 100% your own dedicated separate website! Only your restaurant’s menu, brand, photos, and policies are shown. Unlike third-party delivery apps, your customers will never see competitor restaurants or distracting ads.' },
      { question: 'Can I use my own custom domain for the website?', answer: 'Yes. You can use your own custom domain (such as order.yourrestaurant.com or yourrestaurant.com) or use a free branded subdomain (yourbrand.savoryops.com) with automated SSL encryption.' },
      { question: 'Do I need web design or coding skills to manage my website?', answer: 'Not at all. You can easily manage your website from the SavoryOps Owner Panel: toggle website visibility, update About Us stories, add top announcement banners, and feature special dishes in minutes without touching any code.' },
      { question: 'Does the dedicated website connect directly to the kitchen KOT and POS?', answer: 'Yes! Every order placed on your dedicated website instantly rings into your SavoryOps POS and automatically prints or streams directly to your kitchen KDS / KOT screens in real time.' },
      { question: 'Are table reservations integrated with the dining floor plan?', answer: 'Absolutely. When a customer books a table through your dedicated website, the reservation immediately syncs with your Host Stand on the Employee Mobile App and the Owner Panel floor plan.' }
    ],
    ctaText: 'Explore System Ecosystem',
    ctaLink: '/features'
  },
  'whatsapp-notifications': {
    id: 'whatsapp-notifications',
    badge: 'Meta WhatsApp Cloud API',
    title: 'Automated WhatsApp Order Notifications & Alerts',
    metaTitle: 'Automated WhatsApp Restaurant Order Notifications & Status Alerts | SavoryOps',
    metaDescription: 'Send automated WhatsApp alerts for orders, KOT status, out-for-delivery updates, and instant digital invoice links using official Meta WhatsApp Cloud API v21.0.',
    primaryKeyword: 'WhatsApp Restaurant Order Notifications',
    secondaryKeywords: [
      'whatsapp food ordering notifications',
      'restaurant whatsapp bot',
      'whatsapp order updates',
      'whatsapp invoice link',
      'automated whatsapp messages for restaurants',
      'meta cloud api whatsapp restaurant',
      'order status on whatsapp'
    ],
    h1: 'Automated WhatsApp Order Lifecycle Notifications & Real-Time Alerts',
    subtitle: 'Keep guests updated from kitchen to doorstep with automated WhatsApp notifications, live order status tracking, and 1-click digital PDF tax invoices.',
    overview: 'Text messages get lost and mobile app downloads have 80% drop-off. WhatsApp is where your diners live. SavoryOps integrates directly with the official Meta WhatsApp Cloud API (v21.0) to deliver instant, automated notifications directly to your customers\' WhatsApp chats. The moment an order is confirmed, begins preparation in the kitchen, gets packed, or heads out with a delivery driver, your customer receives a beautifully formatted WhatsApp update with estimated arrival times and clickable digital invoice links—delivering a 5-star customer experience with zero app downloads.',
    benefits: [
      { title: 'Zero Friction & 98% Open Rates', desc: 'Reach customers where they already spend time, achieving near-100% open rates and reducing "where is my order" phone inquiries by 85%.' },
      { title: 'Automatic Lifecycle Triggers', desc: 'Updates dispatch automatically when POS or KOT kitchen statuses change: Placed, Preparing, Ready, Out for Delivery, Completed, or Cancelled.' },
      { title: 'Clickable Digital PDF Invoices', desc: 'Send customers a direct, secure link to view and download their official digital tax invoice straight inside WhatsApp.' },
      { title: 'Order Cancellation Transparency', desc: 'If an item or order is cancelled, customers immediately receive an informative WhatsApp message explaining the reason and refund status.' },
      { title: 'Owner Subscription Alerts', desc: 'Restaurant owners receive instant WhatsApp alerts when new subscription plans, branches, or addon licenses are purchased.' },
      { title: 'Meta Enterprise Security & Compliance', desc: 'Operates on official Meta WhatsApp Cloud API endpoints with end-to-end encryption and verified sender security.' }
    ],
    features: [
      'Official Meta WhatsApp Cloud API (v21.0) Integration: High-speed, enterprise-grade message delivery with zero dependence on unreliable third-party scrapers.',
      'Automated Order Confirmation: Guests receive instant order summaries, order IDs, estimated preparation times, and venue contact numbers.',
      'Kitchen Preparation & Ready Alerts: Send real-time notifications when the kitchen begins preparation and when the food is freshly boxed and ready for counter pickup.',
      'Doorstep Delivery Dispatch Updates: Real-time notification when a delivery driver is assigned and dispatched with live driver tracking.',
      'Digital Tax Invoice PDF Delivery: Automated WhatsApp message containing the direct link to the branded HTML and PDF tax invoice.',
      'Order Cancellation & Refund Advisories: Transparent updates with itemized audit cancellation reasons, ensuring clear communication.',
      'Multi-Currency & Localized Formatting: Currency amounts, decimal formats, and date/time displays automatically match your venue\'s country configuration.',
      'Multi-Branch WhatsApp Sender Configuration: Support for multi-branch dining brands and central commissary groups.',
      'Zero-App Diner Experience: Customers get the luxury of live order tracking without being forced to download an app from an app store.',
      'Owner Subscription & Venue Alerts: Instant notifications to restaurant owners on plan activations, renewals, and branch updates.'
    ],
    faqs: [
      { question: 'Do diners need to install any app to receive WhatsApp updates?', answer: 'No! That is the greatest advantage. Any guest who enters their phone number during dine-in, takeaway, or online ordering will automatically receive real-time updates directly in their existing WhatsApp app.' },
      { question: 'Is this using the official Meta WhatsApp Cloud API?', answer: 'Yes. SavoryOps connects directly to the official Meta WhatsApp Cloud API (v21.0). There is no risky unofficial WhatsApp Web automation or third-party scraping involved.' },
      { question: 'What order events trigger automated WhatsApp messages?', answer: 'SavoryOps sends automated WhatsApp alerts on: 1) Order Placed & Confirmed, 2) Kitchen Preparation Started, 3) Food Ready / Packed for Pickup, 4) Order Dispatched with Delivery Driver, 5) Order Delivered / Completed, and 6) Order Cancelled with reason.' },
      { question: 'Can customers view their digital invoice on WhatsApp?', answer: 'Yes. Every WhatsApp completion notification includes a direct clickable link to the customer\'s secure, branded digital invoice for easy downloading or expensing.' },
      { question: 'Can restaurant owners receive WhatsApp alerts as well?', answer: 'Yes! Restaurant owners receive automated WhatsApp notifications when new SaaS subscription plans are activated, renewed, or upgraded.' }
    ],
    ctaText: 'Explore Notification Features',
    ctaLink: '/features'
  },
  'push-notifications': {
    id: 'push-notifications',
    badge: 'Firebase FCM & Expo Push',
    title: 'Real-Time Push Notifications & Central Alert Hub',
    metaTitle: 'Real-Time Push Notifications & Central Alert Center | SavoryOps',
    metaDescription: 'Synchronize your restaurant with real-time push notifications powered by Firebase Cloud Messaging and Expo Push across Web, Mobile, and Kitchen displays.',
    primaryKeyword: 'Restaurant Push Notifications',
    secondaryKeywords: [
      'real time kitchen push notifications',
      'firebase fcm restaurant alerts',
      'expo push notifications food app',
      'restaurant notification center',
      'order sound chime alerts',
      'waiter mobile push notification',
      'chef kds alerts'
    ],
    h1: 'Real-Time Push Notifications & Centralized Multi-Channel Alert Hub',
    subtitle: 'Instant audible sound chimes, unread badge counters, and real-time push alerts across Owner Web, Customer Website, Employee App, and Diner App.',
    overview: 'Seconds matter in commercial restaurant operations. A missed order at the counter or an unread modification in the kitchen directly impacts table turnover and customer satisfaction. The SavoryOps Real-Time Push Notification Engine is powered by Firebase Cloud Messaging (FCM) and Expo Push, orchestrating synchronized instant alerts across your web portals, handheld staff terminals, kitchen displays, and diner mobile apps. With acoustic order bells, persistent notification centers, and cross-tab synchronization, your entire team stays coordinated without a single delay.',
    benefits: [
      { title: 'Sub-Second Kitchen & Staff Alerts', desc: 'Incoming orders and KOT tickets trigger instantly on waiter and chef screens with audible chimes to ensure zero missed tickets.' },
      { title: 'Universal Centralized Notification Hub', desc: 'Dedicated notification bell and inbox on Owner Web, Customer Website, and Mobile Apps with unread counts and mark-as-read.' },
      { title: 'Cross-Tab & Multi-Device Sync', desc: 'Read notifications on one browser tab or tablet and your unread badge clears everywhere in real time.' },
      { title: 'Role-Targeted Operational Dispatching', desc: 'Waiters get table calls, chefs get station KOTs, hosts get reservation arrivals, and cashiers get payment alerts.' },
      { title: 'Automated Low-Stock Threshold Alarms', desc: 'When pantry ingredients hit minimum safety levels, stock managers receive instant notifications before stockouts occur.' },
      { title: 'Diner Engagement & Status Updates', desc: 'Diners receive lock-screen push alerts as their meal transitions from kitchen preparation to packaging and doorstep delivery.' }
    ],
    features: [
      'Cross-Platform Firebase Cloud Messaging (FCM): High-reliability Google FCM architecture powering web push notifications and background device wakeup.',
      'Native Expo Push Notification Integration: Instant mobile push notifications on iOS and Android for the 6-in-1 Employee App and Customer App.',
      'Acoustic Order & Chime Notifications: Configurable audio alerts (classic order bell, kitchen chime, buzzer) for loud restaurant kitchens.',
      'Persistent In-App Notification Center: View historical notifications grouped by date, category, and read/unread status with shimmer loading.',
      'Chef Station KOT Routing Alerts: Line chefs receive targeted station alerts (Grill, Fryer, Pantry, Bar) only for dishes assigned to their kitchen station.',
      'Host Stand Table Reservation Alerts: Front-of-house hosts get instant push notifications when online guests submit, reschedule, or cancel reservations.',
      'Delivery Driver Dispatch Notifications: Delivery drivers receive instant push notifications with customer addresses, phone links, and special directions.',
      'Real-Time Low Inventory Stock Warnings: Automatic stock depletion alerts notify owners when high-velocity ingredients need immediate vendor reordering.',
      'Subscription Expiry & Renewal Alerts: Restaurant owners receive automated billing and plan renewal reminders before expiry.',
      'Offline Queue & Retry Resilience: Push tokens are automatically refreshed and pruned to maintain high delivery rates even on flaky kitchen Wi-Fi.'
    ],
    faqs: [
      { question: 'Do push notifications work when the staff app is running in the background?', answer: 'Yes! Thanks to native Expo Push and Firebase Cloud Messaging background handlers, staff receive vibration and acoustic notifications even when their device screen is locked or the app is minimized.' },
      { question: 'Can kitchen cooks hear incoming orders in loud environments?', answer: 'Yes. The system plays audible sound chimes upon receiving new tickets, ensuring chefs and cashiers are alerted immediately during busy rushes.' },
      { question: 'How does the notification center handle multiple browser tabs?', answer: 'SavoryOps features cross-tab synchronization. When you open or clear notifications in one tab, the unread badge updates across all open browser sessions in real time.' },
      { question: 'Can waiters receive notifications when dishes are marked ready by the kitchen?', answer: 'Yes. When a line chef bumps a dish as Ready on the KDS, the assigned waiter immediately receives a push notification on their handheld mobile app indicating table number and ready dishes.' },
      { question: 'Do diners receive push notifications for table reservations?', answer: 'Yes. Guests who reserve tables through the customer website or mobile app receive instant push notifications confirming reservation acceptance or updates.' }
    ],
    ctaText: 'Explore Mobile & Web Apps',
    ctaLink: '/features/employee-mobile-app'
  },
  'otp-phone-login': {
    id: 'otp-phone-login',
    badge: 'Passwordless AWS SNS SMS',
    title: 'Passwordless Phone Number & SMS OTP Login',
    metaTitle: 'Passwordless Phone Number & SMS OTP Authentication | SavoryOps',
    metaDescription: 'Eliminate password friction with SavoryOps passwordless SMS OTP login powered by AWS SNS for diners, cashiers, waiters, and kitchen staff.',
    primaryKeyword: 'Restaurant Phone OTP Login',
    secondaryKeywords: [
      'passwordless restaurant login',
      'sms otp food ordering',
      'aws sns otp authentication',
      'phone number sign in restaurant app',
      'fast checkout otp',
      'waiter phone sign in'
    ],
    h1: 'Passwordless Phone Number & AWS SNS SMS OTP Authentication',
    subtitle: 'Deliver a friction-free dining experience. Diners and staff sign in seamlessly with just their mobile number and a secure 6-digit cryptographic SMS OTP.',
    overview: 'Complicated passwords and forgotten credentials are the #1 cause of cart abandonment in online food ordering. Customers seated at a busy table don\'t want to create passwords, verify complex emails, or solve captchas just to order food. SavoryOps eliminates password friction across the Customer Website, Diner Mobile App, and Staff Mobile App with automated Phone Number + SMS OTP Authentication powered by enterprise AWS Simple Notification Service (SNS). Enter your phone number, receive a 6-digit code in seconds, and start dining or working immediately.',
    benefits: [
      { title: '3x Higher Conversion & Zero Cart Drop-Off', desc: 'Guests order faster without password prompts, leading to higher average order volumes and zero login frustration.' },
      { title: 'Frictionless Table-Side QR Dining', desc: 'Diners sit down, scan table QR, enter mobile number, verify OTP, and place orders in under 30 seconds.' },
      { title: 'Instant Staff Onboarding', desc: 'Front-of-house staff and delivery drivers authenticate with their registered mobile number with zero password resets needed.' },
      { title: 'Enterprise AWS SNS Cloud Reliability', desc: 'Messages deliver with carrier-grade priority routing across international telecom networks.' },
      { title: 'Cryptographic 6-Digit Security', desc: 'Automated 5-minute code expiration, brute-force rate-limiting, and memory-safe validation prevent abuse.' },
      { title: 'Automatic Profile Creation', desc: 'New guests automatically receive a customer account with saved delivery addresses, order history, and reordering perks.' }
    ],
    features: [
      'One-Touch Mobile Authentication: Enter mobile number, receive SMS OTP, and authenticate instantly with zero password creation required.',
      'Global AWS SNS SMS Gateway: Leverages Amazon Web Services telecom backbone for sub-second SMS delivery rates globally.',
      'Cryptographic 6-Digit OTP Generator: Secure random token generation with isolated memory storage and auto-expiry after 5 minutes.',
      'Automated Phone Sanitization & Formatting: Intelligently formats country calling codes, E.164 international standards, and local phone numbers.',
      'Brute-Force & Rate-Limiting Protection: Enforces maximum retry limits and cooldown timers to protect against spam or unauthorized attempts.',
      'Customer & Employee Unified Auth: Works across Customer Website, Customer Mobile App, and 6-in-1 Staff Mobile App.',
      'Automatic Customer CRM Sync: Automatically links verified phone numbers with diner profile, order history, and saved delivery addresses.',
      'Resend OTP Countdown Timer: Clean UI with 60-second cooldown timer, preventing accidental repeated SMS requests.',
      'JWT Session Token Generation: Automatically issues secure JSON Web Tokens with encrypted claims upon successful verification.',
      'Fallback Password Option: Supports traditional email/password login for administrative and back-office corporate users.'
    ],
    faqs: [
      { question: 'Why is phone OTP login better than traditional email and password?', answer: 'Remembering passwords causes massive drop-offs in restaurant ordering. Phone OTP is faster, works seamlessly on mobile devices, verifies the guest\'s authentic contact number for delivery/WhatsApp updates, and takes less than 15 seconds.' },
      { question: 'How fast do customers receive the SMS OTP code?', answer: 'Because SavoryOps uses AWS SNS with dedicated telecom carrier routes, OTP messages typically arrive on the guest\'s phone within 2 to 5 seconds.' },
      { question: 'Can restaurant employees use phone OTP login as well?', answer: 'Yes! Waiters, line chefs, cashiers, hosts, and delivery drivers can all sign in to the Employee Mobile App using their registered phone number and SMS OTP.' },
      { question: 'What happens if a customer enters an incorrect OTP?', answer: 'The system provides immediate helpful feedback, allows retry, and protects against unauthorized attempts with strict rate limiting.' },
      { question: 'Does phone OTP login work internationally?', answer: 'Yes. The system automatically formats country calling codes and international E.164 phone standards across North America, Europe, the Middle East, Asia, and worldwide.' }
    ],
    ctaText: 'Explore Customer App',
    ctaLink: '/features/customer-mobile-app'
  },
  'payment-gateway-integration': {
    id: 'payment-gateway-integration',
    badge: 'Stripe, Razorpay & PayPal',
    title: 'Integrated Payment Gateways & Self-Service Subscriptions',
    metaTitle: 'Integrated Payment Gateways & Automated Subscription Billing | SavoryOps',
    metaDescription: 'Accept credit cards, debit cards, UPI, and digital wallets with Stripe, Razorpay, and PayPal. Self-service plan purchases for restaurant owners in SaaS.',
    primaryKeyword: 'Restaurant Payment Gateway Integration',
    secondaryKeywords: [
      'stripe restaurant payment gateway',
      'razorpay pos integration',
      'paypal restaurant software',
      'saas self service subscription billing',
      'split tender restaurant payment',
      'online food ordering payment gateway'
    ],
    h1: 'Multi-Gateway Payment Processing & Automated SaaS Billing System',
    subtitle: 'Accept frictionless diner payments and empower restaurant owners to self-purchase subscription tiers and addons with Stripe, Razorpay, and PayPal.',
    overview: 'Payment flexibility is essential for both your dining guests and your restaurant operations. SavoryOps features a unified multi-gateway payment architecture supporting Stripe, Razorpay, and PayPal. Restaurant owners enjoy in-app self-service subscription upgrades, addon purchases, and automated invoicing inside the Owner Web portal, while dining guests enjoy seamless payments via credit/debit cards, UPI, net banking, split tenders, and digital wallets.',
    benefits: [
      { title: 'Global & Local Payment Flexibility', desc: 'Support popular global payment processors (Stripe, PayPal) alongside regional market leaders (Razorpay, UPI).' },
      { title: 'In-App Self-Service Plan Upgrades', desc: 'Restaurant owners upgrade plans, add branches, and purchase module addons directly from the Owner Web portal.' },
      { title: 'Sandbox & Live Processing Modes', desc: 'Verify end-to-end checkout flows safely in sandbox testing mode before accepting live diner transactions.' },
      { title: 'Automated Tax & Discount Calculations', desc: 'Accurately handles localized tax percentages, fixed service fees, and promotional discount voucher codes.' },
      { title: 'Multiple Payment Options for Diners', desc: 'Accept Visa, Mastercard, American Express, Apple Pay, Google Pay, Razorpay UPI, PayPal, and Cash on Delivery.' },
      { title: 'PCI-DSS Compliant Security', desc: 'Sensitive payment credentials never touch your server, utilizing hosted tokenization and encrypted webhooks.' }
    ],
    features: [
      'Triple Gateway Support: Pre-integrated with Stripe, Razorpay, and PayPal with modular gateway activation controls.',
      'Customer Online Checkout, Post-Order Bill Settlement & Deposits: Accept online payments for delivery/takeaway/QR orders, settle unpaid active dine-in or QR bills anytime via Order Details (Website & Customer App), sell Gift Cards, and collect Table Reservation deposits.',
      'Pay-by-QR Payment Links in Employee App: Cashiers generate instant Pay-by-QR links at the table or counter for seamless contactless diner settlement.',
      'Owner Self-Purchase Portal: Restaurant owners browse subscription tiers, select monthly or yearly billing, and complete checkout in seconds.',
      'Modular Addon Purchases: Purchase additional branch licenses and premium modules without contacting sales.',
      'Dynamic Currency Support: Automatically formats currency symbols, decimal separators, and thousands separators based on venue configuration.',
      'Automated Invoice & Billing History: Generates downloadable PDF invoices with tax breakdown and transaction reference numbers upon payment.',
      'Split-Tender POS Billing: Cashiers can split single transactions across Gift Cards, Cashback Wallet balances, Cash, Credit Card, and UPI in one checkout flow with DiscountSummary breakdowns.',
      'Promotional Coupon & Loyalty Validation: Real-time discount calculation alongside Gateway Transactions Reports for full payment reconciliation.',
      'Secure Webhook Reconciliation: Automated background webhook processing confirms payments, reservations, and subscriptions immediately.'
    ],
    faqs: [
      { question: 'Which payment gateways are supported in SavoryOps?', answer: 'SavoryOps natively supports Stripe, Razorpay, and PayPal, covering international credit/debit cards, digital wallets, and UPI payments.' },
      { question: 'Can restaurant owners upgrade their SaaS subscription automatically?', answer: 'Yes! Restaurant owners can open the Subscription page in the Owner Web portal, choose a monthly or yearly plan, apply discount codes, and complete checkout with instant activation.' },
      { question: 'Does SavoryOps support sandbox testing before going live?', answer: 'Yes. Payment gateways support Sandbox testing alongside Live production mode so checkout flows can be verified safely before processing live diner payments.' },
      { question: 'Can dining guests pay with Cash on Delivery or at the counter?', answer: 'Yes. The system supports full omnichannel payment options: online digital payment at checkout, tableside card machine payment, or Cash on Delivery.' },
      { question: 'Does SavoryOps store customer credit card details?', answer: 'No. SavoryOps adheres to strict PCI-DSS standards. All credit card processing uses client-side SDK tokenization via Stripe, Razorpay, or PayPal, ensuring card details never touch your server.' }
    ],
    ctaText: 'View Pricing & Plans',
    ctaLink: '/pricing'
  },
  'customer-facing-display': {
    id: 'customer-facing-display',
    badge: 'Dual-Screen Counter Transparency',
    title: 'Live Customer Facing Display (CFD) & Dual-Screen Sync',
    metaTitle: 'Restaurant Customer Facing Display (CFD) Software | SavoryOps',
    metaDescription: 'Build guest trust at checkout with SavoryOps Live Customer Facing Display (CFD). 0ms dual-screen BroadcastChannel sync, live cart breakdown, change due, and token screens.',
    primaryKeyword: 'Restaurant Customer Facing Display Software',
    secondaryKeywords: [
      'customer facing display pos',
      'dual screen pos display',
      'restaurant secondary customer screen',
      'live pos cart display',
      'qsr token order confirmation screen',
      'cfd restaurant software'
    ],
    h1: 'Real-Time Customer Facing Display (CFD) & Dual-Screen POS Sync',
    subtitle: 'Give counter guests crystal-clear visibility into itemized dishes, combo savings, tax breakdowns, cash change due, and order token numbers in real time.',
    overview: 'Checkout surprises and misheard totals slow down counter queues and erode customer confidence. The SavoryOps Customer Facing Display (CFD) turns any secondary monitor or counter tablet into a branded, zero-login live order board paired to a specific POS station. Powered by 0ms local BroadcastChannel synchronization for dual-screen setups and cross-device backend syncing for standalone tablets, the CFD transitions seamlessly across Welcome, Active Cart, Payment Tender, and Order Confirmation states.',
    benefits: [
      { title: 'Zero-Latency Dual-Screen Sync', desc: 'Instant 0ms cart synchronization via browser BroadcastChannel API alongside cross-device network sync for remote counter tablets.' },
      { title: 'Complete Checkout Transparency', desc: 'Displays item quantities, Veg/Non-Veg indicators, combo sub-items, addons, discount savings, taxes, round-off, and grand total live.' },
      { title: 'Clear Payment & Change Prompts', desc: 'Shows cash tendered and exact change due, or prompts guests to scan QR/tap cards during digital payment.' },
      { title: 'Branded Order Token Confirmation', desc: 'Celebrates completed checkouts with large order number and pickup token number callouts plus soft confirmation chimes.' },
      { title: 'Zero-Login Station Pairing', desc: 'Launch directly via each POS station’s dedicated Customer Display URL in full-screen mode with 18-language RTL support.' }
    ],
    features: [
      '4-Stage Live Display Lifecycle: Automatically cycles between IDLE (Welcome + Live Clock), CART_ACTIVE, PAYMENT, and ORDER_SUCCESS screens.',
      'Dual-Layer Synchronization: Combines instant local BroadcastChannel + localStorage sync with server-backed cross-device sync.',
      'Itemized Cart & Deal Visualization: Renders dietary Veg/Non-Veg indicators, Combo/Unlimited deal summaries, add-on chips, and special notes.',
      'Granular Bill & Savings Breakdown: Live subtotal, item & overall savings badge, before/after-tax charges, itemized taxes, and round-off line.',
      'Payment Mode & Cash Change Screen: Displays Cash Tendered and Change Due for cash sales, or interactive terminal/QR payment prompts.',
      'Full-Screen Kiosk Controls: Includes branch logo branding, station code badge, live online indicator, sound chime toggle, and 18-language selector.'
    ],
    faqs: [
      { question: 'Do I need proprietary second-screen hardware to run the Customer Facing Display?', answer: 'No. You can open the station’s Customer Display URL on a second monitor wired to your POS PC (0ms BroadcastChannel sync) or on a separate iPad/Android tablet facing the customer via cross-device sync.' },
      { question: 'What information can customers see on the display?', answer: 'Customers see a branded welcome screen when idle, live itemized dishes with modifiers, discounts/savings, taxes, and round-off while ringing up, cash tendered/change due or QR tap prompts during payment, and their order token number upon completion.' },
      { question: 'Does the Customer Facing Display require separate staff login credentials?', answer: 'No. Each POS station provides a zero-login Customer Display link in Branch POS Stations and directly inside the POS screen.' }
    ],
    ctaText: 'Explore POS Terminal',
    ctaLink: '/features/pos-system'
  },
  'pos-register-shifts': {
    id: 'pos-register-shifts',
    badge: 'Cash Drawer Control & Z-Reports',
    title: 'POS Register Shift Management, Cash Movements & Z-Reports',
    metaTitle: 'POS Register Shift Management & Cash Drawer Z-Reports | SavoryOps',
    metaDescription: 'Track every register shift per POS station across Web POS and Cashier Mobile App. Opening floats, CASH_IN/CASH_OUT drawer movements, blind counts, and Z-Report audits.',
    primaryKeyword: 'POS Register Shift Management Software',
    secondaryKeywords: [
      'pos shift management',
      'cash drawer cash in cash out',
      'restaurant z report software',
      'cashier register shift report',
      'pos blind cash count',
      'mobile cashier shift bar'
    ],
    h1: 'Station-Wise POS Register Shift Management & Cash Drawer Audits',
    subtitle: 'Control every cash drawer across Owner Web POS, Zero-Login Public POS, and the Cashier Employee App with opening floats, cash movements, and Z-Reports.',
    overview: 'Shared counters and multi-shift dining days make cash accountability impossible without structured register handovers. SavoryOps Register Shift Management ties every POS order and refund to an active station shift. Operators open shifts with verified floats, record mid-shift CASH_IN and CASH_OUT drawer movements with reasons, inspect live expected cash balances, and close shifts with blind counted cash reconciliation that immediately generates printable Z-Reports and feeds the Owner Panel Register Shift Report.',
    benefits: [
      { title: 'Per-Station Daily Shift Numbering', desc: 'Each POS station tracks independent open/closed shifts with automatic daily shift numbering reset in your branch timezone.' },
      { title: 'Audited Cash In / Cash Out Movements', desc: 'Log every mid-shift petty cash payout or drawer top-up with mandatory reasons, timestamps, and staff attribution.' },
      { title: 'Unified Web & Mobile Cashier Control', desc: 'Manage identical shift lifecycles from Owner Web POS, Public POS terminals, and the Employee Mobile App Cashier Shift Bar.' },
      { title: 'Instant Z-Reports & Variance Alerts', desc: 'Blind cash counting computes exact surplus or shortage discrepancies and generates itemized tender & cash drawer Z-Reports.' }
    ],
    features: [
      'Station-Scoped Open Shift Workflow: Assign the active branch operator, declare opening cash float, and enter opening shift notes.',
      'Real-Time Cash Drawer Calculator: Automatically computes expected cash from Opening Float + Cash Sales + Cash In − Cash Out − Cash Refunds.',
      'Cash Movement Ledger (CASH_IN / CASH_OUT): Log drawer drops, change bank additions, and petty cash expenses with employee names.',
      'Blind Shift Close & Discrepancy Reconciliation: Compare actual counted cash against system expectations and flag balanced, surplus, or shortage variances.',
      'Cashier Mobile App Shift Bar: Built-in CashierShiftBar with Open Shift, Cash In/Out, Drawer Summary, Station Switcher, and End Shift Z-Report modals.',
      'Register Shift Sales Report: Owner Panel report hub page with KPI cards, station/status/date filters, and historical Z-Report slip viewer.'
    ],
    faqs: [
      { question: 'Can cashiers manage register shifts from the Employee Mobile App?', answer: 'Yes. Cashier mode includes a dedicated Cashier Shift Bar allowing operators to switch POS stations, open shifts, record Cash In/Out movements, view drawer summaries, and close shifts with Z-Reports.' },
      { question: 'How does SavoryOps calculate expected cash in the drawer?', answer: 'Expected Cash is calculated dynamically as: Opening Float + Cash Sales + Cash In movements − Cash Out movements − Cash Refunds, giving managers exact visibility before blind closing.' },
      { question: 'Can multiple shifts run on the same POS station in one day?', answer: 'Yes. Morning, afternoon, and evening cashiers can each open and close their own numbered shift on the same POS register with separate Z-Reports.' }
    ],
    ctaText: 'Explore Financial Reports',
    ctaLink: '/features/advanced-reports'
  },
  'multi-station-pos': {
    id: 'multi-station-pos',
    badge: 'Multi-Counter & Kiosk Ready',
    title: 'Multi-Station POS Terminals & Zero-Login Public POS Portals',
    metaTitle: 'Multi-Station POS Terminals & Zero-Login Public POS Links | SavoryOps',
    metaDescription: 'Configure multiple billing counters per branch with live shift indicators, station codes, and shareable Zero-Login Public POS URLs in SavoryOps.',
    primaryKeyword: 'Multi-Station Restaurant POS Software',
    secondaryKeywords: [
      'multi counter restaurant pos',
      'public pos terminal link',
      'zero login pos kiosk',
      'pos station management',
      'branch pos counters',
      'counter pos terminal'
    ],
    h1: 'Multi-Station POS Terminals & Zero-Login Public Counter Portals',
    subtitle: 'Set up dedicated billing stations for Main Counter, Bar, Takeaway, or Patio—each with live shift tracking, a Customer Display link, and a Public POS URL.',
    overview: 'High-volume venues operate multiple ordering counters simultaneously—front cashier desks, bar registers, takeaway windows, and patio stations. SavoryOps lets branch managers configure unlimited named POS stations with unique station codes, view which operator currently has an open shift on each terminal, and launch dedicated Zero-Login Public POS links on counter tablets or touch PCs without exposing owner back-office logins.',
    benefits: [
      { title: 'Dedicated Station Identity', desc: 'Organize counters with clear names and codes (e.g. POS-1, BAR, TAKEAWAY) for accurate shift and sales attribution.' },
      { title: 'Zero-Login Public Counter Mode', desc: 'Open a station’s secure Public POS URL in fullscreen on dedicated counter hardware without handing out owner admin passwords.' },
      { title: 'Paired Customer Facing Display', desc: 'Every POS station pairs directly with its own Customer Facing Display URL for live dual-screen checkout.' },
      { title: 'Real-Time Shift Visibility', desc: 'See at a glance from Branch Settings which POS stations have active open shifts and which operator is logged on.' }
    ],
    features: [
      'Branch POS Station Registry: Create, edit, toggle active status, and assign short codes to every register counter in a branch.',
      '1-Click Public POS & Customer Display Links: Copy or launch standalone station-scoped POS and CFD URLs right from the station card.',
      'Fullscreen Counter Kiosk Bar: Dedicated top bar with branch name, fullscreen toggle, Bluetooth printer status, and language switcher.',
      'Station-Scoped Shift & Order Binding: Orders and register shifts automatically tag the exact POS station ID for granular reconciliation.',
      'Operating Hours & Deal Availability Sync: Public POS stations automatically enforce branch operating hours, after-hours rules, and time-gated deals.'
    ],
    faqs: [
      { question: 'Why use Zero-Login Public POS URLs on counter tablets?', answer: 'Zero-Login Public POS links let dedicated counter screens launch straight into POS billing and station shift management without risking exposure of your Owner Panel financials, reports, or settings.' },
      { question: 'Can each POS station have its own Customer Facing Display?', answer: 'Yes. Every POS station generates both a Public POS URL and a paired Public Customer Display URL so cart and payment updates sync directly to that counter’s guest screen.' },
      { question: 'Can I see which cashier has an open shift on each station?', answer: 'Yes. The Branch POS Stations tab shows a live Open/Closed shift badge alongside the active shift number and operator name.' }
    ],
    ctaText: 'Explore POS System',
    ctaLink: '/features/pos-system'
  },
  'waiter-call-assistance': {
    id: 'waiter-call-assistance',
    badge: 'Instant Table Hospitality',
    title: 'Real-Time Table Waiter Call & Diner Assistance System',
    metaTitle: 'QR Table Waiter Call & Diner Assistance Software | SavoryOps',
    metaDescription: 'Let QR dine-in guests summon waiters with 1 tap for water refills, cutlery, table cleaning, or the bill—with push alerts and 1-tap employee acknowledgement.',
    primaryKeyword: 'Restaurant QR Table Waiter Call System',
    secondaryKeywords: [
      'call waiter qr code system',
      'restaurant table service request',
      'waiter call alert app',
      'bring bill qr button',
      'contactless waiter paging',
      'table assistance software'
    ],
    h1: 'Real-Time QR Table Waiter Call & Service Assistance Workflow',
    subtitle: 'Give seated diners a 1-tap Call Waiter button with categorized service requests, anti-spam cooldown protection, and instant Employee App alerts.',
    overview: 'Even with contactless QR ordering, great dine-in hospitality still requires timely human service—refilling water, bringing extra napkins, clearing plates, or delivering the check. SavoryOps embeds a smart Call Waiter button across the QR Customer Website, Customer Mobile App, and active Order Details screen. Guests pick why they need a server, and waiters receive instant push notifications and a live alert banner on the Employee App with 1-tap "On My Way" acknowledgement.',
    benefits: [
      { title: '5 Specific Table Service Triggers', desc: 'Diners select General Assistance, Water Refill, Bring Bill, Cutlery & Napkins, or Clean Table so staff arrive prepared on the first trip.' },
      { title: 'Live Employee App Alert Banner', desc: 'Pending table requests appear prominently on the Waiter Home screen via push events and real-time refresh.' },
      { title: '1-Tap "On My Way" Accountability', desc: 'Waiters acknowledge requests in one tap, logging attending employee name and timestamp so tables are never double-visited or ignored.' },
      { title: 'Built-In 60-Second Anti-Spam Cooldown', desc: 'Client and server-side 60-second rate limiting prevents accidental repeated taps from flooding floor staff.' }
    ],
    features: [
      'Omnichannel Guest Access: Floating Call Waiter FAB and Order Details header button triggered automatically after scanning any table QR.',
      'Categorized Assistance Modal: Clean radio-selection modal for General Assistance, Water Refill, Bring Bill, Cutlery & Napkins, and Clean Table.',
      'Push Notification & Banner Dispatch: Fires targeted FCM/Expo push alerts to active branch waiters and surfaces a live WaiterCallAlertBanner.',
      'Duplicate & Cooldown Protection: 60-second countdown timer on guest devices paired with server-side pending-request checks.',
      'Attendance Tracking Ledger: Records request status (PENDING, ATTENDED, CANCELLED) along with attending employee ID, name, and timestamp.'
    ],
    faqs: [
      { question: 'Where do customers see the Call Waiter button?', answer: 'Whenever a guest scans a table QR code on the Customer Website or Customer Mobile App, a floating Call Waiter button appears automatically—as well as directly inside active dine-in Order Details.' },
      { question: 'How are waiters notified when a table requests assistance?', answer: 'Active waiters in that branch receive an instant push notification and see a highlighted Waiter Call Alert Banner showing the table number, assistance reason, and an "On My Way" acknowledgement button.' },
      { question: 'What stops guests from tapping Call Waiter repeatedly?', answer: 'SavoryOps enforces a 60-second cooldown both on the guest interface and on the backend API, letting guests know the waiter has already been notified.' }
    ],
    ctaText: 'Explore QR Ordering',
    ctaLink: '/features/qr-code-scanning'
  },
  'branch-operating-hours': {
    id: 'branch-operating-hours',
    badge: 'Schedule & After-Hours Control',
    title: 'Branch Operating Hours & After-Hours Ordering Controls',
    metaTitle: 'Restaurant Operating Hours & After-Hours Ordering Software | SavoryOps',
    metaDescription: 'Enforce timezone-aware opening hours, day-offs, and scheduled kitchen breaks across POS, staff apps, and customer ordering—with flexible after-hours order type rules.',
    primaryKeyword: 'Restaurant Operating Hours & After-Hours Software',
    secondaryKeywords: [
      'restaurant branch schedule software',
      'after hours food ordering settings',
      'scheduled kitchen break pos',
      'timezone aware restaurant hours',
      'multi-branch opening hours'
    ],
    h1: 'Timezone-Aware Branch Operating Hours & After-Hours Ordering Engine',
    subtitle: 'Automatically enforce weekly opening hours, mid-day breaks, and holidays across every ordering channel—while optionally allowing select after-hours orders.',
    overview: 'Multi-branch restaurants operate across timezones, afternoon prep breaks, and varying late-night policies. SavoryOps evaluates each branch’s local schedule in real time before orders are placed across Owner POS, Employee Mobile App, Customer App, and Customer Website. When a branch is on break, closed for the day, or outside operating hours, clear status banners notify staff and guests—while configurable After-Hours Ordering rules let you keep specific channels (such as Delivery or Pickup) open when the dining room closes.',
    benefits: [
      { title: 'Timezone-Accurate Schedule Enforcement', desc: 'Evaluates opening times, closing times, day-offs, and multiple mid-day break windows using each branch’s exact local timezone.' },
      { title: 'Selective After-Hours Ordering', desc: 'Enable After-Hours Ordering in Branch Settings and whitelist exact order types (e.g. Delivery or Pickup) allowed outside normal hours.' },
      { title: 'Consistent Omnichannel Status Banners', desc: 'Displays live operating hours warning banners with branch local time across Web POS, Employee App, Customer App, and Storefront Website.' },
      { title: 'Backend Order Guardrails', desc: 'Validates every incoming customer and counter order on the server so disallowed order types cannot slip through after closing.' }
    ],
    features: [
      'Day-by-Day Weekly Hours & Break Windows: Configure opening hours, closing hours, full day-offs, and scheduled kitchen breaks per branch.',
      'After-Hours Order Type Whitelist: Toggle after-hours acceptance and choose which order types remain active after closing.',
      'Cross-App Operating Hours Banners: Real-time status indicators in Employee App, Customer App, Customer Website, and Owner Web POS.',
      'Automatic Order-Type Tab Gating: Automatically disables unavailable order types while keeping permitted after-hours channels active.'
    ],
    faqs: [
      { question: 'Can we accept Delivery or Pickup pre-orders after our dining room closes?', answer: 'Yes. In Branch Settings, enable After-Hours Ordering and select the exact allowed order types (such as Delivery and Pickup) while keeping Dine-In closed.' },
      { question: 'Does SavoryOps support afternoon break times between lunch and dinner?', answer: 'Yes. Each weekday schedule supports break intervals; during a break window, the branch status automatically updates across apps and websites.' },
      { question: 'How are timezones handled for chains operating across cities?', answer: 'Every branch stores its own IANA timezone, so opening, closing, break checks, and deal availability always evaluate against that branch’s local clock.' }
    ],
    ctaText: 'Explore Multi-Branch Controls',
    ctaLink: '/features/multiple-branches'
  },
  'hrms-management': {
    id: 'hrms-management',
    badge: 'Workforce, Attendance & Payroll',
    title: 'Restaurant HRMS, Shift Scheduling, Time Clock & Payroll Software',
    metaTitle: 'Restaurant HRMS, Staff Attendance & Payroll Software | SavoryOps',
    metaDescription: 'Streamline restaurant HR with shift templates, weekly schedules, mobile Time Clock attendance, leave & shift swaps, pay profiles, and automated payroll runs with payslips.',
    primaryKeyword: 'Restaurant HRMS and Payroll Software',
    secondaryKeywords: [
      'restaurant hrms software',
      'restaurant staff attendance time clock',
      'restaurant shift scheduling',
      'restaurant payroll and payslips',
      'employee shift swap management'
    ],
    h1: 'Complete Restaurant HRMS: Shifts, Time Clock Attendance & Payroll',
    subtitle: 'Create reusable shift templates, publish branch schedules, track mobile clock-ins, approve leave & shift swaps, and run payroll with downloadable employee payslips.',
    overview: 'Managing restaurant labor across front-of-house, kitchen, and delivery teams requires more than basic user accounts. SavoryOps includes a complete built-in HRMS module spanning the Owner Web portal and the Employee Mobile App: build reusable Shift Templates, assign weekly Shift Schedules, track staff Attendance & Timesheets via the mobile Time Clock, handle Leave Requests and Shift Swaps, configure Employee Pay Profiles, and execute Payroll Runs with digital Payslips.',
    benefits: [
      { title: 'Reusable Shift Templates & Rosters', desc: 'Design morning, afternoon, and closing shift templates once and assign branch schedules in minutes.' },
      { title: 'Mobile Time Clock & Timesheets', desc: 'Staff clock in and out directly from the Employee Mobile App with live branch attendance tracking in Owner Web.' },
      { title: 'Leave & Shift Swap Workflows', desc: 'Employees submit leave requests or shift swaps while managers approve changes without roster gaps.' },
      { title: 'Automated Payroll & Digital Payslips', desc: 'Calculate pay runs from attendance timesheets and pay profiles, and deliver itemized payslips directly to the Employee App.' }
    ],
    features: [
      'Shift Templates & Weekly Shift Scheduler across all restaurant branches with automated coverage visibility',
      'AI Staffing Plan Recommendations: Get AI-generated peak-hour staffing suggestions alongside shift rosters',
      'Mobile Time Clock & Shared POS Terminal PIN Clock: Staff clock in/out from the Employee Mobile App or directly at a shared counter POS terminal (PosTimeClockModal) with paid/unpaid break tracking.',
      'Employee Leave Request & Shift Swap management with approval workflows',
      'Configurable Employee Pay Profiles supporting hourly and salaried structures',
      'Automated Payroll Runs with itemized Employee Payslip generation (viewable in Employee App My Payslips)',
      'Granular Employee Role Permissions integrated with POS, KDS, and branch operations'
    ],
    faqs: [
      { question: 'Can staff clock in and check their shifts from their phones?', answer: 'Yes. The Employee Mobile App includes dedicated Time Clock, My Schedule, and My Payslips screens synced directly with your Owner Web HRMS module.' },
      { question: 'Does SavoryOps handle shift templates and swaps?', answer: 'Yes. Managers can define reusable Shift Templates, publish schedules, and review employee leave or shift swap requests from one dashboard.' },
      { question: 'How does payroll work in SavoryOps HRMS?', answer: 'You configure each employee’s Pay Profile, review verified attendance timesheets, and generate Payroll Runs that automatically publish downloadable payslips to each employee.' }
    ],
    ctaText: 'Start Free 14-Day Trial',
    ctaLink: '/signup'
  },
  'membership-system': {
    id: 'membership-system',
    badge: 'Recurring VIP Dining',
    title: 'Restaurant Membership Plans, VIP Perks & Digital Cards',
    metaTitle: 'Restaurant Customer Membership & VIP Perks Software | SavoryOps',
    metaDescription: 'Create recurring restaurant membership plans with VIP badges, order-type perks, item allowances, digital membership cards, PDF invoices, and Membership Reports.',
    primaryKeyword: 'Restaurant Membership Software',
    secondaryKeywords: [
      'restaurant membership program',
      'vip dining membership software',
      'restaurant subscription perks',
      'digital membership card restaurant',
      'recurring restaurant membership'
    ],
    h1: 'Restaurant Membership Plans, VIP Perks & Digital Member Cards',
    subtitle: 'Turn regular diners into recurring VIP subscribers with custom membership tiers, item allowances, order-type discounts, digital cards, and automated PDF invoices.',
    overview: 'Build predictable recurring revenue and lock in loyal guests with SavoryOps Memberships. Operators launch business- or branch-level membership plans with custom VIP badges, order-type eligibility, recurring billing, and daily/weekly/monthly/per-visit item allowances. Diners sign up online or in the Customer App, view their Digital Membership Card, enjoy automatic Membership Perk banners in their cart, download PDF membership invoices, and owners track performance in Membership Reports.',
    benefits: [
      { title: 'Predictable Recurring Revenue', desc: 'Sell monthly or custom-duration VIP memberships with automated perk tracking across your website and mobile app.' },
      { title: 'Configurable Item Allowances', desc: 'Grant members complimentary or discounted items capped by daily, weekly, monthly, or per-visit periods.' },
      { title: 'Automatic Cart Perk Detection', desc: 'Carts automatically show active Membership Perk banners and upsells across Customer Website and Customer App.' },
      { title: 'Digital Cards & PDF Invoices', desc: 'Members access digital membership cards and downloadable PDF membership invoices anytime.' }
    ],
    features: [
      'Business-level or branch-scoped Membership Plans with custom taglines, colors, icons, and VIP badges',
      'Item Allowance rules (max quantity per daily, weekly, monthly, or per-visit cycle) plus order-type restrictions',
      'In-cart MembershipPerkBanner highlighting active member savings and upgrade prompts',
      'Dedicated Digital Membership Card, My Memberships history, and automated Membership PDF Invoices',
      'Owner Web Membership management and dedicated Membership Report tracking active members and perks usage'
    ],
    faqs: [
      { question: 'What benefits can we include in a restaurant membership plan?', answer: 'Plans support VIP badges, order-type restrictions (Dine-In, Delivery, Pickup, Takeaway), member discounts, and itemized allowances capped daily, weekly, monthly, or per visit.' },
      { question: 'Where do customers view and use their membership?', answer: 'Customers can purchase memberships, view their Digital Membership Card, download PDF invoices, and automatically apply member perks in their cart on both the Customer Website and Customer Mobile App.' },
      { question: 'Can I limit a membership plan to specific branches?', answer: 'Yes. Each membership plan can apply across your entire business or be scoped to selected branches.' }
    ],
    ctaText: 'Start Free 14-Day Trial',
    ctaLink: '/signup'
  },
  'loyalty-rewards': {
    id: 'loyalty-rewards',
    badge: 'Points & Repeat Visits',
    title: 'Restaurant Loyalty Points & Reward Catalog Software',
    metaTitle: 'Restaurant Loyalty Program & Points Rewards Software | SavoryOps',
    metaDescription: 'Reward diners with points per purchase, branch-level rate overrides, and a catalog of free items or discounts redeemable across POS, Website, Customer App, and Employee App.',
    primaryKeyword: 'Restaurant Loyalty Rewards Software',
    secondaryKeywords: [
      'restaurant loyalty program software',
      'restaurant points rewards system',
      'pos loyalty redemption',
      'customer reward catalog restaurant'
    ],
    h1: 'Omnichannel Restaurant Loyalty Points & Reward Catalog',
    subtitle: 'Automatically award points on every order and let guests redeem free dishes, flat discounts, or percentage rewards seamlessly across Web, App, and POS.',
    overview: 'Increase visit frequency and average ticket value with a built-in Loyalty & Rewards engine integrated directly into every SavoryOps checkout flow. Configure earn rules (points per currency unit with optional branch-level rate overrides and minimum order thresholds) alongside a Reward Catalog offering Free Items, Fixed Discounts, or Percentage Discounts—all redeemable at Owner POS, Employee Cashier App, Customer Website, and Customer Mobile App with full Loyalty Report tracking.',
    benefits: [
      { title: 'Flexible Earn & Branch Overrides', desc: 'Define business-wide earn rates and minimum order thresholds, or customize earn/redeem rates per branch.' },
      { title: 'Multi-Type Reward Catalog', desc: 'Offer Free Menu Items, Fixed Amount Discounts, or Percentage Discounts (with max discount caps) in exchange for points.' },
      { title: 'Redeem Anywhere (POS, Web & App)', desc: 'Cashiers apply points via the POS Loyalty Modal or Employee App, and diners redeem directly during online checkout.' },
      { title: 'Full Points Ledger & Loyalty Report', desc: 'Audit every point earned, redeemed, or adjusted alongside ROI metrics in the Owner Web Loyalty Report.' }
    ],
    features: [
      'Configurable Points-per-Currency earn rates, minimum spend thresholds, and per-branch overrides',
      'Reward Catalog supporting Free Item rewards, Fixed Discounts, and Percentage Discounts with max caps',
      'Omnichannel redemption across Owner POS (PosLoyaltyModal), Employee Cashier App, Customer Website, and Customer Mobile App',
      'Customer Reward Wallet & History views showing earned points, redemptions, and available rewards',
      'Owner Web Loyalty & Rewards Report tracking active point balances, catalog redemptions, and ledger history'
    ],
    faqs: [
      { question: 'What types of rewards can diners redeem with their points?', answer: 'You can create Reward Catalog items for complimentary menu items (free items), fixed currency discounts, or percentage discounts with optional maximum caps.' },
      { question: 'Can staff redeem customer loyalty points at the counter POS?', answer: 'Yes. Cashiers can look up a customer’s reward balance and apply eligible rewards directly inside Owner POS and the Employee Mobile App.' },
      { question: 'Can different branches have different point earn rates?', answer: 'Yes. Each branch can override the business default earn and redeem rates or enable/disable rewards independently.' }
    ],
    ctaText: 'Start Free 14-Day Trial',
    ctaLink: '/signup'
  },
  'gift-cards-cashback': {
    id: 'gift-cards-cashback',
    badge: 'Prepaid Revenue & Wallets',
    title: 'Restaurant Gift Cards & Cashback Wallet Software',
    metaTitle: 'Restaurant Gift Cards & Cashback Wallet Software | SavoryOps',
    metaDescription: 'Sell and redeem QR-verified gift cards, launch Happy-Hour and First-Order cashback rules, and track liabilities with Gift Card & Cashback Wallet Reports.',
    primaryKeyword: 'Restaurant Gift Card and Cashback Software',
    secondaryKeywords: [
      'restaurant gift cards',
      'restaurant cashback wallet',
      'pos gift card issuance and redemption',
      'happy hour cashback restaurant',
      'gift card liability report'
    ],
    h1: 'Branded Gift Cards + Automated Cashback Wallets',
    subtitle: 'Drive upfront prepaid revenue with QR-verified gift cards and bring guests back with automated Happy-Hour, First-Order, and channel-targeted cashback rules.',
    overview: 'Unlock upfront cash flow and repeat dining visits with SavoryOps Gift Cards and Cashback Wallets. Issue and redeem gift cards online or right at the POS counter—complete with encrypted card codes and signed QR tokens. Pair gift cards with automated Cashback Rules supporting Happy Hours, First-Order-Only bonuses, channel/order-type targeting, and real-time Gift Card Liability and Cashback Wallet Reports.',
    benefits: [
      { title: 'Omnichannel Gift Cards', desc: 'Sell online or issue in-store from Owner POS and the Employee App with signed QR tokens.' },
      { title: 'Happy-Hour & First-Order Cashback', desc: 'Schedule cashback rules by day of week and time window, target first-time guests, and cap max cashback per order.' },
      { title: 'Liability & Wallet Audit Reports', desc: 'Track issued balances, redemptions, and unredeemed liabilities cleanly.' }
    ],
    features: [
      'Gift Cards with encrypted card codes, signed QR tokens, and one-tap code reveal for owners',
      'Issue and redeem Gift Cards across Customer Website, Customer App, Owner POS, and Employee App',
      'Cashback Rules with Percentage or Fixed rewards, Happy Hours (day-of-week + HH:mm time windows), First-Order-Only & per-customer caps',
      'Channel & Order-Type targeting for cashback across Website, User App, POS, and Employee App',
      'Customer Wallet balance and automated cashback credits in Owner Web with full transaction ledgers',
      'Dedicated Gift Card Liability Report and Cashback Wallet Report in the Owner Panel Report Hub'
    ],
    faqs: [
      { question: 'Can gift cards be issued and redeemed right at the POS counter?', answer: 'Yes. Staff can issue new gift cards and redeem balances directly from Owner Web POS and the Employee Cashier App.' },
      { question: 'How are gift cards secured against unauthorized use?', answer: 'Every gift card uses a hashed card code and HMAC-signed QR token for fast, verified redemption at POS and online.' },
      { question: 'How do Cashback Wallet rules work?', answer: 'You can award percentage or fixed cashback into a guest’s wallet based on eligible order spend, restrict rules to Happy Hours or First Orders only, and let guests spend wallet balances on future orders.' }
    ],
    ctaText: 'Start Free 14-Day Trial',
    ctaLink: '/signup'
  },
  'barcode-scale-labels': {
    id: 'barcode-scale-labels',
    badge: 'Barcodes, Scale & Labels',
    title: 'Barcode Scanning, Scale Barcodes, Tare Weight & Label Studio',
    metaTitle: 'Restaurant POS Barcode Scanning, Weight Scale & Label Studio | SavoryOps',
    metaDescription: 'Accelerate checkout and prep with USB & camera barcode scanning, EAN-13 weight/price scale barcodes, tare-weight selling (kg/g/lb), and thermal/ZPL Barcode Label Studio.',
    primaryKeyword: 'Restaurant POS Barcode and Label Printing',
    secondaryKeywords: [
      'pos barcode scanner restaurant',
      'ean 13 weighing scale barcode pos',
      'tare weight food selling pos',
      'zpl thermal barcode label printing'
    ],
    h1: 'POS Barcode Scanning, Scale Barcodes, Weight Selling & Label Studio',
    subtitle: 'Scan retail/packaged items via USB HID or camera, parse EAN-13 weighing scale labels, sell by net tare weight (kg/g/lb), and print custom thermal or ZPL labels.',
    overview: 'Modern cafes, bakeries, delis, gourmet markets, and multi-concept restaurants sell both made-to-order dishes and packaged or weighed goods. SavoryOps unifies barcode scanning and weight selling directly inside Owner POS, Employee App, Customer Website, Customer App, and Inventory—complete with a built-in Barcode Label Studio supporting thermal templates, ZPL network printers, and Bluetooth label printing.',
    benefits: [
      { title: 'USB HID & Cross-Browser Camera Scanning', desc: 'Scan primary and multi-pack barcodes using countertop USB scanners or device cameras with ZXing WASM fallback.' },
      { title: 'EAN-13 Weighing Scale Integration', desc: 'Automatically parse weight-embedded and price-embedded EAN-13 scale barcodes straight into the POS cart.' },
      { title: 'Gross & Tare Weight Selling (kg / g / lb)', desc: 'Sell items by weight with quick presets and tare deduction in POS, Employee App, Customer App, and Website.' },
      { title: 'Barcode Label Studio', desc: 'Design and print 40×30mm, 50×25mm, 58×40mm, and 100×50mm thermal labels via Browser Print, ZPL Network Printers, or Bluetooth.' }
    ],
    features: [
      'Primary & Multi-Pack Barcodes for both Menu Items and Raw Ingredients, plus 1-click Quick-Assign unmapped barcodes at POS',
      'EAN-13 Weighing Scale Barcode Parser supporting weight-embedded and price-embedded PLU labels',
      'Sold-by-Weight modal (PosWeightModal / WeightEntryModal / WeightSelector) with gross weight, tare deduction, and kg/g/lb presets',
      'Barcode Label Studio Modal with 4 thermal/ZPL label templates, prep metadata lines, ZPL download/network dispatch, and Bluetooth printing'
    ],
    faqs: [
      { question: 'Do I need special hardware to scan barcodes in SavoryOps POS?', answer: 'No. SavoryOps works with standard USB HID barcode scanners as well as built-in tablet or laptop cameras using BarcodeDetector and ZXing WASM.' },
      { question: 'Does SavoryOps support items sold by weight like deli meats, bakery goods, or seafood?', answer: 'Yes. Menu items can be configured as sold-by-weight in kg, g, or lb with tare weight deduction at POS and weight selectors on Customer App and Website.' },
      { question: 'What printers work with the Barcode Label Studio?', answer: 'You can print via standard browser thermal drivers, export or send ZPL directly to network label printers, or print wirelessly over Bluetooth.' }
    ],
    ctaText: 'Start Free 14-Day Trial',
    ctaLink: '/signup'
  },
  'physical-stock-counts': {
    id: 'physical-stock-counts',
    badge: 'Inventory Audits',
    title: 'Physical Inventory Stock Counts & Mobile Camera Auditing',
    metaTitle: 'Restaurant Physical Stock Count & Barcode Audit Software | SavoryOps',
    metaDescription: 'Conduct blind or standard physical stock counts with USB or offline-capable mobile camera barcode scanning, variance cost audits, manager approvals, and Excel/PDF exports.',
    primaryKeyword: 'Restaurant Physical Stock Count Software',
    secondaryKeywords: [
      'restaurant physical inventory count',
      'blind stock count restaurant',
      'mobile barcode stock take app',
      'inventory variance approval workflow'
    ],
    h1: 'Physical Inventory Stock Counts & Offline Mobile Auditing',
    subtitle: 'Run fast, accurate branch stock takes from Owner Web or the Employee App—with blind count mode, camera barcode scanning, offline queuing, and variance approvals.',
    overview: 'Manual clipboard stock takes slow down closing teams and hide costly inventory shrinkage. SavoryOps Physical Stock Counts turn shelf audits into structured sessions: managers create branch stock counts in Owner Web, optionally enable blind-count permissions so staff cannot see expected stock, count items via USB scanners or the Employee App camera scanner (even offline in walk-in freezers), and submit sessions for variance review and automatic stock ledger posting.',
    benefits: [
      { title: 'Blind Count Anti-Guessing Controls', desc: 'Hide expected stock quantities from counters based on granular HRMS permissions for honest physical audits.' },
      { title: 'Mobile Camera Scan + Offline Queue', desc: 'Staff scan ingredient and pack barcodes in storerooms or walk-in coolers on the Employee App with offline queue sync.' },
      { title: 'Variance Cost & Approval Workflow', desc: 'Review counted vs. expected quantities and net variance cost before approving and posting adjustments to the Stock Ledger.' },
      { title: 'Full Export & Audit Trail', desc: 'Export completed stock count variance sheets to CSV, Excel, or PDF with timestamped actor logs.' }
    ],
    features: [
      'Create Stock Count Sessions by branch and category with Draft, In-Progress, Pending Approval, Completed, and Cancelled states',
      'Granular permission enforcement (inventory_stock_count, approve_stock_count, view_expected_stock_in_count)',
      'USB HID barcode scanning in Owner Web StockCountSession and mobile camera barcode scanning with offline queue in Employee App',
      'Automatic variance quantity & variance cost calculation with 1-click approval posting to inventory stock balances'
    ],
    faqs: [
      { question: 'Can staff count stock inside walk-in freezers or storerooms without Wi-Fi?', answer: 'Yes. The Employee App Stock Count Scan Screen queues scanned counts locally offline and syncs them cleanly once connectivity returns.' },
      { question: 'What is blind count mode in SavoryOps?', answer: 'When a staff member does not have the "view expected stock in count" permission, expected quantities and variances remain hidden during counting so audits stay unbiased.' },
      { question: 'Do approved stock counts update inventory levels automatically?', answer: 'Yes. Approving a submitted stock count session posts the physical variances directly to your branch Stock Ledger and ingredient balances.' }
    ],
    ctaText: 'Explore Inventory Management',
    ctaLink: '/features/inventory-management'
  },
  'customer-360-crm': {
    id: 'customer-360-crm',
    badge: 'Guest Intelligence & CRM',
    title: 'Customer 360° Profiles, Guest Insights & Timeline CRM',
    metaTitle: 'Restaurant Customer 360 Profile & Guest CRM Software | SavoryOps',
    metaDescription: 'View every guest’s orders, reservations, memberships, reviews, loyalty points, gift cards, and cashback wallet in one Customer 360° Profile with live Employee App Guest Insights.',
    primaryKeyword: 'Restaurant Customer 360 CRM',
    secondaryKeywords: [
      'restaurant customer 360 profile',
      'restaurant guest insights crm',
      'diner dietary allergy tags',
      'restaurant vip guest tracking'
    ],
    h1: 'Customer 360° Profiles, Live Staff Guest Insights & Timeline CRM',
    subtitle: 'Unify every diner’s orders, reservations, memberships, reviews, loyalty points, gift cards, and cashback wallet into one profile—plus live Guest Insight Strips for staff.',
    overview: 'Deliver personalized hospitality at every visit without switching tabs or guessing guest preferences. The SavoryOps Customer 360° Profile aggregates lifetime spend, channel preferences, VIP and dietary/allergy tags, and a filterable chronological timeline across Orders, Reservations, Memberships, Reviews, Rewards, Gift Cards, and Wallets—with 1-click PDF export in Owner Web and a live GuestInsightStrip inside the Employee Mobile App.',
    benefits: [
      { title: 'Complete 360° Diner Timeline', desc: 'Filter a guest’s entire history across Orders, Reservations, Memberships, Reviews, Rewards, Gift Cards, and Cashback Wallet.' },
      { title: 'VIP & Dietary Allergy Tagging', desc: 'Tag guests as VIP, Corporate, Regular, or flag Nut, Gluten, Dairy, Vegan, and Shellfish preferences.' },
      { title: 'Live Staff Guest Insight Strip', desc: 'Waiters and cashiers see guest loyalty points, active membership perks, and wallet info right during order taking.' },
      { title: '1-Click Customer 360° PDF Export', desc: 'Download a formatted Customer 360° summary dossier for corporate accounts or VIP relationship management.' }
    ],
    features: [
      'Unified Customer 360° Profile in Owner Web with paginated multi-module timeline tabs and channel breakdowns',
      'Preset & custom VIP/dietary tags (VIP, Regular, Corporate, Nut Allergy, Gluten Free, Vegan, Halal, etc.)',
      'Live GuestInsightStrip & Customer Search inside SavoryOps Employee App for Waiter and Cashier flows',
      '1-click Customer 360° PDF dossier generator for executive and hospitality review'
    ],
    faqs: [
      { question: 'What information appears inside a Customer 360° Profile?', answer: 'It brings together total spend, order counts, channel split, VIP & dietary tags, and a filterable timeline of Orders, Reservations, Memberships, Reviews, Rewards, Gift Cards, and Cashback Wallet activity.' },
      { question: 'Can front-of-house staff see guest insights while taking an order?', answer: 'Yes. Waiters and cashiers see a compact Guest Insight Strip in the Employee Mobile App and POS when a customer is selected or looked up by phone.' },
      { question: 'Can I export a customer’s 360° profile as a PDF?', answer: 'Yes. Owner Web includes a 1-click Customer 360° PDF export directly from the guest profile header.' }
    ],
    ctaText: 'Start Free 14-Day Trial',
    ctaLink: '/signup'
  },
  'ai-assistant-copilot': {
    id: 'ai-assistant-copilot',
    badge: 'AI Copilot & Predictive Intelligence',
    title: 'AI Operations Copilot, Insights Hub & Smart Diner Discovery',
    metaTitle: 'Restaurant AI Assistant, Copilot & Demand Forecasting | SavoryOps',
    metaDescription: 'Run smarter restaurants with SavoryOps AI Assistant: conversational Operations Copilot, Reorder & Demand Forecasts, Anomaly Alerts, AI Menu & Campaign Copywriter, POS AI Upsells, and Customer AI Smart Search.',
    primaryKeyword: 'Restaurant AI Assistant and Copilot',
    secondaryKeywords: [
      'restaurant ai copilot',
      'ai demand forecasting restaurant',
      'ai inventory reorder suggestions',
      'ai menu copywriter',
      'restaurant ai upsell',
      'ai menu smart search'
    ],
    h1: 'AI Operations Copilot, Predictive Insights Hub & Smart Guest Discovery',
    subtitle: 'Empower restaurant owners with an interactive Operations Copilot, predictive Reorder & Demand forecasts, Anomaly alerts, generative Menu/Campaign Copywriters, POS AI Upsells, and AI Smart Dish Search.',
    overview: 'Restaurateurs juggle sales trends, ingredient par levels, staffing schedules, and marketing campaigns across every branch. The SavoryOps AI Assistant & Copilot module embeds practical hospitality intelligence across the entire ecosystem: ask your branch-aware AI Copilot natural-language operational questions in Owner Web, inspect the AI Insights Hub for Reorder Suggestions (with 1-click prefilled Purchase Orders), Demand Forecasts, Anomaly Alerts, Menu Optimization, and Staffing Plans, auto-write dish descriptions & marketing campaign copy, boost tickets with zero-latency POS & Employee App AI upsell pairings, and delight diners with AI Smart Dish Search on your Website and Mobile App.',
    benefits: [
      { title: 'Conversational Operations Copilot', desc: 'Chat with a branch- and fiscal-year-aware AI Copilot drawer in Owner Web with persistent session history and quick operational prompts.' },
      { title: '1-Click PO Drafting from Forecasts', desc: 'Turn AI Reorder Forecasts directly into prefilled supplier Purchase Orders without manual data re-entry.' },
      { title: 'Higher Check Averages via AI Upsells', desc: 'Surface zero-latency "Frequently Paired" dish add-ons right inside Owner POS and Employee App Waiter/Cashier carts.' },
      { title: 'Generative Menu & Marketing Copy', desc: 'Create localized dish descriptions in Add/Edit Item and multi-channel Promo/SMS/WhatsApp/Email campaign copy from Coupon & Marketing screens.' }
    ],
    features: [
      'AI Copilot Drawer in Owner Web with saved multi-turn chat sessions, branch context awareness, and quick operational prompts',
      'AI Insights Hub covering Reorder Forecasts, Demand Forecasts, Anomaly Alerts, Menu Optimization, and Staffing Plans with severity & status tracking',
      '1-Click Draft Purchase Order creation directly from AI Reorder Suggestion cards',
      'Generative AI Menu Content Writer (Add/Edit Item) and AI Campaign Copywriter (promo headlines, SMS, WhatsApp & email copy)',
      'Zero-latency AI Item Pairing & Upsell Strip inside Owner POS Cart Sidebar and SavoryOps Employee App (v4.0.8) Waiter & Cashier carts',
      'Natural-language AI Smart Dish Search ("veg starters under 250") and AI Cart Recommendations on Dedicated Customer Website and Customer Mobile App (v4.0.8)',
      'Included as a modular capability in SavoryOps subscription plans and add-ons with per-plan AI controls'
    ],
    faqs: [
      { question: 'What can the SavoryOps AI Copilot Drawer answer?', answer: 'The AI Copilot answers branch- and fiscal-year-scoped questions across daily sales performance, top/low-margin dishes, inventory restock priorities, kitchen speeds, ratings, and operational anomalies, while saving your chat history.' },
      { question: 'How do AI Reorder Forecasts connect to purchasing?', answer: 'Inside the AI Insights Hub, Reorder Suggestion cards include a 1-click action that drafts a prefilled supplier Purchase Order with suggested quantities right in Owner Web.' },
      { question: 'How do diners and cashiers experience AI features?', answer: 'Diners can search menus using conversational queries via AI Smart Dish Search and view AI Cart Recommendations on the Website and Customer App (v4.0.8), while cashiers and waiters see Frequently Paired AI Upsell chips in POS and Employee App (v4.0.8).' }
    ],
    ctaText: 'View Pricing & Plans',
    ctaLink: '/pricing'
  }
};