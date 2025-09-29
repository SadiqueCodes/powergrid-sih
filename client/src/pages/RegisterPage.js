import React, { useState } from 'react';
import {
  Box,
  Container,
  Paper,
  TextField,
  Button,
  Typography,
  Grid,
  Link,
  MenuItem,
  Chip
} from '@mui/material';
import { Language } from '@mui/icons-material';
import { Link as RouterLink } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';

const RegisterPage = () => {
  const { t } = useTranslation();
  const { register } = useAuth();
  const { language, toggleLanguage, getLanguageLabel } = useLanguage();
  
  const [formData, setFormData] = useState({
    employeeId: '',
    email: '',
    password: '',
    firstName: '',
    lastName: '',
    department: '',
    designation: '',
    phone: '',
    location: '',
    preferredLanguage: 'hindi'
  });
  const [loading, setLoading] = useState(false);

  const departments = [
    'IT Department',
    'Operations',
    'Finance',
    'Human Resources',
    'Engineering',
    'Maintenance',
    'Planning',
    'Commercial'
  ];

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    await register(formData);
    setLoading(false);
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #1976d2 0%, #42a5f5 100%)',
        display: 'flex',
        alignItems: 'center',
        py: 4
      }}
    >
      <Container maxWidth="md">
        <Paper
          elevation={24}
          sx={{
            p: 4,
            borderRadius: 3,
            background: 'rgba(255,255,255,0.95)',
            backdropFilter: 'blur(10px)'
          }}
        >
          <Box sx={{ textAlign: 'center', mb: 3 }}>
            <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 2, mb: 3 }}>
              <Typography variant="h4" component="h2" color="primary" fontWeight="bold">
                {t('auth.registerTitle')}
              </Typography>
              {/* Language toggle right after title */}
              <Chip
                icon={<Language />}
                label={getLanguageLabel(language)}
                onClick={toggleLanguage}
                variant="outlined"
                size="small"
                sx={{ cursor: 'pointer' }}
              />
            </Box>
          </Box>

          <Box component="form" onSubmit={handleSubmit}>
            <Grid container spacing={2}>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  name="employeeId"
                  label={t('auth.employeeId')}
                  value={formData.employeeId}
                  onChange={handleInputChange}
                  required
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  name="email"
                  label={t('auth.email')}
                  type="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  name="firstName"
                  label={t('auth.firstName')}
                  value={formData.firstName}
                  onChange={handleInputChange}
                  required
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  name="lastName"
                  label={t('auth.lastName')}
                  value={formData.lastName}
                  onChange={handleInputChange}
                  required
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  name="department"
                  label={t('auth.department')}
                  select
                  value={formData.department}
                  onChange={handleInputChange}
                  required
                >
                  {departments.map((dept) => (
                    <MenuItem key={dept} value={dept}>
                      {dept}
                    </MenuItem>
                  ))}
                </TextField>
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  name="designation"
                  label={t('auth.designation')}
                  value={formData.designation}
                  onChange={handleInputChange}
                  required
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  name="phone"
                  label={t('auth.phone')}
                  value={formData.phone}
                  onChange={handleInputChange}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  name="location"
                  label={t('auth.location')}
                  value={formData.location}
                  onChange={handleInputChange}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  name="password"
                  label={t('auth.password')}
                  type="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  required
                  helperText={language === 'hi' 
                    ? 'कम से कम 6 अक्षर का पासवर्ड' 
                    : 'Password must be at least 6 characters'}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  name="preferredLanguage"
                  label={language === 'hi' ? 'पसंदीदा भाषा' : 'Preferred Language'}
                  select
                  value={formData.preferredLanguage}
                  onChange={handleInputChange}
                >
                  <MenuItem value="hindi">हिंदी (Hindi)</MenuItem>
                  <MenuItem value="english">English</MenuItem>
                </TextField>
              </Grid>
            </Grid>

            <Button
              type="submit"
              fullWidth
              variant="contained"
              size="large"
              disabled={loading}
              sx={{
                mt: 3,
                mb: 2,
                py: 1.5,
                fontSize: '1.1rem',
                background: 'linear-gradient(45deg, #1976d2 30%, #42a5f5 90%)',
                boxShadow: '0 3px 5px 2px rgba(25, 118, 210, .3)',
              }}
            >
              {loading ? t('common.loading') : t('auth.register')}
            </Button>

            <Box sx={{ textAlign: 'center' }}>
              <Link component={RouterLink} to="/login" variant="body2">
                {language === 'hi' 
                  ? 'पहले से खाता है? साइन इन करें' 
                  : "Already have an account? Sign in"}
              </Link>
            </Box>
          </Box>
        </Paper>
      </Container>
    </Box>
  );
};

export default RegisterPage;