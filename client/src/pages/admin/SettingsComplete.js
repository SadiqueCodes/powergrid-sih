import React, { useState } from 'react';
import {
  Container,
  Typography,
  Card,
  CardContent,
  Grid,
  Box,
  Button,
  Switch,
  FormControlLabel,
  TextField,
  Divider,
  Alert,
  Paper,
  Chip,
  List,
  ListItem,
  ListItemText,
  ListItemSecondaryAction,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Tab,
  Tabs
} from '@mui/material';
import {
  Settings,
  Notifications,
  Security,
  Link,
  Email,
  Sms,
  Wifi,
  Storage,
  Backup,
  Update,
  Test,
  Save,
  Refresh,
  Timer
} from '@mui/icons-material';
import { useLanguage } from '../../contexts/LanguageContext';

const SettingsComplete = () => {
  const { language } = useLanguage();
  const [currentTab, setCurrentTab] = useState(0);
  const [testDialogOpen, setTestDialogOpen] = useState(false);
  const [settings, setSettings] = useState({
    notifications: {
      emailEnabled: true,
      smsEnabled: false,
      pushEnabled: true,
      slaBreach: true,
      ticketAssignment: true,
      dailyReports: false
    },
    integrations: {
      glpiEnabled: false,
      solmanEnabled: false,
      emailMonitoring: true,
      ldapAuth: false
    },
    system: {
      maintenanceMode: false,
      debugMode: false,
      autoBackup: true,
      sessionTimeout: 480, // minutes
      maxFileSize: 10, // MB
      languageDetection: true
    },
    sla: {
      responseTime: {
        critical: 1,
        high: 4,
        medium: 8,
        low: 24
      },
      resolutionTime: {
        critical: 4,
        high: 8,
        medium: 24,
        low: 72
      }
    }
  });

  const handleSettingChange = (category, setting) => (event) => {
    const value = event.target.type === 'checkbox' ? event.target.checked : event.target.value;
    setSettings(prev => ({
      ...prev,
      [category]: {
        ...prev[category],
        [setting]: value
      }
    }));
  };

  const TabPanel = ({ children, value, index }) => (
    <Box hidden={value !== index} sx={{ pt: 3 }}>
      {value === index && children}
    </Box>
  );

  const integrationStatus = [
    { name: 'GLPI Integration', status: settings.integrations.glpiEnabled, lastSync: '2024-11-30 14:30' },
    { name: 'SAP Solman', status: settings.integrations.solmanEnabled, lastSync: 'Never' },
    { name: 'Email Monitoring', status: settings.integrations.emailMonitoring, lastSync: '2024-12-01 15:45' },
    { name: 'LDAP Authentication', status: settings.integrations.ldapAuth, lastSync: 'N/A' }
  ];

  return (
    <Container maxWidth="xl" sx={{ py: 3 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Box>
          <Typography variant="h4" gutterBottom fontWeight="bold" color="primary">
            {language === 'hi' ? 'सिस्टम सेटिंग्स' : 'System Settings'}
          </Typography>
          <Typography variant="body1" color="text.secondary">
            {language === 'hi' 
              ? 'POWERGRID हेल्पडेस्क सिस्टम कॉन्फ़िगरेशन और प्राथमिकताएं'
              : 'POWERGRID Helpdesk system configuration and preferences'}
          </Typography>
        </Box>
        
        <Box sx={{ display: 'flex', gap: 2 }}>
          <Button variant="outlined" startIcon={<Backup />}>
            {language === 'hi' ? 'बैकअप' : 'Backup'}
          </Button>
          <Button variant="contained" startIcon={<Save />}>
            {language === 'hi' ? 'सहेजें' : 'Save All'}
          </Button>
        </Box>
      </Box>

      <Card sx={{ borderRadius: 0 }}>
        <Box sx={{ borderBottom: 1, borderColor: 'divider', p: 2 }}>
          <Tabs value={currentTab} onChange={(e, newValue) => setCurrentTab(newValue)} sx={{ mt: 1 }}>
            <Tab 
              label={language === 'hi' ? 'सूचनाएं' : 'Notifications'} 
              icon={<Notifications />} 
              sx={{ minHeight: 72, py: 2 }}
            />
            <Tab 
              label={language === 'hi' ? 'एकीकरण' : 'Integrations'} 
              icon={<Link />} 
              sx={{ minHeight: 72, py: 2 }}
            />
            <Tab 
              label={language === 'hi' ? 'सिस्टम' : 'System'} 
              icon={<Settings />} 
              sx={{ minHeight: 72, py: 2 }}
            />
            <Tab 
              label={language === 'hi' ? 'SLA लक्ष्य' : 'SLA Targets'} 
              icon={<Timer />} 
              sx={{ minHeight: 72, py: 2 }}
            />
          </Tabs>
        </Box>

        {/* Notifications Tab */}
        <TabPanel value={currentTab} index={0}>
          <CardContent sx={{ p: 4 }}>
            <Typography variant="h5" gutterBottom color="primary" sx={{ mb: 4 }}>
              {language === 'hi' ? 'सूचना सेटिंग्स' : 'Notification Settings'}
            </Typography>
            
            <Grid container spacing={4}>
              <Grid item xs={12} md={8}>
                <Paper sx={{ p: 4, borderRadius: 2 }}>
                  <Typography variant="h6" gutterBottom sx={{ mb: 3 }}>
                    {language === 'hi' ? 'सूचना चैनल' : 'Notification Channels'}
                  </Typography>
                  
                  <Box sx={{ mb: 3 }}>
                    <FormControlLabel
                      control={
                        <Switch 
                          checked={settings.notifications.emailEnabled}
                          onChange={handleSettingChange('notifications', 'emailEnabled')}
                        />
                      }
                      label={
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <Email color="action" />
                          <Box>
                            <Typography variant="body1" fontWeight="500">
                              {language === 'hi' ? 'ईमेल सूचनाएं' : 'Email Notifications'}
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                              {language === 'hi' ? 'महत्वपूर्ण अपडेट के लिए ईमेल भेजें' : 'Send emails for important updates'}
                            </Typography>
                          </Box>
                        </Box>
                      }
                      sx={{ width: '100%', m: 0, p: 2, border: '1px solid #f1f5f9', borderRadius: 2 }}
                    />
                  </Box>
                  
                  <Box sx={{ mb: 3 }}>
                    <FormControlLabel
                      control={
                        <Switch 
                          checked={settings.notifications.smsEnabled}
                          onChange={handleSettingChange('notifications', 'smsEnabled')}
                        />
                      }
                      label={
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <Sms color="action" />
                          <Box>
                            <Typography variant="body1" fontWeight="500">
                              {language === 'hi' ? 'SMS सूचनाएं' : 'SMS Notifications'}
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                              {language === 'hi' ? 'गंभीर अलर्ट के लिए SMS भेजें' : 'Send SMS for critical alerts'}
                            </Typography>
                          </Box>
                        </Box>
                      }
                      sx={{ width: '100%', m: 0, p: 2, border: '1px solid #f1f5f9', borderRadius: 2 }}
                    />
                  </Box>
                  
                  <Box sx={{ mb: 3 }}>
                    <FormControlLabel
                      control={
                        <Switch 
                          checked={settings.notifications.pushEnabled}
                          onChange={handleSettingChange('notifications', 'pushEnabled')}
                        />
                      }
                      label={
                        <Box>
                          <Typography variant="body1" fontWeight="500">
                            {language === 'hi' ? 'पुश सूचनाएं (मोबाइल)' : 'Push Notifications (Mobile)'}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            {language === 'hi' ? 'मोबाइल ऐप पर तत्काल अलर्ट' : 'Instant alerts on mobile app'}
                          </Typography>
                        </Box>
                      }
                      sx={{ width: '100%', m: 0, p: 2, border: '1px solid #f1f5f9', borderRadius: 2 }}
                    />
                  </Box>
                </Paper>
              </Grid>
              
              <Grid item xs={12} md={4}>
                <Paper sx={{ p: 4, borderRadius: 2 }}>
                  <Typography variant="h6" gutterBottom sx={{ mb: 3 }}>
                    {language === 'hi' ? 'स्वचालित अलर्ट' : 'Automated Alerts'}
                  </Typography>
                  
                  <Box sx={{ mb: 3 }}>
                    <FormControlLabel
                      control={
                        <Switch 
                          checked={settings.notifications.slaBreach}
                          onChange={handleSettingChange('notifications', 'slaBreach')}
                        />
                      }
                      label={
                        <Box>
                          <Typography variant="body1" fontWeight="500">
                            {language === 'hi' ? 'SLA उल्लंघन अलर्ट' : 'SLA Breach Alerts'}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            {language === 'hi' ? 'SLA समय सीमा पार होने पर अलर्ट' : 'Alert when SLA time limits exceeded'}
                          </Typography>
                        </Box>
                      }
                      sx={{ width: '100%', m: 0, p: 2, border: '1px solid #f1f5f9', borderRadius: 2 }}
                    />
                  </Box>
                  
                  <Box sx={{ mb: 3 }}>
                    <FormControlLabel
                      control={
                        <Switch 
                          checked={settings.notifications.ticketAssignment}
                          onChange={handleSettingChange('notifications', 'ticketAssignment')}
                        />
                      }
                      label={
                        <Box>
                          <Typography variant="body1" fontWeight="500">
                            {language === 'hi' ? 'टिकट असाइनमेंट' : 'Ticket Assignment'}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            {language === 'hi' ? 'टिकट सौंपे जाने पर सूचना' : 'Notify when tickets are assigned'}
                          </Typography>
                        </Box>
                      }
                      sx={{ width: '100%', m: 0, p: 2, border: '1px solid #f1f5f9', borderRadius: 2 }}
                    />
                  </Box>
                  
                  <Box sx={{ mb: 3 }}>
                    <FormControlLabel
                      control={
                        <Switch 
                          checked={settings.notifications.dailyReports}
                          onChange={handleSettingChange('notifications', 'dailyReports')}
                        />
                      }
                      label={
                        <Box>
                          <Typography variant="body1" fontWeight="500">
                            {language === 'hi' ? 'दैनिक रिपोर्ट' : 'Daily Reports'}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            {language === 'hi' ? 'दैनिक प्रदर्शन रिपोर्ट ईमेल करें' : 'Email daily performance reports'}
                          </Typography>
                        </Box>
                      }
                      sx={{ width: '100%', m: 0, p: 2, border: '1px solid #f1f5f9', borderRadius: 2 }}
                    />
                  </Box>
                </Paper>
              </Grid>
            </Grid>
          </CardContent>
        </TabPanel>

        {/* Integrations Tab */}
        <TabPanel value={currentTab} index={1}>
          <CardContent>
            <Typography variant="h6" gutterBottom color="primary">
              {language === 'hi' ? 'बाहरी सिस्टम एकीकरण' : 'External System Integrations'}
            </Typography>
            
            <List>
              {integrationStatus.map((integration, index) => (
                <ListItem key={index}>
                  <ListItemText
                    primary={integration.name}
                    secondary={
                      <Box>
                        <Typography variant="caption" color="text.secondary">
                          {language === 'hi' ? 'अंतिम सिंक:' : 'Last Sync:'} {integration.lastSync}
                        </Typography>
                      </Box>
                    }
                  />
                  <ListItemSecondaryAction>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Chip 
                        label={integration.status ? (language === 'hi' ? 'सक्रिय' : 'Active') : (language === 'hi' ? 'निष्क्रिय' : 'Inactive')}
                        color={integration.status ? 'success' : 'default'}
                        size="small"
                      />
                      <Button size="small" variant="outlined" onClick={() => setTestDialogOpen(true)}>
                        {language === 'hi' ? 'टेस्ट' : 'Test'}
                      </Button>
                    </Box>
                  </ListItemSecondaryAction>
                </ListItem>
              ))}
            </List>
          </CardContent>
        </TabPanel>

        {/* System Tab */}
        <TabPanel value={currentTab} index={2}>
          <CardContent>
            <Typography variant="h6" gutterBottom color="primary">
              {language === 'hi' ? 'सिस्टम कॉन्फ़िगरेशन' : 'System Configuration'}
            </Typography>
            
            <Grid container spacing={3}>
              <Grid item xs={12} md={6}>
                <Paper sx={{ p: 3 }}>
                  <Typography variant="subtitle1" gutterBottom>
                    {language === 'hi' ? 'सिस्टम नियंत्रण' : 'System Controls'}
                  </Typography>
                  
                  <FormControlLabel
                    control={
                      <Switch 
                        checked={settings.system.maintenanceMode}
                        onChange={handleSettingChange('system', 'maintenanceMode')}
                      />
                    }
                    label={language === 'hi' ? 'रखरखाव मोड' : 'Maintenance Mode'}
                  />
                  
                  <FormControlLabel
                    control={
                      <Switch 
                        checked={settings.system.autoBackup}
                        onChange={handleSettingChange('system', 'autoBackup')}
                      />
                    }
                    label={language === 'hi' ? 'स्वचालित बैकअप' : 'Auto Backup'}
                  />
                  
                  <FormControlLabel
                    control={
                      <Switch 
                        checked={settings.system.languageDetection}
                        onChange={handleSettingChange('system', 'languageDetection')}
                      />
                    }
                    label={language === 'hi' ? 'स्वचालित भाषा पहचान' : 'Auto Language Detection'}
                  />
                </Paper>
              </Grid>
              
              <Grid item xs={12} md={6}>
                <Paper sx={{ p: 3 }}>
                  <Typography variant="subtitle1" gutterBottom>
                    {language === 'hi' ? 'सिस्टम पैरामीटर' : 'System Parameters'}
                  </Typography>
                  
                  <TextField
                    fullWidth
                    label={language === 'hi' ? 'सेशन टाइमआउट (मिनट)' : 'Session Timeout (minutes)'}
                    type="number"
                    value={settings.system.sessionTimeout}
                    onChange={handleSettingChange('system', 'sessionTimeout')}
                    sx={{ mb: 2 }}
                  />
                  
                  <TextField
                    fullWidth
                    label={language === 'hi' ? 'अधिकतम फ़ाइल साइज़ (MB)' : 'Max File Size (MB)'}
                    type="number"
                    value={settings.system.maxFileSize}
                    onChange={handleSettingChange('system', 'maxFileSize')}
                    sx={{ mb: 2 }}
                  />
                </Paper>
              </Grid>
            </Grid>
          </CardContent>
        </TabPanel>

        {/* SLA Targets Tab */}
        <TabPanel value={currentTab} index={3}>
          <CardContent>
            <Typography variant="h6" gutterBottom color="primary">
              {language === 'hi' ? 'SLA लक्ष्य कॉन्फ़िगरेशन' : 'SLA Targets Configuration'}
            </Typography>
            
            <Grid container spacing={3}>
              <Grid item xs={12} md={6}>
                <Typography variant="subtitle1" gutterBottom>
                  {language === 'hi' ? 'प्रतिक्रिया समय लक्ष्य (घंटे)' : 'Response Time Targets (hours)'}
                </Typography>
                
                <Grid container spacing={2}>
                  {Object.entries(settings.sla.responseTime).map(([priority, hours]) => (
                    <Grid item xs={6} key={priority}>
                      <TextField
                        fullWidth
                        label={priority.charAt(0).toUpperCase() + priority.slice(1)}
                        type="number"
                        value={hours}
                        onChange={(e) => {
                          setSettings(prev => ({
                            ...prev,
                            sla: {
                              ...prev.sla,
                              responseTime: {
                                ...prev.sla.responseTime,
                                [priority]: parseInt(e.target.value)
                              }
                            }
                          }));
                        }}
                        size="small"
                      />
                    </Grid>
                  ))}
                </Grid>
              </Grid>
              
              <Grid item xs={12} md={6}>
                <Typography variant="subtitle1" gutterBottom>
                  {language === 'hi' ? 'समाधान समय लक्ष्य (घंटे)' : 'Resolution Time Targets (hours)'}
                </Typography>
                
                <Grid container spacing={2}>
                  {Object.entries(settings.sla.resolutionTime).map(([priority, hours]) => (
                    <Grid item xs={6} key={priority}>
                      <TextField
                        fullWidth
                        label={priority.charAt(0).toUpperCase() + priority.slice(1)}
                        type="number"
                        value={hours}
                        onChange={(e) => {
                          setSettings(prev => ({
                            ...prev,
                            sla: {
                              ...prev.sla,
                              resolutionTime: {
                                ...prev.sla.resolutionTime,
                                [priority]: parseInt(e.target.value)
                              }
                            }
                          }));
                        }}
                        size="small"
                      />
                    </Grid>
                  ))}
                </Grid>
              </Grid>
            </Grid>
          </CardContent>
        </TabPanel>
      </Card>

      {/* System Status */}
      <Card sx={{ mt: 3 }}>
        <CardContent>
          <Typography variant="h6" gutterBottom color="primary">
            {language === 'hi' ? 'सिस्टम स्वास्थ्य स्थिति' : 'System Health Status'}
          </Typography>
          
          <Grid container spacing={3}>
            <Grid item xs={12} md={4}>
              <Paper sx={{ p: 2, bgcolor: 'success.50', textAlign: 'center' }}>
                <Typography variant="h4" color="success.main" fontWeight="bold">
                  99.8%
                </Typography>
                <Typography variant="body2">
                  {language === 'hi' ? 'सिस्टम अपटाइम' : 'System Uptime'}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  {language === 'hi' ? 'पिछले 30 दिन' : 'Last 30 days'}
                </Typography>
              </Paper>
            </Grid>
            
            <Grid item xs={12} md={4}>
              <Paper sx={{ p: 2, bgcolor: 'info.50', textAlign: 'center' }}>
                <Typography variant="h4" color="info.main" fontWeight="bold">
                  156ms
                </Typography>
                <Typography variant="body2">
                  {language === 'hi' ? 'औसत API प्रतिक्रिया' : 'Avg API Response'}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  {language === 'hi' ? 'उत्कृष्ट' : 'Excellent'}
                </Typography>
              </Paper>
            </Grid>
            
            <Grid item xs={12} md={4}>
              <Paper sx={{ p: 2, bgcolor: 'warning.50', textAlign: 'center' }}>
                <Typography variant="h4" color="warning.main" fontWeight="bold">
                  2.1GB
                </Typography>
                <Typography variant="body2">
                  {language === 'hi' ? 'डेटाबेस आकार' : 'Database Size'}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  {language === 'hi' ? '10GB में से' : 'of 10GB'}
                </Typography>
              </Paper>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      {/* Test Integration Dialog */}
      <Dialog open={testDialogOpen} onClose={() => setTestDialogOpen(false)}>
        <DialogTitle>
          {language === 'hi' ? 'कनेक्शन टेस्ट' : 'Test Connection'}
        </DialogTitle>
        <DialogContent>
          <Typography>
            {language === 'hi' 
              ? 'बाहरी सिस्टम कनेक्शन का परीक्षण कर रहे हैं...'
              : 'Testing external system connection...'}
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setTestDialogOpen(false)}>
            {language === 'hi' ? 'बंद करें' : 'Close'}
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default SettingsComplete;