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
  Pagination,
  TextField,
  InputAdornment,
  Stack,
  Paper
} from '@mui/material';
import {
  Add,
  Assignment,
  Warning,
  Schedule,
  CheckCircle,
  Search
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../../contexts/LanguageContext';

const TicketsClean = () => {
  const { language } = useLanguage();
  const navigate = useNavigate();
  const [currentTab, setCurrentTab] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');

  // Clean, simple ticket data
  const tickets = [
    {
      id: '1',
      ticketId: 'PG20241201001',
      title: language === 'hi' ? 'पासवर्ड रीसेट आवश्यक' : 'Password Reset Required',
      status: 'open',
      priority: 'medium',
      createdAt: '2024-12-01T10:30:00Z',
      description: language === 'hi' 
        ? 'मुझे अपना पासवर्ड रीसेट करना है।'
        : 'I need to reset my password.'
    },
    {
      id: '2',
      ticketId: 'PG20241130002',
      title: language === 'hi' ? 'VPN कनेक्शन समस्या' : 'VPN Connection Issue',
      status: 'in_progress',
      priority: 'high',
      createdAt: '2024-11-30T15:45:00Z',
      description: language === 'hi'
        ? 'घर से VPN कनेक्ट नहीं हो पा रहा।'
        : 'Unable to connect to VPN from home.'
    },
    {
      id: '3',
      ticketId: 'PG20241129003',
      title: language === 'hi' ? 'प्रिंटर समस्या - हल हो गई' : 'Printer Issue - Resolved',
      status: 'resolved',
      priority: 'low',
      createdAt: '2024-11-29T09:15:00Z',
      description: language === 'hi'
        ? 'प्रिंटर काम नहीं कर रहा था।'
        : 'Printer was not working.'
    }
  ];

  const getStatusIcon = (status) => {
    switch (status) {
      case 'open': return <Warning sx={{ color: '#ef4444' }} />;
      case 'in_progress': return <Schedule sx={{ color: '#f59e0b' }} />;
      case 'resolved': return <CheckCircle sx={{ color: '#10b981' }} />;
      default: return <Assignment />;
    }
  };

  const getStatusText = (status) => {
    const statusMap = {
      'open': language === 'hi' ? 'खुला' : 'Open',
      'in_progress': language === 'hi' ? 'प्रगति में' : 'In Progress',
      'resolved': language === 'hi' ? 'हल हो गया' : 'Resolved',
      'closed': language === 'hi' ? 'बंद' : 'Closed'
    };
    return statusMap[status] || status;
  };

  const getFilteredTickets = () => {
    let filtered = tickets;
    
    // Filter by tab
    switch (currentTab) {
      case 1: filtered = tickets.filter(t => t.status === 'open'); break;
      case 2: filtered = tickets.filter(t => t.status === 'in_progress'); break;
      case 3: filtered = tickets.filter(t => t.status === 'resolved'); break;
      default: break;
    }
    
    // Filter by search
    if (searchQuery) {
      filtered = filtered.filter(ticket =>
        ticket.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        ticket.ticketId.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    
    return filtered;
  };

  const filteredTickets = getFilteredTickets();
  const stats = {
    total: tickets.length,
    open: tickets.filter(t => t.status === 'open').length,
    inProgress: tickets.filter(t => t.status === 'in_progress').length,
    resolved: tickets.filter(t => t.status === 'resolved').length
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      {/* Clean Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
        <Box>
          <Typography variant="h4" color="primary" fontWeight="bold">
            {language === 'hi' ? 'मेरे सहायता टिकट' : 'My Support Tickets'}
          </Typography>
          <Typography variant="body1" color="text.secondary">
            {language === 'hi' 
              ? 'अपने IT सहायता अनुरोधों को ट्रैक करें'
              : 'Track your IT support requests'}
          </Typography>
        </Box>
        <Button
          variant="contained"
          startIcon={<Add />}
          size="large"
          onClick={() => navigate('/tickets/new')}
          sx={{ 
            borderRadius: 2,
            px: 3,
            py: 1.5
          }}
        >
          {language === 'hi' ? 'नया टिकट' : 'New Ticket'}
        </Button>
      </Box>

      {/* Simple Search */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <TextField
            fullWidth
            placeholder={language === 'hi' ? 'टिकट खोजें...' : 'Search tickets...'}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Search color="action" />
                </InputAdornment>
              ),
            }}
            size="small"
          />
        </CardContent>
      </Card>

      {/* Clean Stats */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={6} sm={3}>
          <Paper sx={{ p: 3, textAlign: 'center', border: '1px solid #e2e8f0' }}>
            <Typography variant="h3" color="primary" fontWeight="bold">
              {stats.total}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {language === 'hi' ? 'कुल' : 'Total'}
            </Typography>
          </Paper>
        </Grid>
        <Grid item xs={6} sm={3}>
          <Paper sx={{ p: 3, textAlign: 'center', border: '1px solid #fecaca' }}>
            <Typography variant="h3" color="error" fontWeight="bold">
              {stats.open}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {language === 'hi' ? 'खुला' : 'Open'}
            </Typography>
          </Paper>
        </Grid>
        <Grid item xs={6} sm={3}>
          <Paper sx={{ p: 3, textAlign: 'center', border: '1px solid #fed7aa' }}>
            <Typography variant="h3" color="warning.main" fontWeight="bold">
              {stats.inProgress}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {language === 'hi' ? 'प्रगति में' : 'In Progress'}
            </Typography>
          </Paper>
        </Grid>
        <Grid item xs={6} sm={3}>
          <Paper sx={{ p: 3, textAlign: 'center', border: '1px solid #bbf7d0' }}>
            <Typography variant="h3" color="success.main" fontWeight="bold">
              {stats.resolved}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {language === 'hi' ? 'हल हो गया' : 'Resolved'}
            </Typography>
          </Paper>
        </Grid>
      </Grid>

      {/* Simple Tabs */}
      <Card sx={{ mb: 3 }}>
        <Tabs 
          value={currentTab} 
          onChange={(e, newValue) => setCurrentTab(newValue)}
          variant="fullWidth"
          sx={{ borderBottom: 1, borderColor: 'divider' }}
        >
          <Tab label={language === 'hi' ? 'सभी टिकट' : 'All Tickets'} />
          <Tab label={language === 'hi' ? 'खुले टिकट' : 'Open'} />
          <Tab label={language === 'hi' ? 'प्रगति में' : 'In Progress'} />
          <Tab label={language === 'hi' ? 'हल हो गया' : 'Resolved'} />
        </Tabs>
      </Card>

      {/* Clean Tickets List */}
      <Card>
        <CardContent>
          {filteredTickets.length === 0 ? (
            <Box sx={{ textAlign: 'center', py: 6 }}>
              <Assignment sx={{ fontSize: 64, color: 'text.disabled', mb: 2 }} />
              <Typography variant="h6" color="text.secondary" gutterBottom>
                {language === 'hi' ? 'कोई टिकट नहीं मिला' : 'No tickets found'}
              </Typography>
            </Box>
          ) : (
            <List sx={{ p: 0 }}>
              {filteredTickets.map((ticket, index) => (
                <Paper
                  key={ticket.id}
                  sx={{
                    mb: 2,
                    p: 3,
                    border: '1px solid #f1f5f9',
                    borderRadius: 2,
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                    '&:hover': {
                      transform: 'translateY(-2px)',
                      boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                      borderColor: '#e2e8f0'
                    }
                  }}
                >
                  <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 3 }}>
                    <Avatar sx={{ bgcolor: 'transparent', width: 48, height: 48 }}>
                      {getStatusIcon(ticket.status)}
                    </Avatar>
                    
                    <Box sx={{ flex: 1 }}>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                        <Box>
                          <Typography variant="h6" fontWeight="bold" color="primary" sx={{ mb: 0.5 }}>
                            {ticket.ticketId}
                          </Typography>
                          <Typography variant="h6" sx={{ mb: 1 }}>
                            {ticket.title}
                          </Typography>
                        </Box>
                        
                        <Chip
                          label={getStatusText(ticket.status)}
                          size="small"
                          sx={{
                            backgroundColor: ticket.status === 'open' ? '#fef2f2' : 
                                           ticket.status === 'in_progress' ? '#fffbeb' : '#f0fdf4',
                            color: ticket.status === 'open' ? '#ef4444' : 
                                   ticket.status === 'in_progress' ? '#f59e0b' : '#10b981',
                            fontWeight: 600
                          }}
                        />
                      </Box>
                      
                      <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                        {ticket.description}
                      </Typography>
                      
                      <Typography variant="caption" color="text.secondary">
                        {language === 'hi' ? 'बनाया गया:' : 'Created:'} {new Date(ticket.createdAt).toLocaleDateString(language === 'hi' ? 'hi-IN' : 'en-IN')}
                      </Typography>
                    </Box>
                  </Box>
                </Paper>
              ))}
            </List>
          )}
          
          {/* Simple Pagination */}
          {filteredTickets.length > 0 && (
            <Box sx={{ display: 'flex', justifyContent: 'center', mt: 3 }}>
              <Pagination count={3} color="primary" />
            </Box>
          )}
        </CardContent>
      </Card>
    </Container>
  );
};

export default TicketsClean;