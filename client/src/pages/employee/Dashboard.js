import React from 'react';
import {
  Box,
  Container,
  Grid,
  Card,
  CardContent,
  Typography,
  Button,
  Avatar,
  Chip,
  LinearProgress,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  Paper
} from '@mui/material';
import {
  Add,
  Chat,
  Assignment,
  TrendingUp,
  Help,
  Speed,
  CheckCircle,
  Schedule,
  Warning
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../../contexts/AuthContext';
import { useLanguage } from '../../contexts/LanguageContext';

const Dashboard = () => {
  const { t } = useTranslation();
  const { user } = useAuth();
  const { language } = useLanguage();
  const navigate = useNavigate();

  // Mock data - in real app, this would come from API
  const dashboardStats = {
    totalTickets: 12,
    openTickets: 3,
    inProgress: 2,
    resolved: 7
  };

  const recentTickets = [
    {
      id: 'PG20241201001',
      title: 'Password Reset Required',
      title_hi: 'पासवर्ड रीसेट आवश्यक',
      status: 'in_progress',
      priority: 'medium',
      createdAt: '2024-12-01T10:30:00Z'
    },
    {
      id: 'PG20241130002',
      title: 'VPN Connection Issue',
      title_hi: 'VPN कनेक्शन समस्या',
      status: 'resolved',
      priority: 'high',
      createdAt: '2024-11-30T15:45:00Z'
    },
    {
      id: 'PG20241129003',
      title: 'Email Configuration Help',
      title_hi: 'ईमेल कॉन्फ़िगरेशन सहायता',
      status: 'closed',
      priority: 'low',
      createdAt: '2024-11-29T09:15:00Z'
    }
  ];

  const quickActions = [
    {
      title: 'Create New Ticket',
      title_hi: 'नया टिकट बनाएं',
      icon: <Add />,
      color: 'primary',
      action: () => navigate('/tickets/new')
    },
    {
      title: 'Chat Support',
      title_hi: 'चैट सहायता',
      icon: <Chat />,
      color: 'secondary',
      action: () => navigate('/chat')
    },
    {
      title: 'Knowledge Base',
      title_hi: 'नॉलेज बेस',
      icon: <Help />,
      color: 'success',
      action: () => navigate('/knowledge')
    }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'open': return 'error';
      case 'in_progress': return 'warning';
      case 'resolved': return 'success';
      case 'closed': return 'default';
      default: return 'default';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'open': return <Warning />;
      case 'in_progress': return <Schedule />;
      case 'resolved': return <CheckCircle />;
      case 'closed': return <CheckCircle />;
      default: return <Assignment />;
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'low': return 'success';
      case 'medium': return 'warning';
      case 'high': return 'error';
      case 'critical': return 'error';
      default: return 'default';
    }
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      {/* Welcome Section */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" gutterBottom color="primary" fontWeight="bold">
          {t('dashboard.welcome')}, {user?.firstName}! 👋
        </Typography>
        <Typography variant="h6" color="text.secondary" gutterBottom>
          {language === 'hi' 
            ? 'आज आपका दिन कैसा रहा? हम आपकी सहायता के लिए यहाँ हैं।'
            : "How's your day going? We're here to help you with any IT support needs."}
        </Typography>
      </Box>

      <Grid container spacing={4}>
        {/* Stats Cards */}
        <Grid item xs={12}>
          <Grid container spacing={3}>
            <Grid item xs={6} sm={3}>
              <Card sx={{ textAlign: 'center', p: 2 }}>
                <CardContent>
                  <Typography variant="h3" color="primary" fontWeight="bold">
                    {dashboardStats.totalTickets}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {t('dashboard.myTickets')}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={6} sm={3}>
              <Card sx={{ textAlign: 'center', p: 2 }}>
                <CardContent>
                  <Typography variant="h3" color="error.main" fontWeight="bold">
                    {dashboardStats.openTickets}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {t('dashboard.openTickets')}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={6} sm={3}>
              <Card sx={{ textAlign: 'center', p: 2 }}>
                <CardContent>
                  <Typography variant="h3" color="warning.main" fontWeight="bold">
                    {dashboardStats.inProgress}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {t('dashboard.inProgress')}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={6} sm={3}>
              <Card sx={{ textAlign: 'center', p: 2 }}>
                <CardContent>
                  <Typography variant="h3" color="success.main" fontWeight="bold">
                    {dashboardStats.resolved}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {t('dashboard.resolved')}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </Grid>

        {/* Quick Actions */}
        <Grid item xs={12} md={6}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Typography variant="h6" gutterBottom color="primary" fontWeight="bold">
                {t('dashboard.quickActions')}
              </Typography>
              <Grid container spacing={2}>
                {quickActions.map((action, index) => (
                  <Grid item xs={12} key={index}>
                    <Button
                      fullWidth
                      variant="outlined"
                      size="large"
                      startIcon={action.icon}
                      onClick={action.action}
                      sx={{
                        py: 2,
                        justifyContent: 'flex-start',
                        borderRadius: 2,
                        '&:hover': {
                          backgroundColor: `${action.color}.50`,
                          transform: 'translateY(-1px)',
                          boxShadow: 2
                        },
                        transition: 'all 0.2s ease-in-out'
                      }}
                    >
                      {language === 'hi' ? action.title_hi : action.title}
                    </Button>
                  </Grid>
                ))}
              </Grid>
            </CardContent>
          </Card>
        </Grid>

        {/* Recent Tickets */}
        <Grid item xs={12} md={6}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                <Typography variant="h6" color="primary" fontWeight="bold">
                  {t('dashboard.recentActivity')}
                </Typography>
                <Button
                  size="small"
                  onClick={() => navigate('/tickets')}
                  endIcon={<TrendingUp />}
                >
                  {language === 'hi' ? 'सभी देखें' : 'View All'}
                </Button>
              </Box>

              <List sx={{ p: 0 }}>
                {recentTickets.map((ticket, index) => (
                  <ListItem
                    key={ticket.id}
                    sx={{
                      mb: 1,
                      border: 1,
                      borderColor: 'divider',
                      borderRadius: 2,
                      '&:hover': {
                        backgroundColor: 'action.hover'
                      }
                    }}
                  >
                    <ListItemAvatar>
                      <Avatar sx={{ backgroundColor: `${getStatusColor(ticket.status)}.main` }}>
                        {getStatusIcon(ticket.status)}
                      </Avatar>
                    </ListItemAvatar>
                    <ListItemText
                      primary={
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
                          <Typography variant="body2" fontWeight="medium">
                            {language === 'hi' ? ticket.title_hi : ticket.title}
                          </Typography>
                          <Chip
                            size="small"
                            label={t(`priority.${ticket.priority}`)}
                            color={getPriorityColor(ticket.priority)}
                            sx={{ fontSize: '0.75rem', height: 20 }}
                          />
                        </Box>
                      }
                      secondary={
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <Typography variant="caption" color="text.secondary">
                            {ticket.id}
                          </Typography>
                          <Chip
                            size="small"
                            label={t(`status.${ticket.status}`)}
                            color={getStatusColor(ticket.status)}
                            variant="outlined"
                            sx={{ fontSize: '0.7rem', height: 18 }}
                          />
                        </Box>
                      }
                    />
                  </ListItem>
                ))}
              </List>
            </CardContent>
          </Card>
        </Grid>

        {/* System Status & Tips */}
        <Grid item xs={12}>
          <Paper sx={{ p: 3, background: 'linear-gradient(135deg, #e3f2fd 0%, #bbdefb 100%)' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
              <Speed sx={{ fontSize: 28, color: 'primary.main', mr: 2 }} />
              <Typography variant="h6" color="primary" fontWeight="bold">
                {language === 'hi' ? 'सिस्टम की स्थिति' : 'System Status'}
              </Typography>
            </Box>
            
            <Grid container spacing={3}>
              <Grid item xs={12} md={6}>
                <Box sx={{ mb: 2 }}>
                  <Typography variant="body2" gutterBottom>
                    {language === 'hi' ? 'ईमेल सेवा' : 'Email Service'}
                  </Typography>
                  <LinearProgress variant="determinate" value={98} color="success" />
                  <Typography variant="caption" color="text.secondary">98% Uptime</Typography>
                </Box>
                <Box>
                  <Typography variant="body2" gutterBottom>
                    {language === 'hi' ? 'नेटवर्क स्थिति' : 'Network Status'}
                  </Typography>
                  <LinearProgress variant="determinate" value={95} color="success" />
                  <Typography variant="caption" color="text.secondary">95% Uptime</Typography>
                </Box>
              </Grid>
              
              <Grid item xs={12} md={6}>
                <Box sx={{ 
                  backgroundColor: 'rgba(255,255,255,0.7)', 
                  p: 2, 
                  borderRadius: 2,
                  border: 1,
                  borderColor: 'divider'
                }}>
                  <Typography variant="body2" fontWeight="medium" gutterBottom>
                    💡 {language === 'hi' ? 'आज की युक्ति' : "Today's Tip"}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {language === 'hi' 
                      ? 'चैट सहायता का उपयोग करके तत्काल सहायता प्राप्त करें। हमारा AI बॉट 24/7 उपलब्ध है।'
                      : 'Use Chat Support for instant help. Our AI bot is available 24/7 to assist you.'}
                  </Typography>
                </Box>
              </Grid>
            </Grid>
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
};

export default Dashboard;