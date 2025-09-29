import React, { useState } from 'react';
import {
  Box,
  Container,
  Paper,
  TextField,
  Button,
  Typography,
  IconButton,
  InputAdornment,
  Link,
  Grid,
  Card,
  CardContent,
  Chip
} from '@mui/material';
import {
  Visibility,
  VisibilityOff,
  Language,
  ElectricalServices,
  Speed
} from '@mui/icons-material';
import { Link as RouterLink } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';

const LoginPage = () => {
  const { t } = useTranslation();
  const { login } = useAuth();
  const { language, toggleLanguage, getLanguageLabel } = useLanguage();
  
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    await login(formData.email, formData.password);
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
      <Container maxWidth="lg">
        <Grid container spacing={4} alignItems="center">
          {/* Left side - Welcome content */}
          <Grid item xs={12} md={6}>
            <Box sx={{ color: 'white', mb: 4 }}>
              <Typography variant="h2" component="h1" gutterBottom fontWeight="bold">
                POWERGRID
              </Typography>
              <Typography variant="h4" gutterBottom>
                Smart Helpdesk System
              </Typography>
              <Typography variant="h6" sx={{ opacity: 0.9, mb: 4 }}>
                {t('auth.welcomeMessage')}
              </Typography>
              
              {/* Features */}
              <Grid container spacing={2}>
                <Grid item xs={12} sm={6}>
                  <Card sx={{ backgroundColor: 'rgba(255,255,255,0.1)', color: 'white' }}>
                    <CardContent sx={{ textAlign: 'center', py: 3 }}>
                      <Speed sx={{ fontSize: 48, mb: 2 }} />
                      <Typography variant="h6" gutterBottom>
                        {language === 'hi' ? 'तत्काल सहायता' : 'Instant Support'}
                      </Typography>
                      <Typography variant="body2" sx={{ opacity: 0.8 }}>
                        {language === 'hi' 
                          ? 'AI चैटबॉट के साथ 24/7 सहायता' 
                          : '24/7 support with AI chatbot'}
                      </Typography>
                    </CardContent>
                  </Card>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Card sx={{ backgroundColor: 'rgba(255,255,255,0.1)', color: 'white' }}>
                    <CardContent sx={{ textAlign: 'center', py: 3 }}>
                      <ElectricalServices sx={{ fontSize: 48, mb: 2 }} />
                      <Typography variant="h6" gutterBottom>
                        {language === 'hi' ? 'एकीकृत समाधान' : 'Unified Solution'}
                      </Typography>
                      <Typography variant="body2" sx={{ opacity: 0.8 }}>
                        {language === 'hi' 
                          ? 'सभी IT सेवाओं के लिए एक स्थान' 
                          : 'One place for all IT services'}
                      </Typography>
                    </CardContent>
                  </Card>
                </Grid>
              </Grid>
            </Box>
          </Grid>

          {/* Right side - Login form */}
          <Grid item xs={12} md={6}>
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
                <Typography variant="h4" component="h2" gutterBottom color="primary" fontWeight="bold">
                  {t('auth.loginTitle')}
                </Typography>
                
                {/* Language toggle */}
                <Box sx={{ display: 'flex', justifyContent: 'center', mb: 3 }}>
                  <Chip
                    icon={<Language />}
                    label={getLanguageLabel(language)}
                    onClick={toggleLanguage}
                    variant="outlined"
                    sx={{ cursor: 'pointer' }}
                  />
                </Box>
              </Box>

              <Box component="form" onSubmit={handleSubmit}>
                <TextField
                  fullWidth
                  name="email"
                  label={t('auth.email')}
                  type="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  margin="normal"
                  required
                  autoFocus
                  sx={{ mb: 2 }}
                />

                <TextField
                  fullWidth
                  name="password"
                  label={t('auth.password')}
                  type={showPassword ? 'text' : 'password'}
                  value={formData.password}
                  onChange={handleInputChange}
                  margin="normal"
                  required
                  sx={{ mb: 3 }}
                  InputProps={{
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton
                          onClick={() => setShowPassword(!showPassword)}
                          edge="end"
                        >
                          {showPassword ? <VisibilityOff /> : <Visibility />}
                        </IconButton>
                      </InputAdornment>
                    ),
                  }}
                />

                <Button
                  type="submit"
                  fullWidth
                  variant="contained"
                  size="large"
                  disabled={loading}
                  sx={{
                    py: 1.5,
                    mb: 2,
                    fontSize: '1.1rem',
                    background: 'linear-gradient(45deg, #1976d2 30%, #42a5f5 90%)',
                    boxShadow: '0 3px 5px 2px rgba(25, 118, 210, .3)',
                  }}
                >
                  {loading ? t('common.loading') : t('auth.login')}
                </Button>

                <Box sx={{ textAlign: 'center' }}>
                  <Link component={RouterLink} to="/register" variant="body2">
                    {language === 'hi' 
                      ? 'नया खाता बनाएं' 
                      : "Don't have an account? Sign up"}
                  </Link>
                </Box>
              </Box>

              {/* Demo credentials */}
              <Box sx={{ mt: 3, p: 2, backgroundColor: 'rgba(25, 118, 210, 0.05)', borderRadius: 2 }}>
                <Typography variant="body2" color="text.secondary" gutterBottom>
                  <strong>{language === 'hi' ? 'डेमो क्रेडेंशियल:' : 'Demo Credentials:'}</strong>
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  <strong>{language === 'hi' ? 'कर्मचारी:' : 'Employee:'}</strong> employee@powergrid.in / password123
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  <strong>{language === 'hi' ? 'एडमिन:' : 'Admin:'}</strong> admin@powergrid.in / admin123
                </Typography>
              </Box>
            </Paper>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default LoginPage;