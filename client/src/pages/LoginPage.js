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
        background: `
          linear-gradient(135deg, #1976d2 0%, #42a5f5 100%),
          radial-gradient(circle at 20% 50%, rgba(255,255,255,0.1) 0%, transparent 50%),
          radial-gradient(circle at 80% 20%, rgba(255,255,255,0.05) 0%, transparent 50%),
          radial-gradient(circle at 40% 80%, rgba(255,255,255,0.03) 0%, transparent 50%),
          repeating-linear-gradient(
            45deg,
            transparent,
            transparent 80px,
            rgba(255,255,255,0.05) 80px,
            rgba(255,255,255,0.05) 85px
          )
        `,
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        py: 4,
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundImage: `
            url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.03'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")
          `,
          backgroundSize: '30px 30px',
          opacity: 0.1,
          pointerEvents: 'none'
        },
        '&::after': {
          content: '""',
          position: 'absolute',
          top: '10%',
          right: '10%',
          width: '200px',
          height: '200px',
          background: 'radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 70%)',
          borderRadius: '50%',
          pointerEvents: 'none'
        }
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={4} alignItems="center">
          {/* Left side - Welcome content */}
          <Grid item xs={12} md={6}>
            <Box sx={{ color: 'white', mb: 4, position: 'relative' }}>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                <Box sx={{ 
                  width: 80, 
                  height: 80, 
                  background: 'rgba(255,255,255,0.95)', 
                  borderRadius: '16px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  mr: 3,
                  backdropFilter: 'blur(10px)',
                  boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
                  border: '1px solid rgba(255,255,255,0.2)'
                }}>
                  <img 
                    src="/powergrid-logo.png" 
                    alt="POWERGRID Official Logo"
                    style={{ 
                      width: '70px', 
                      height: '70px',
                      objectFit: 'contain'
                    }}
                    onError={(e) => {
                      // Fallback to icon if logo doesn't load
                      e.target.style.display = 'none';
                      e.target.nextSibling.style.display = 'block';
                    }}
                  />
                  <ElectricalServices 
                    sx={{ 
                      fontSize: 40, 
                      color: '#1976d2',
                      display: 'none' // Hidden by default, shown on image error
                    }} 
                  />
                </Box>
                <Box>
                  <Typography variant="h2" component="h1" fontWeight="bold" sx={{ 
                    lineHeight: 1,
                    textShadow: '2px 2px 4px rgba(0,0,0,0.3)'
                  }}>
                    POWERGRID
                  </Typography>
                  <Typography variant="body1" sx={{ 
                    opacity: 0.9, 
                    fontWeight: 400,
                    fontSize: '0.9rem',
                    textShadow: '1px 1px 2px rgba(0,0,0,0.3)'
                  }}>
                    Power Grid Corporation of India Limited
                  </Typography>
                  <Typography variant="body2" sx={{ 
                    opacity: 0.7, 
                    fontWeight: 300,
                    fontSize: '0.8rem',
                    fontStyle: 'italic'
                  }}>
                    Powering India's Growth
                  </Typography>
                </Box>
              </Box>
              <Typography variant="h4" gutterBottom sx={{ 
                background: 'linear-gradient(45deg, #ffffff 30%, #e3f2fd 90%)',
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                fontWeight: 600
              }}>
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
                <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 2, mb: 3 }}>
                  <Typography variant="h4" component="h2" color="primary" fontWeight="bold">
                    {t('auth.loginTitle')}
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