import React, { useState } from 'react';
import {
  Container,
  Typography,
  Button,
  Card,
  CardContent,
  Grid,
  Chip,
  Box,
  Tab,
  Tabs,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Avatar,
  Pagination
} from '@mui/material';
import {
  Add,
  Assignment,
  Warning,
  Schedule,
  CheckCircle,
  Cancel
} from '@mui/icons-material';
import { useLanguage } from '../../contexts/LanguageContext';

const Tickets = () => {
  const { language } = useLanguage();
  const [currentTab, setCurrentTab] = useState(0);

  // Mock data
  const tickets = [
    {
      id: 'PG20241201001',
      title: language === 'hi' ? 'पासवर्ड रीसेट आवश्यक' : 'Password Reset Required',
      status: 'open',
      priority: 'medium',
      category: 'password_reset',
      createdAt: '2024-12-01T10:30:00Z',
      description: language === 'hi' 
        ? 'मुझे अपना पासवर्ड रीसेट करना है क्योंकि मैं भूल गया हूं।'
        : 'I need to reset my password as I have forgotten it.'
    },
    {
      id: 'PG20241130002',
      title: language === 'hi' ? 'VPN कनेक्शन समस्या' : 'VPN Connection Issue',
      status: 'in_progress',
      priority: 'high',
      category: 'vpn',
      createdAt: '2024-11-30T15:45:00Z',
      description: language === 'hi'
        ? 'घर से VPN कनेक्ट नहीं हो पा रहा। टाइमआउट एरर आ रहा है।'
        : 'Unable to connect to VPN from home. Getting timeout error.'
    }
  ];

  const getStatusIcon = (status) => {
    switch (status) {
      case 'open': return <Warning color="error" />;
      case 'in_progress': return <Schedule color="warning" />;
      case 'resolved': return <CheckCircle color="success" />;
      case 'closed': return <CheckCircle color="action" />;
      case 'cancelled': return <Cancel color="action" />;
      default: return <Assignment />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'open': return 'error';
      case 'in_progress': return 'warning';
      case 'resolved': return 'success';
      case 'closed': return 'default';
      case 'cancelled': return 'default';
      default: return 'default';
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

  const getStatusText = (status) => {
    const statusMap = {
      'open': language === 'hi' ? 'खुला' : 'Open',
      'in_progress': language === 'hi' ? 'प्रगति में' : 'In Progress',
      'resolved': language === 'hi' ? 'हल हो गया' : 'Resolved',
      'closed': language === 'hi' ? 'बंद' : 'Closed',
      'cancelled': language === 'hi' ? 'रद्द' : 'Cancelled'
    };
    return statusMap[status] || status;
  };

  const getPriorityText = (priority) => {
    const priorityMap = {
      'low': language === 'hi' ? 'कम' : 'Low',
      'medium': language === 'hi' ? 'मध्यम' : 'Medium',
      'high': language === 'hi' ? 'उच्च' : 'High',
      'critical': language === 'hi' ? 'गंभीर' : 'Critical'
    };
    return priorityMap[priority] || priority;
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4" color="primary" fontWeight="bold">
          {language === 'hi' ? 'मेरे टिकट' : 'My Tickets'}
        </Typography>
        <Button
          variant="contained"
          startIcon={<Add />}
          size="large"
          sx={{ borderRadius: 2 }}
        >
          {language === 'hi' ? 'नया टिकट' : 'New Ticket'}
        </Button>
      </Box>

      {/* Tabs */}
      <Card sx={{ mb: 3 }}>
        <Tabs 
          value={currentTab} 
          onChange={(e, newValue) => setCurrentTab(newValue)}
          variant="fullWidth"
        >
          <Tab label={language === 'hi' ? 'सभी टिकट' : 'All Tickets'} />
          <Tab label={language === 'hi' ? 'खुले टिकट' : 'Open'} />
          <Tab label={language === 'hi' ? 'प्रगति में' : 'In Progress'} />
          <Tab label={language === 'hi' ? 'हल हो गया' : 'Resolved'} />
        </Tabs>
      </Card>

      {/* Stats Cards */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={6} sm={3}>
          <Card sx={{ textAlign: 'center', p: 2 }}>
            <Typography variant="h3" color="primary">12</Typography>
            <Typography variant="body2">{language === 'hi' ? 'कुल' : 'Total'}</Typography>
          </Card>
        </Grid>
        <Grid item xs={6} sm={3}>
          <Card sx={{ textAlign: 'center', p: 2 }}>
            <Typography variant="h3" color="error">3</Typography>
            <Typography variant="body2">{language === 'hi' ? 'खुला' : 'Open'}</Typography>
          </Card>
        </Grid>
        <Grid item xs={6} sm={3}>
          <Card sx={{ textAlign: 'center', p: 2 }}>
            <Typography variant="h3" color="warning.main">2</Typography>
            <Typography variant="body2">{language === 'hi' ? 'प्रगति में' : 'In Progress'}</Typography>
          </Card>
        </Grid>
        <Grid item xs={6} sm={3}>
          <Card sx={{ textAlign: 'center', p: 2 }}>
            <Typography variant="h3" color="success.main">7</Typography>
            <Typography variant="body2">{language === 'hi' ? 'हल हो गया' : 'Resolved'}</Typography>
          </Card>
        </Grid>
      </Grid>

      {/* Tickets List */}
      <Card>
        <CardContent>
          <List>
            {tickets.map((ticket, index) => (
              <ListItem
                key={ticket.id}
                sx={{
                  border: 1,
                  borderColor: 'divider',
                  borderRadius: 2,
                  mb: 2,
                  '&:hover': {
                    backgroundColor: 'action.hover',
                    cursor: 'pointer'
                  }
                }}
              >
                <ListItemIcon>
                  <Avatar sx={{ bgcolor: 'transparent' }}>
                    {getStatusIcon(ticket.status)}
                  </Avatar>
                </ListItemIcon>
                <ListItemText
                  primary={
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                      <Typography variant="body1" fontWeight="bold">
                        {ticket.title}
                      </Typography>
                      <Chip
                        size="small"
                        label={getStatusText(ticket.status)}
                        color={getStatusColor(ticket.status)}
                        sx={{ fontSize: '0.75rem' }}
                      />
                      <Chip
                        size="small"
                        label={getPriorityText(ticket.priority)}
                        color={getPriorityColor(ticket.priority)}
                        variant="outlined"
                        sx={{ fontSize: '0.75rem' }}
                      />
                    </Box>
                  }
                  secondary={
                    <Box>
                      <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                        {ticket.description}
                      </Typography>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <Typography variant="caption" color="primary" fontWeight="bold">
                          {ticket.id}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {new Date(ticket.createdAt).toLocaleDateString(language === 'hi' ? 'hi-IN' : 'en-IN')}
                        </Typography>
                      </Box>
                    </Box>
                  }
                />
              </ListItem>
            ))}
          </List>
          
          {/* Pagination */}
          <Box sx={{ display: 'flex', justifyContent: 'center', mt: 3 }}>
            <Pagination count={3} color="primary" />
          </Box>
        </CardContent>
      </Card>
    </Container>
  );
};

export default Tickets;