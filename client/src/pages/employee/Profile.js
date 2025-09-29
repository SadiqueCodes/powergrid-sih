import React, { useState } from 'react';
import {
  Container,
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
  Grid,
  Avatar,
  Box,
  Switch,
  FormControlLabel,
  Divider,
  MenuItem,
  Chip,
  Alert
} from '@mui/material';
import {
  Edit,
  Save,
  Cancel,
  Person,
  Email,
  Phone,
  Business,
  LocationOn
} from '@mui/icons-material';
import { useAuth } from '../../contexts/AuthContext';
import { useLanguage } from '../../contexts/LanguageContext';

const Profile = () => {
  const { user, updateProfile } = useAuth();
  const { language } = useLanguage();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    firstName: user?.firstName || '',
    lastName: user?.lastName || '',
    email: user?.email || '',
    phone: user?.phone || '',
    department: user?.department || '',
    designation: user?.designation || '',
    location: user?.location || '',
    preferredLanguage: user?.preferredLanguage || 'hindi'
  });
  const [notifications, setNotifications] = useState({
    email: user?.notificationPreferences?.email || true,
    sms: user?.notificationPreferences?.sms || false,
    push: user?.notificationPreferences?.push || true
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

  const handleNotificationChange = (type) => (event) => {
    setNotifications({
      ...notifications,
      [type]: event.target.checked
    });
  };

  const handleSave = async () => {
    setLoading(true);
    try {
      const updateData = {
        ...formData,
        notificationPreferences: notifications
      };
      const result = await updateProfile(updateData);
      if (result.success) {
        setIsEditing(false);
      }
    } catch (error) {
      console.error('Profile update error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    setFormData({
      firstName: user?.firstName || '',
      lastName: user?.lastName || '',
      email: user?.email || '',
      phone: user?.phone || '',
      department: user?.department || '',
      designation: user?.designation || '',
      location: user?.location || '',
      preferredLanguage: user?.preferredLanguage || 'hindi'
    });
    setIsEditing(false);
  };

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Typography variant="h4" color="primary" fontWeight="bold" gutterBottom>
        {language === 'hi' ? 'मेरी प्रोफाइल' : 'My Profile'}
      </Typography>

      {/* Profile Header */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 3, mb: 3 }}>
            <Avatar
              src={user?.profileImage}
              sx={{ 
                width: 100, 
                height: 100, 
                bgcolor: 'primary.main',
                fontSize: '2rem'
              }}
            >
              {user?.firstName?.charAt(0)}{user?.lastName?.charAt(0)}
            </Avatar>
            <Box>
              <Typography variant="h5" fontWeight="bold">
                {user?.firstName} {user?.lastName}
              </Typography>
              <Typography variant="body1" color="text.secondary" sx={{ mb: 1 }}>
                {user?.designation}
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                {language === 'hi' ? 'कर्मचारी आईडी:' : 'Employee ID:'} {user?.employeeId}
              </Typography>
              <Chip 
                label={user?.role} 
                color="primary" 
                size="small" 
                sx={{ textTransform: 'capitalize' }}
              />
            </Box>
            <Box sx={{ ml: 'auto' }}>
              {!isEditing ? (
                <Button
                  variant="outlined"
                  startIcon={<Edit />}
                  onClick={() => setIsEditing(true)}
                >
                  {language === 'hi' ? 'संपादित करें' : 'Edit'}
                </Button>
              ) : (
                <Box sx={{ display: 'flex', gap: 1 }}>
                  <Button
                    variant="contained"
                    startIcon={<Save />}
                    onClick={handleSave}
                    disabled={loading}
                  >
                    {language === 'hi' ? 'सेव करें' : 'Save'}
                  </Button>
                  <Button
                    variant="outlined"
                    startIcon={<Cancel />}
                    onClick={handleCancel}
                  >
                    {language === 'hi' ? 'रद्द करें' : 'Cancel'}
                  </Button>
                </Box>
              )}
            </Box>
          </Box>

          {isEditing && (
            <Alert severity="info" sx={{ mb: 3 }}>
              {language === 'hi' 
                ? 'आप अपनी व्यक्तिगत जानकारी को संपादित कर रहे हैं। परिवर्तन सहेजने के लिए "सेव करें" पर क्लिक करें।'
                : 'You are editing your personal information. Click "Save" to save changes.'}
            </Alert>
          )}
        </CardContent>
      </Card>

      {/* Personal Information */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Person color="primary" />
            {language === 'hi' ? 'व्यक्तिगत जानकारी' : 'Personal Information'}
          </Typography>
          <Divider sx={{ mb: 3 }} />

          <Grid container spacing={3}>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label={language === 'hi' ? 'पहला नाम' : 'First Name'}
                name="firstName"
                value={formData.firstName}
                onChange={handleInputChange}
                disabled={!isEditing}
                required
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label={language === 'hi' ? 'अंतिम नाम' : 'Last Name'}
                name="lastName"
                value={formData.lastName}
                onChange={handleInputChange}
                disabled={!isEditing}
                required
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label={language === 'hi' ? 'विभाग' : 'Department'}
                name="department"
                select
                value={formData.department}
                onChange={handleInputChange}
                disabled={!isEditing}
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
                label={language === 'hi' ? 'पदनाम' : 'Designation'}
                name="designation"
                value={formData.designation}
                onChange={handleInputChange}
                disabled={!isEditing}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label={language === 'hi' ? 'स्थान' : 'Location'}
                name="location"
                value={formData.location}
                onChange={handleInputChange}
                disabled={!isEditing}
                InputProps={{
                  startAdornment: <LocationOn color="action" sx={{ mr: 1 }} />
                }}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label={language === 'hi' ? 'पसंदीदा भाषा' : 'Preferred Language'}
                name="preferredLanguage"
                select
                value={formData.preferredLanguage}
                onChange={handleInputChange}
                disabled={!isEditing}
              >
                <MenuItem value="hindi">हिंदी (Hindi)</MenuItem>
                <MenuItem value="english">English</MenuItem>
              </TextField>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      {/* Contact Information */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Email color="primary" />
            {language === 'hi' ? 'संपर्क जानकारी' : 'Contact Information'}
          </Typography>
          <Divider sx={{ mb: 3 }} />

          <Grid container spacing={3}>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label={language === 'hi' ? 'ईमेल' : 'Email'}
                name="email"
                type="email"
                value={formData.email}
                onChange={handleInputChange}
                disabled={!isEditing}
                InputProps={{
                  startAdornment: <Email color="action" sx={{ mr: 1 }} />
                }}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label={language === 'hi' ? 'फोन नंबर' : 'Phone Number'}
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                disabled={!isEditing}
                InputProps={{
                  startAdornment: <Phone color="action" sx={{ mr: 1 }} />
                }}
              />
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      {/* Notification Preferences */}
      <Card>
        <CardContent>
          <Typography variant="h6" gutterBottom color="primary">
            {language === 'hi' ? 'सूचना प्राथमिकताएं' : 'Notification Preferences'}
          </Typography>
          <Divider sx={{ mb: 3 }} />

          <Grid container spacing={2}>
            <Grid item xs={12}>
              <FormControlLabel
                control={
                  <Switch
                    checked={notifications.email}
                    onChange={handleNotificationChange('email')}
                    disabled={!isEditing}
                  />
                }
                label={
                  <Box>
                    <Typography variant="body2" fontWeight="medium">
                      {language === 'hi' ? 'ईमेल सूचनाएं' : 'Email Notifications'}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {language === 'hi' 
                        ? 'टिकट अपडेट और महत्वपूर्ण सूचनाएं ईमेल द्वारा प्राप्त करें'
                        : 'Receive ticket updates and important notifications via email'}
                    </Typography>
                  </Box>
                }
              />
            </Grid>
            <Grid item xs={12}>
              <FormControlLabel
                control={
                  <Switch
                    checked={notifications.sms}
                    onChange={handleNotificationChange('sms')}
                    disabled={!isEditing}
                  />
                }
                label={
                  <Box>
                    <Typography variant="body2" fontWeight="medium">
                      {language === 'hi' ? 'SMS सूचनाएं' : 'SMS Notifications'}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {language === 'hi' 
                        ? 'महत्वपूर्ण अपडेट SMS द्वारा प्राप्त करें'
                        : 'Receive critical updates via SMS'}
                    </Typography>
                  </Box>
                }
              />
            </Grid>
            <Grid item xs={12}>
              <FormControlLabel
                control={
                  <Switch
                    checked={notifications.push}
                    onChange={handleNotificationChange('push')}
                    disabled={!isEditing}
                  />
                }
                label={
                  <Box>
                    <Typography variant="body2" fontWeight="medium">
                      {language === 'hi' ? 'पुश सूचनाएं' : 'Push Notifications'}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {language === 'hi' 
                        ? 'मोबाइल ऐप पर तत्काल सूचनाएं प्राप्त करें'
                        : 'Receive instant notifications on mobile app'}
                    </Typography>
                  </Box>
                }
              />
            </Grid>
          </Grid>
        </CardContent>
      </Card>
    </Container>
  );
};

export default Profile;