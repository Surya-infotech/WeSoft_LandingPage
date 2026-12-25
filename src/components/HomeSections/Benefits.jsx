import { CheckCircle as CheckCircleIcon, Star as StarIcon } from '@mui/icons-material';
import { Box, Chip, Container, Typography } from '@mui/material';
import GetStartedButton from '../GetStartedButton';
import { useAppSettings } from '../../context/AppSettingsContext.jsx';

const Benefits = () => {
  const { softwareName } = useAppSettings();

  const benefits = [
    'Increase operational efficiency across POS, KDS & mobile terminals',
    'Live Customer Facing Display (CFD) with 0ms dual-screen cart & change sync',
    'Per-station POS register shifts, Cash In/Out tracking & blind Z-Report closing',
    'Instant QR table Waiter Call button with live WeSoft Crew alert banners',
    'Menu-assigned KOT stations with automatic combo item splitting & Bluetooth printing',
    'Timezone-aware branch operating hours & selective after-hours ordering controls',
    'Multi-business and multi-branch management with branch-level pricing, tax & hours control',
    'Built-in HRMS (Shift Scheduling, Time Clock, Leave & Payroll) + Loyalty, Memberships, Gift Cards & Cashback',
    '40+ real-time reports including Register Shifts, Loyalty, Gift Card Liability & 7-day Table Turn Heatmaps',
    'Direct commission-free Customer Website & 6-in-1 WeSoft Crew Mobile App'
  ];

  return (
    <Box
      id="benefits"
      className="benefits-section"
      sx={{
        padding: { xs: '60px 0', md: '80px 0' },
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      <Container maxWidth="lg">
        {/* Header Section */}
        <Box sx={{ textAlign: 'center', mb: { xs: 4, md: 6 } }}>
          <Box sx={{ mb: 3 }}>
            <Chip
              icon={<StarIcon />}
              label="Why Choose Us"
              sx={{
                background: 'linear-gradient(135deg, var(--primary-color), var(--secondary-color))',
                color: 'white',
                fontWeight: 600,
                fontSize: '0.9rem',
                padding: '8px 16px',
                '& .MuiChip-icon': {
                  color: 'white'
                }
              }}
            />
          </Box>

          <Typography
            variant="h2"
            component="h2"
            sx={{
              fontWeight: 800,
              fontSize: { xs: '2.5rem', md: '3.5rem', lg: '4rem' },
              color: '#1a1a1a',
              mb: 2,
              background: 'linear-gradient(135deg, color-mix(in srgb, var(--primary-color) 70%, #000), var(--primary-color), var(--secondary-color))',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              textShadow: '0 2px 4px rgba(0,0,0,0.1)'
            }}
          >
            Why Choose {softwareName}?
          </Typography>

          <Typography
            variant="h5"
            sx={{
              color: '#666666',
              fontSize: { xs: '1.1rem', md: '1.25rem' },
              maxWidth: '700px',
              margin: '0 auto',
              lineHeight: 1.6,
              fontWeight: 500
            }}
          >
            Transform your dining and kitchen operations with our all-in-one cloud platform
          </Typography>
        </Box>

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: 'minmax(0, 1fr) minmax(0, 0.95fr)' },
            gap: { xs: 4, md: 6 },
            alignItems: 'center'
          }}
        >
          {/* Left Column - Benefits List */}
          <Box>
            <Box
              sx={{
                mb: 4,
                maxWidth: 620,
                mx: { xs: 'auto', md: 0 },
                display: 'grid',
                gap: 1.5,
                width: '100%'
              }}
            >
              {benefits.map((benefit, index) => (
                <Box
                  key={index}
                  sx={{
                    display: 'grid',
                    gridTemplateColumns: '34px minmax(0, 1fr)',
                    alignItems: 'start',
                    columnGap: 2,
                    borderRadius: '12px',
                    padding: '8px 10px',
                    backgroundColor: 'rgba(255,255,255,0.65)',
                    border: '1px solid rgba(15, 23, 42, 0.06)',
                    width: '100%'
                  }}
                >
                  <Box
                    sx={{
                      width: '34px',
                      height: '34px',
                      background: 'linear-gradient(135deg, var(--secondary-color), color-mix(in srgb, var(--secondary-color) 80%, #fff))',
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'white',
                      flexShrink: 0,
                      boxShadow: '0 4px 12px color-mix(in srgb, var(--secondary-color) 30%, transparent)'
                    }}
                  >
                    <CheckCircleIcon sx={{ fontSize: 18 }} />
                  </Box>
                  <Typography
                    variant="body1"
                    sx={{
                      color: '#333333',
                      fontSize: { xs: '1rem', md: '1.08rem' },
                      fontWeight: 500,
                      lineHeight: 1.45,
                      textAlign: 'left',
                      pt: '4px'
                    }}
                  >
                    {benefit}
                  </Typography>
                </Box>
              ))}
            </Box>

            <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
              <GetStartedButton
                className="coming-soon-text"
                sx={{
                  padding: '12px 32px',
                  fontSize: '1.1rem',
                  fontWeight: 600,
                  borderRadius: '50px',
                  minHeight: '48px',
                  animation: 'fadeInUp 0.8s ease-out 0.6s both'
                }}
              />
            </Box>
          </Box>

          {/* Right Column - POS&KOT Image */}
          <Box
            sx={{
              display: 'flex',
              justifyContent: { xs: 'center', md: 'flex-end' },
              alignItems: 'center',
              width: '100%'
            }}
          >
            <Box
              sx={{
                position: 'relative',
                borderRadius: '20px',
                overflow: 'hidden',
                boxShadow: '0 20px 50px rgba(15, 23, 42, 0.18)',
                border: '1px solid rgba(255, 255, 255, 0.3)',
                width: '100%',
                maxWidth: { xs: 520, md: 560, lg: 620 },
                marginLeft: { md: 'auto' }
              }}
            >
              <Box
                component="img"
                src="/images/features/restaurant-operations.jpg"
                alt="Streamlined Restaurant Kitchen and Floor Operations in Action"
                sx={{
                  width: '100%',
                  height: 'auto',
                  display: 'block',
                  transition: 'transform 0.5s ease',
                  '&:hover': {
                    transform: 'scale(1.03)'
                  }
                }}
              />
              <Box
                sx={{
                  position: 'absolute',
                  top: 16,
                  left: 16,
                  bgcolor: 'rgba(15, 23, 42, 0.78)',
                  backdropFilter: 'blur(8px)',
                  color: '#ffffff',
                  fontSize: '0.78rem',
                  fontWeight: 700,
                  px: 1.5,
                  py: 0.6,
                  borderRadius: '50px',
                  border: '1px solid rgba(255, 255, 255, 0.25)',
                  letterSpacing: '0.02em',
                  textTransform: 'uppercase'
                }}
              >
                Live Kitchen & POS Sync
              </Box>
            </Box>
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default Benefits;
