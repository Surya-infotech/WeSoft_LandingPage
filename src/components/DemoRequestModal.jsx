import { useEffect, useState } from 'react';
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Dialog,
  DialogContent,
  DialogTitle,
  IconButton,
  MenuItem,
  TextField,
  Typography,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import CalendarTodayOutlinedIcon from '@mui/icons-material/CalendarTodayOutlined';
import { DEMO_MODAL_EVENT } from '../utils/demoModalEvent';

const INITIAL_FORM = {
  name: '',
  email: '',
  phone: '',
  restaurantName: '',
  branchesCount: '1',
  preferredDate: '',
  message: '',
};

const DemoRequestModal = () => {
  const [open, setOpen] = useState(false);
  const [source, setSource] = useState('landing_page');
  const [form, setForm] = useState(INITIAL_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const backendPath = import.meta.env.VITE_BACKEND_URL;

  useEffect(() => {
    const handler = (event) => {
      setSource(event?.detail?.source || 'landing_page');
      setErrorMsg('');
      setSubmitted(false);
      setOpen(true);
    };
    window.addEventListener(DEMO_MODAL_EVENT, handler);
    return () => window.removeEventListener(DEMO_MODAL_EVENT, handler);
  }, []);

  const handleClose = () => {
    if (submitting) return;
    setOpen(false);
  };

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    if (errorMsg) setErrorMsg('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;

    const cleanName = form.name.trim();
    const cleanEmail = form.email.trim();
    if (!cleanName || cleanName.length < 2) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setErrorMsg('Please enter a valid work email address.');
      return;
    }
    if (!backendPath) {
      setErrorMsg('Demo service endpoint is not configured.');
      return;
    }

    setSubmitting(true);
    setErrorMsg('');
    try {
      const response = await fetch(`${backendPath}/System/AddDemoRequest`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-user': 'admin',
        },
        body: JSON.stringify({
          name: cleanName,
          email: cleanEmail,
          phone: form.phone.trim(),
          restaurantName: form.restaurantName.trim(),
          branchesCount: form.branchesCount,
          preferredDate: form.preferredDate,
          message: form.message.trim(),
          source,
        }),
      });
      const data = await response.json().catch(() => ({}));
      if (response.ok) {
        setSubmitted(true);
        setForm(INITIAL_FORM);
      } else {
        setErrorMsg(data?.message || 'Unable to schedule demo right now. Please try again.');
      }
    } catch {
      setErrorMsg('Network error submitting demo request. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      maxWidth="sm"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: 3,
          overflow: 'hidden',
        },
      }}
    >
      <DialogTitle
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          bgcolor: '#f8fafc',
          borderBottom: '1px solid #e2e8f0',
          py: 2,
          px: 3,
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.2 }}>
          <CalendarTodayOutlinedIcon sx={{ color: 'var(--primary-color, #028802)' }} />
          <Typography variant="h6" sx={{ fontWeight: 700, fontSize: '1.1rem', color: '#0f172a' }}>
            Book a 1-on-1 SavoryOps Demo
          </Typography>
        </Box>
        <IconButton onClick={handleClose} size="small" aria-label="Close" disabled={submitting}>
          <CloseIcon fontSize="small" />
        </IconButton>
      </DialogTitle>

      <DialogContent sx={{ p: 3 }}>
        {submitted ? (
          <Box sx={{ textAlign: 'center', py: 3 }}>
            <CheckCircleOutlineIcon sx={{ fontSize: 56, color: 'var(--primary-color, #028802)', mb: 1.5 }} />
            <Typography variant="h6" sx={{ fontWeight: 700, mb: 1, color: '#0f172a' }}>
              Demo Request Confirmed
            </Typography>
            <Typography variant="body2" sx={{ color: '#475569', mb: 3 }}>
              Thank you! Our product specialist will reach out shortly to confirm your live walkthrough time.
            </Typography>
            <Button
              variant="contained"
              onClick={handleClose}
              sx={{
                bgcolor: 'var(--primary-color, #028802)',
                '&:hover': { bgcolor: 'var(--primary-dark, #016b01)' },
                borderRadius: 2,
                textTransform: 'none',
                fontWeight: 600,
                px: 3,
              }}
            >
              Done
            </Button>
          </Box>
        ) : (
          <Box component="form" onSubmit={handleSubmit} sx={{ mt: 1, display: 'flex', flexDirection: 'column', gap: 2 }}>
            <Typography variant="body2" sx={{ color: '#475569' }}>
              Tell us a bit about your restaurant and we will schedule a tailored POS, KDS, Inventory & QR walkthrough.
            </Typography>

            {errorMsg && <Alert severity="error">{errorMsg}</Alert>}

            <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2 }}>
              <TextField
                label="Full Name"
                value={form.name}
                onChange={handleChange('name')}
                required
                fullWidth
                size="small"
              />
              <TextField
                label="Work Email"
                type="email"
                value={form.email}
                onChange={handleChange('email')}
                required
                fullWidth
                size="small"
              />
            </Box>

            <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2 }}>
              <TextField
                label="Phone / WhatsApp"
                value={form.phone}
                onChange={handleChange('phone')}
                fullWidth
                size="small"
              />
              <TextField
                label="Restaurant / Brand Name"
                value={form.restaurantName}
                onChange={handleChange('restaurantName')}
                fullWidth
                size="small"
              />
            </Box>

            <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2 }}>
              <TextField
                select
                label="Number of Outlets"
                value={form.branchesCount}
                onChange={handleChange('branchesCount')}
                fullWidth
                size="small"
              >
                <MenuItem value="1">1 Location</MenuItem>
                <MenuItem value="2-5">2 - 5 Locations</MenuItem>
                <MenuItem value="6-20">6 - 20 Locations</MenuItem>
                <MenuItem value="20+">20+ Franchise / Enterprise</MenuItem>
              </TextField>
              <TextField
                label="Preferred Date"
                type="date"
                value={form.preferredDate}
                onChange={handleChange('preferredDate')}
                InputLabelProps={{ shrink: true }}
                fullWidth
                size="small"
              />
            </Box>

            <TextField
              label="What workflows would you like to see? (Optional)"
              value={form.message}
              onChange={handleChange('message')}
              multiline
              rows={2}
              fullWidth
              size="small"
            />

            <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 1.5, pt: 1 }}>
              <Button onClick={handleClose} disabled={submitting} sx={{ textTransform: 'none', color: '#64748b' }}>
                Cancel
              </Button>
              <Button
                type="submit"
                variant="contained"
                disabled={submitting}
                sx={{
                  bgcolor: 'var(--primary-color, #028802)',
                  '&:hover': { bgcolor: 'var(--primary-dark, #016b01)' },
                  borderRadius: 2,
                  textTransform: 'none',
                  fontWeight: 600,
                  px: 3,
                }}
              >
                {submitting ? <CircularProgress size={20} color="inherit" /> : 'Schedule Live Demo'}
              </Button>
            </Box>
          </Box>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default DemoRequestModal;
