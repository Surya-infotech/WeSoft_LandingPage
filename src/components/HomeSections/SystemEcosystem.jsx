import { useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Tabs,
  Tab,
  Card,
  Grid,
  Chip,
  Button
} from '@mui/material';
import {
  Storefront as StorefrontIcon,
  PhoneIphone as PhoneIphoneIcon,
  QrCodeScanner as QrCodeScannerIcon,
  Language as LanguageIcon,
  CheckCircle as CheckCircleIcon,
  ArrowForward as ArrowForwardIcon,
  Badge as BadgeIcon,
  Apps as AppsIcon,
  Speed as SpeedIcon,
  LiveTv as LiveTvIcon,
  WhatsApp as WhatsAppIcon
} from '@mui/icons-material';
import { Link } from 'react-router-dom';
import { useAppSettings } from '../../context/AppSettingsContext.jsx';
import '../../styles/components/system-ecosystem.scss';

const SYSTEM_MODULES = [
  {
    id: 'owner-web',
    name: 'Restaurant Owner Operations Portal',
    tabLabel: 'Owner Panel',
    badge: 'Operations Command Center',
    icon: <StorefrontIcon />,
    targetRoles: ['Restaurant Owners', 'General Managers', 'F&B Directors', 'Store Accountants'],
    headline: 'Multi-Station POS, AI Copilot & Insights, CFD, KOT Routing & 40+ Reports',
    description:
      'The primary command center for daily restaurant operations and multi-branch control. Features AI Operations Copilot & Insights Hub (Reorder/Demand Forecasts, Anomaly Alerts & 1-click PO drafts), AI Menu & Campaign Copywriter, multi-station POS with barcode & scale scanning, AI upsell pairings, tare-weight items, Label Studio, split-tender checkout, POS PIN Time Clock, Physical Stock Counts, Customer 360° Profiles, HRMS shifts & payroll, and 40+ reports.',
    keyCapabilities: [
      'AI Copilot Drawer, Insights Hub (Reorder/Demand/Staffing/Anomaly) & AI Menu/Campaign Copywriter',
      'POS Barcode & Scale Scanning, AI Upsell Strip, Tare-Weight Selling, Label Studio & PIN Time Clock',
      'Split-Tender Checkout (Gift Card, Cashback Wallet, Cash, Card, Gateway) & Register Shift Z-Reports',
      'Physical Inventory Stock Counts (Blind Counts & Variance Approvals) + Recipe BOM Inventory',
      'Built-In HRMS (Shift Templates, Weekly Scheduler, Attendance Timesheets, Leave & Payroll Runs)',
      'Customer 360° Profiles (PDF Export), Memberships, Loyalty Rewards, Gift Cards & Cashback Rules'
    ],
    primaryLink: '/features/pos-system',
    primaryLinkText: 'Explore POS & Operations',
    secondaryLink: '/features/pos-register-shifts',
    secondaryLinkText: 'POS Register Shifts',
    image: '/images/features/pos-system.jpg'
  },
  {
    id: 'user-website',
    name: 'Customer Online Ordering & Reservation Website',
    tabLabel: 'Customer Website',
    badge: 'Turnkey Online Storefront',
    icon: <LanguageIcon />,
    targetRoles: ['Online Diners', 'Takeout Guests', 'Table Booking Customers', 'Brand Visitors'],
    headline: 'Commission-Free AI Storefront, Loyalty, Gift Cards, QR Waiter Call & Bookings',
    description:
      'A standalone, white-labeled customer web portal hosted on custom subdomains or domains. Diners use AI Natural-Language Dish Search and AI Cart Pairing Recommendations, browse dynamic menu showcases, redeem Coupons, Loyalty Rewards, Membership Perks, Gift Cards & Cashback Wallets, pay online or book tables with deposits, call waiters in 1 tap, and download PDF invoices.',
    keyCapabilities: [
      'AI Smart Menu Search ("veg starters under 250") & AI Cart Pairing Recommendations',
      'Dynamic Homepage Menu Showcases & Deals Filtering (Menus, Categories, Items, Combos & Unlimited Meals)',
      'Weight-Based Item Ordering, CouponBox, Loyalty, Membership Perks, Gift Cards & Cashback Wallet Checkout',
      'QR Table Call Waiter (60s Cooldown), Add More Items & Post-Order Bill Pay (OrderPayBillModal)',
      'Table Reservations with Floor Plan Picker, Reservation Deposits & Timezone-Aware Operating Hours',
      'Online Payment Gateway Checkout (Stripe, Razorpay, PayPal) & Centralized Billing/Tax Breakdown',
      'Consolidated Deal Order Views, Verified Reviews & Downloadable HTML/PDF Invoices'
    ],
    primaryLink: '/features/dedicated-restaurant-website',
    primaryLinkText: 'Explore Customer Website',
    secondaryLink: '/features/waiter-call-assistance',
    secondaryLinkText: 'QR Waiter Call Flow',
    image: '/images/hero-platform.jpg'
  },
  {
    id: 'employee-app',
    name: '6-in-1 Adaptive Staff Mobile App (v4.0.8)',
    tabLabel: 'Employee App',
    badge: 'Multi-Role Staff Terminal',
    icon: <PhoneIphoneIcon />,
    targetRoles: ['Waiters', 'Cashiers', 'Line Chefs', 'Head Chefs', 'Hosts', 'Delivery Drivers'],
    headline: '6-in-1 Staff App with AI Upsells, Stock Counts, Barcode/Weight POS & HRMS',
    description:
      'One universal native mobile app that dynamically morphs across 6 staff roles—featuring AI Upsell Strip dish pairings on Waiter & Cashier carts, mobile Camera Barcode & Physical Stock Count scanning (with offline queue), Cashier Register Shift Bar, Weight Entry, Pay-by-QR links, Coupons, Rewards, Gift Cards & Cashback checkout, live Guest Insights, Host Reservations, and built-in HRMS Time Clock, Schedule & Payslips.',
    keyCapabilities: [
      'Cashier & Waiter Mode: AI Upsell Strip Pairings, Shift Bar (Z-Reports), Camera Barcode & Weight Entry, Coupons, Rewards, Gift Cards & Pay-by-QR',
      'Mobile Physical Stock Counts: Stock Count List & Camera Barcode Scan with Offline Queue Sync',
      'HRMS Self-Service: Time Clock Attendance, My Schedule & Shift Swaps, and My Payslips',
      'Waiter & Guest Insights: Live Call Alerts ("On My Way"), Customer Search & live Guest Insight Strip',
      'Host & Kitchen Modes: Floor-Plan Reservations with Deposits + Station KDS Queue & Bumping',
      'Delivery Mode & Branch Hours: GPS Delivery Routing, Doorstep Completion & Operating Hours Sync'
    ],
    primaryLink: '/features/employee-mobile-app',
    primaryLinkText: 'Explore Employee App',
    secondaryLink: '/features/hrms-management',
    secondaryLinkText: 'Staff HRMS & Shifts',
    image: '/images/features/waiter-mobile-pos.jpg'
  },
  {
    id: 'user-app',
    name: 'Customer & Diner Mobile App (v4.0.8)',
    tabLabel: 'Customer App',
    badge: 'Native Diner Experience',
    icon: <QrCodeScannerIcon />,
    targetRoles: ['In-House Diners', 'Takeout Guests', 'Delivery Customers', 'Loyalty Members'],
    headline: 'AI Dish Search, Cart Pairings, Menu Showcases, Wallets & Live Tracking',
    description:
      'Empower diners with AI-powered Natural-Language Smart Dish Search, AI Cart Recommendations, contactless QR table ordering, 1-tap Call Waiter assistance, HomeMenuShowcase sections, Weight Selector ordering, CartScreen with Coupons, Membership Perks, Loyalty Rewards, Gift Card QR & Cashback Wallet, online gateway checkout & post-order Bill Pay (OrderPayBillModal), floor-plan table reservations, and real-time 5-stage order tracking.',
    keyCapabilities: [
      'AI Smart Dish Search & AI Cart Recommendations alongside HomeMenuShowcase for Featured Menus, Categories & Weight Items',
      'CartScreen & Checkout: Coupons, Membership Perks, Loyalty Redemptions, Gift Cards & Cashback Wallet',
      'Digital Membership Cards, Gift Card QR Details, Cashback Wallet Ledger & Online Gateway Checkout',
      'QR Table Waiter Call (60s Cooldown), Floor-Plan Reservations & Post-Order Bill Pay (OrderPayBillModal)',
      'Live 5-Stage Order Tracker: Placed → Preparing in Kitchen → Ready → On The Way → Delivered',
      'Passwordless Phone Number & AWS SNS SMS OTP Login with BranchSelection & HTML/PDF Invoices'
    ],
    primaryLink: '/features/customer-mobile-app',
    primaryLinkText: 'Customer App Details',
    secondaryLink: '/features/branch-operating-hours',
    secondaryLinkText: 'Branch Hours & Deals',
    image: '/images/features/qr-ordering.jpg'
  },
  {
    id: 'public-portals',
    name: 'Public POS, Customer Display (CFD) & KDS Screens',
    tabLabel: 'Live POS, CFD & KDS',
    badge: 'Zero-Login Public Portals',
    icon: <LiveTvIcon />,
    targetRoles: ['Counter Cashiers', 'Walk-In Guests', 'Kitchen Line Cooks', 'Dine-In Diners'],
    headline: 'Zero-Login Public POS Terminals, Customer Displays (CFD) & 2-Way KDS',
    description:
      'Launch dedicated counter, customer-facing, and kitchen displays via secure zero-login station URLs. Run fullscreen Public POS registers with shift management, broadcast 0ms dual-screen carts & change due to Customer Facing Displays, and manage 2-way station KOT screens with Recall/Cancelled history and Bluetooth auto-printing.',
    keyCapabilities: [
      'Zero-Login Public POS Terminals (/Public/POS) with Station Shifts, Fullscreen & Bluetooth Printing',
      'Live Customer Facing Display (CFD) with 0ms BroadcastChannel + Network Sync & Token Screens',
      'Menu-Assigned Public KDS (/Public/KOT) with 2-Way Bumping & Recall Completed/Cancelled KOTs',
      'Web Bluetooth ESC/POS Auto-Printing, Kitchen Chimes & Color Cook Timers (Green → Amber → Red)',
      'Contactless Table QR Ordering with 1-Tap Call Waiter Assistance & Add-More-Items',
      'Full 18-Language & RTL Layout Support Across All Public Counter, Customer & Kitchen Screens'
    ],
    primaryLink: '/features/customer-facing-display',
    primaryLinkText: 'Explore Customer Display',
    secondaryLink: '/features/multi-station-pos',
    secondaryLinkText: 'Public POS Portals',
    image: '/images/features/kitchen-display-system.jpg'
  },
  {
    id: 'messaging-engine',
    name: 'Multi-Channel Alerts & Messaging Engine',
    tabLabel: 'WhatsApp & Push Alerts',
    badge: 'Real-Time Communications',
    icon: <WhatsAppIcon />,
    targetRoles: ['Customers', 'Waiters', 'Chefs', 'Restaurant Owners', 'Delivery Drivers'],
    headline: 'Official WhatsApp Cloud API & Real-Time Push Notification Engine',
    description:
      'Keep staff and guests synchronized in real time without communication gaps. Automated WhatsApp order lifecycle alerts and PDF invoices straight to diners, alongside low-latency Firebase Cloud Messaging (FCM) & Expo push alerts across every terminal.',
    keyCapabilities: [
      'Official Meta WhatsApp Cloud API v21.0 Automated Order Notifications',
      'WhatsApp Alerts for Order Received, Kitchen Prep, Dish Ready, Out for Delivery & Completed',
      '1-Click Digital Invoice PDF links delivered straight into customer WhatsApp chats',
      'Cross-Platform Firebase Cloud Messaging (FCM) & Expo Push for Web and Native Mobile',
      'Audible alerts & unread badge counters for incoming orders, KOT routing & table calls',
      'Automated Low-Stock Alerts sent to kitchen managers when ingredients reach reorder thresholds',
      'Table Reservation Status Notifications sent automatically to hosts and diners'
    ],
    primaryLink: '/features/whatsapp-notifications',
    primaryLinkText: 'WhatsApp Integration',
    secondaryLink: '/features/push-notifications',
    secondaryLinkText: 'Push Notifications',
    image: '/images/features/pos-system.jpg'
  }
];

const SystemEcosystem = ({ title, subtitle, showBadge = true }) => {
  const [activeTab, setActiveTab] = useState(0);
  const { softwareName } = useAppSettings();

  const handleTabChange = (_, newValue) => {
    setActiveTab(newValue);
  };

  const currentModule = SYSTEM_MODULES[activeTab];

  return (
    <Box component="section" className="system-ecosystem-section">
      <Container maxWidth="lg">
        <Box className="ecosystem-header" sx={{ textAlign: 'center', mb: { xs: 4, md: 6 } }}>
          {showBadge && (
            <Box className="ecosystem-badge" sx={{ display: 'inline-flex', alignItems: 'center', mb: 1.5 }}>
              <AppsIcon sx={{ fontSize: 16, mr: 0.8, color: 'var(--primary-color, #10b981)' }} />
              <Typography variant="overline" sx={{ fontWeight: 800, letterSpacing: '0.1em', color: 'var(--primary-color, #10b981)' }}>
                COMPLETE SYSTEM ECOSYSTEM
              </Typography>
            </Box>
          )}

          <Typography
            variant="h2"
            sx={{
              fontSize: { xs: '1.85rem', sm: '2.4rem', md: '2.8rem' },
              fontWeight: 800,
              color: 'var(--text-primary, #0f172a)',
              mb: 1.5,
              lineHeight: 1.2
            }}
          >
            {title || (
              <>
                6 Interconnected Platforms.{' '}
                <span style={{ color: 'var(--primary-color, #10b981)' }}>One Unified SaaS Platform.</span>
              </>
            )}
          </Typography>

          <Typography
            variant="body1"
            sx={{
              maxWidth: 780,
              mx: 'auto',
              color: 'var(--text-secondary, #64748b)',
              fontSize: { xs: '0.95rem', md: '1.1rem' },
              lineHeight: 1.6
            }}
          >
            {subtitle ||
              `${softwareName || 'SavoryOps'} delivers an all-inclusive SaaS ecosystem: Owner Operations, Staff Mobile App, Customer Dining App, Dedicated Web Portal, Zero-Login Kitchen Screens, and WhatsApp & Push Notifications.`}
          </Typography>
        </Box>

        {/* Tab Navigation */}
        <Box sx={{ display: 'flex', justifyContent: 'center', mb: { xs: 3, md: 5 }, px: { xs: 1, sm: 2 } }}>
          <Tabs
            value={activeTab}
            onChange={handleTabChange}
            variant="scrollable"
            scrollButtons="auto"
            allowScrollButtonsMobile
            aria-label="SavoryOps System Modules"
            className="ecosystem-tabs"
            sx={{
              background: 'rgba(255, 255, 255, 0.9)',
              backdropFilter: 'blur(16px)',
              borderRadius: '50px',
              p: 0.6,
              boxShadow: '0 4px 20px rgba(0, 0, 0, 0.06)',
              border: '1px solid rgba(0, 0, 0, 0.08)',
              maxWidth: '100%',
              minHeight: 46,
              '& .MuiTabs-indicator': {
                display: 'none'
              },
              '& .MuiTabs-flexContainer': {
                gap: { xs: 0.4, sm: 0.5 }
              },
              '& .MuiTabs-scroller': {
                scrollbarWidth: 'none',
                '&::-webkit-scrollbar': {
                  display: 'none'
                }
              },
              '& .MuiTabScrollButton-root': {
                width: 28,
                color: 'var(--text-secondary, #64748b)'
              }
            }}
          >
            {SYSTEM_MODULES.map((module) => (
              <Tab
                key={module.id}
                icon={module.icon}
                iconPosition="start"
                label={module.tabLabel || module.name}
                sx={{
                  borderRadius: '40px',
                  minHeight: 40,
                  minWidth: 'auto',
                  px: { xs: 1.5, sm: 1.75, md: 1.85 },
                  py: 0.75,
                  fontSize: { xs: '0.8rem', sm: '0.84rem' },
                  fontWeight: 600,
                  textTransform: 'none',
                  whiteSpace: 'nowrap',
                  color: 'var(--text-secondary, #64748b)',
                  transition: 'all 0.25s ease',
                  '& .MuiTab-iconWrapper': {
                    mr: 0.7,
                    fontSize: '1.1rem'
                  },
                  '&.Mui-selected': {
                    color: '#ffffff !important',
                    fontWeight: 700,
                    background: 'linear-gradient(135deg, var(--primary-color, #10b981), #059669)',
                    boxShadow: '0 4px 14px rgba(16, 185, 129, 0.35)'
                  },
                  '&:hover:not(.Mui-selected)': {
                    background: 'rgba(16, 185, 129, 0.08)',
                    color: 'var(--primary-color, #10b981)'
                  }
                }}
              />
            ))}
          </Tabs>
        </Box>

        {/* Active Module Showcase Card */}
        <Card
          className="ecosystem-display-card"
          sx={{
            borderRadius: 4,
            overflow: 'hidden',
            boxShadow: '0 20px 40px rgba(0,0,0,0.08)',
            border: '1px solid rgba(0,0,0,0.08)',
            background: 'var(--card-bg, #ffffff)'
          }}
        >
          <Grid container sx={{ alignItems: 'stretch' }}>
            {/* Left Column: Module Description & Capabilities */}
            <Grid size={{ xs: 12, md: 7 }} sx={{ p: { xs: 3, sm: 3.5, md: 4 }, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1.5, flexWrap: 'wrap' }}>
                <Chip
                  label={currentModule.badge}
                  size="small"
                  sx={{
                    fontWeight: 700,
                    background: 'rgba(16, 185, 129, 0.12)',
                    color: 'var(--primary-color, #10b981)',
                    border: '1px solid rgba(16, 185, 129, 0.25)'
                  }}
                />
              </Box>

              <Typography
                variant="h4"
                sx={{
                  fontWeight: 800,
                  color: 'var(--text-primary, #0f172a)',
                  mb: 1.2,
                  fontSize: { xs: '1.3rem', sm: '1.6rem' },
                  lineHeight: 1.25
                }}
              >
                {currentModule.headline}
              </Typography>

              <Typography
                variant="body1"
                sx={{
                  color: 'var(--text-secondary, #475569)',
                  lineHeight: 1.6,
                  mb: 2,
                  fontSize: '0.92rem'
                }}
              >
                {currentModule.description}
              </Typography>

              {/* Target Roles Strip */}
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.8, mb: 2.2, flexWrap: 'wrap' }}>
                <BadgeIcon sx={{ fontSize: 16, color: 'var(--primary-color, #10b981)' }} />
                <Typography variant="caption" sx={{ fontWeight: 700, color: 'var(--text-secondary, #64748b)', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                  Built For:
                </Typography>
                {currentModule.targetRoles.map((role) => (
                  <Chip
                    key={role}
                    label={role}
                    size="small"
                    sx={{
                      background: 'rgba(241, 245, 249, 0.85)',
                      border: '1px solid rgba(203, 213, 225, 0.6)',
                      fontWeight: 600,
                      fontSize: '0.76rem',
                      height: 22
                    }}
                  />
                ))}
              </Box>

              {/* Core Capabilities in a Compact 2x3 Grid */}
              <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 1.2, mb: 3 }}>
                {currentModule.keyCapabilities.slice(0, 6).map((capability, idx) => (
                  <Box
                    key={idx}
                    sx={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: 1,
                      p: 1.2,
                      borderRadius: 2,
                      background: 'rgba(248, 250, 252, 0.85)',
                      border: '1px solid rgba(226, 232, 240, 0.8)'
                    }}
                  >
                    <CheckCircleIcon sx={{ fontSize: 16, color: 'var(--primary-color, #10b981)', mt: 0.25, flexShrink: 0 }} />
                    <Typography variant="body2" sx={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-primary, #1e293b)', lineHeight: 1.35 }}>
                      {capability}
                    </Typography>
                  </Box>
                ))}
              </Box>

              {/* Action Buttons */}
              <Box sx={{ display: 'flex', gap: 1.5, flexWrap: 'wrap' }}>
                <Button
                  component={Link}
                  to={currentModule.primaryLink}
                  variant="contained"
                  endIcon={<ArrowForwardIcon />}
                  sx={{
                    background: 'linear-gradient(135deg, var(--primary-color, #10b981), #059669)',
                    fontWeight: 700,
                    textTransform: 'none',
                    px: 2.8,
                    py: 1,
                    fontSize: '0.9rem',
                    borderRadius: 2,
                    boxShadow: '0 4px 14px rgba(16, 185, 129, 0.3)'
                  }}
                >
                  {currentModule.primaryLinkText}
                </Button>
                {currentModule.secondaryLink && (
                  <Button
                    component={Link}
                    to={currentModule.secondaryLink}
                    variant="outlined"
                    sx={{
                      borderColor: 'rgba(203, 213, 225, 0.9)',
                      color: 'var(--text-primary, #0f172a)',
                      fontWeight: 600,
                      textTransform: 'none',
                      px: 2.5,
                      py: 1,
                      fontSize: '0.9rem',
                      borderRadius: 2,
                      '&:hover': {
                        borderColor: 'var(--primary-color, #10b981)',
                        color: 'var(--primary-color, #10b981)'
                      }
                    }}
                  >
                    {currentModule.secondaryLinkText}
                  </Button>
                )}
              </Box>
            </Grid>

            {/* Right Column: Visual Showcase Graphic / Illustration */}
            <Grid
              size={{ xs: 12, md: 5 }}
              sx={{
                background: 'linear-gradient(145deg, #0f172a 0%, #1e293b 100%)',
                color: '#ffffff',
                p: { xs: 3, sm: 3.5, md: 4 },
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                position: 'relative',
                overflow: 'hidden'
              }}
            >
              <Box
                sx={{
                  position: 'relative',
                  zIndex: 2
                }}
              >
                <Box
                  sx={{
                    position: 'relative',
                    borderRadius: 3,
                    overflow: 'hidden',
                    mb: 2,
                    boxShadow: '0 16px 32px rgba(0,0,0,0.4)',
                    border: '1px solid rgba(255, 255, 255, 0.15)'
                  }}
                >
                  <img
                    src={currentModule.image}
                    alt={currentModule.name}
                    loading="lazy"
                    decoding="async"
                    style={{
                      width: '100%',
                      height: '240px',
                      objectFit: 'cover',
                      display: 'block'
                    }}
                  />
                  <Box
                    sx={{
                      position: 'absolute',
                      top: 12,
                      right: 12,
                      px: 1.2,
                      py: 0.4,
                      borderRadius: '20px',
                      background: 'rgba(15, 23, 42, 0.75)',
                      backdropFilter: 'blur(8px)',
                      border: '1px solid rgba(255, 255, 255, 0.2)',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 0.6
                    }}
                  >
                    <Box sx={{ width: 6, height: 6, borderRadius: '50%', background: '#34d399' }} />
                    <Typography variant="caption" sx={{ color: '#ffffff', fontWeight: 700, fontSize: '0.72rem' }}>
                      Active Module
                    </Typography>
                  </Box>
                </Box>

                <Box
                  sx={{
                    p: 2,
                    borderRadius: 2,
                    background: 'rgba(255, 255, 255, 0.07)',
                    backdropFilter: 'blur(8px)',
                    border: '1px solid rgba(255, 255, 255, 0.12)',
                    textAlign: 'left'
                  }}
                >
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.8, mb: 0.8 }}>
                    <SpeedIcon sx={{ fontSize: 18, color: '#34d399' }} />
                    <Typography variant="subtitle2" sx={{ fontWeight: 700, color: '#34d399', fontSize: '0.85rem' }}>
                      Enterprise Advantage
                    </Typography>
                  </Box>
                  <Typography variant="body2" sx={{ color: '#cbd5e1', lineHeight: 1.5, fontSize: '0.82rem' }}>
                    Seamless synchronization across all operational applications. Orders submitted on the Employee App or Customer QR immediately sync to the Owner Web POS, kitchen KOT stations, and update ingredient inventory BOM in real time.
                  </Typography>
                </Box>
              </Box>
            </Grid>
          </Grid>
        </Card>
      </Container>
    </Box>
  );
};

export default SystemEcosystem;
