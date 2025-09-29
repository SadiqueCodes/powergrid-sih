import React, { useState, useEffect } from 'react';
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
  Divider,
  Pagination,
  TextField,
  InputAdornment,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  IconButton,
  Menu,
  MenuItem,
  Badge,
  Tooltip,
  LinearProgress,
  Alert,
  Paper,
  Collapse
} from '@mui/material';
import {
  Add,
  Assignment,
  Warning,
  Schedule,
  CheckCircle,
  Cancel,
  Search,
  FilterList,
  MoreVert,
  Visibility,
  Edit,
  AttachFile,
  Comment,
  Star,
  StarBorder,
  Send,
  ExpandMore,
  ExpandLess
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../../contexts/LanguageContext';
import { useAuth } from '../../contexts/AuthContext';

const TicketsComplete = () => {
  const { language } = useLanguage();
  const { user } = useAuth();
  const navigate = useNavigate();
  
  const [currentTab, setCurrentTab] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [detailDialogOpen, setDetailDialogOpen] = useState(false);
  const [newComment, setNewComment] = useState('');
  const [expandedTicket, setExpandedTicket] = useState(null);
  const [loading, setLoading] = useState(false);

  // Enhanced mock ticket data with full details
  const [tickets, setTickets] = useState([
    {
      id: '1',
      ticketId: 'PG20241201001',
      title: language === 'hi' ? 'पासवर्ड रीसेट आवश्यक' : 'Password Reset Required',
      description: language === 'hi' 
        ? 'मैं अपना पासवर्ड भूल गया हूं और इसे रीसेट करना चाहता हूं। कृपया मुझे अपने खाते तक पहुंच बहाल करने में मदद करें।'
        : 'I forgot my password and need to reset it. Please help me recover access to my account.',
      category: 'password_reset',
      priority: 'medium',
      status: 'open',
      createdAt: '2024-12-01T10:30:00Z',
      updatedAt: '2024-12-01T10:30:00Z',
      assignedTo: null,
      assignedTeam: 'IT Support Team',
      source: 'web',
      attachments: [],
      comments: [
        {
          id: '1',
          author: 'System',
          content: language === 'hi' 
            ? 'आपका टिकट प्राप्त हुआ है और IT सपोर्ट टीम को भेजा गया है।'
            : 'Your ticket has been received and forwarded to IT support team.',
          createdAt: '2024-12-01T10:31:00Z',
          isInternal: false
        }
      ],
      estimatedResolution: '4 hours',
      slaStatus: 'within_sla'
    },
    {
      id: '2',
      ticketId: 'PG20241130002',
      title: language === 'hi' ? 'VPN कनेक्शन समस्या' : 'VPN Connection Issue',
      description: language === 'hi'
        ? 'घर से VPN कनेक्ट नहीं हो पा रहा। कनेक्शन टाइमआउट एरर आ रहा है। मैंने पहले से ही VPN क्लाइंट को रीस्टार्ट किया है।'
        : 'Unable to connect to VPN from home. Getting connection timeout error. I have already restarted the VPN client.',
      category: 'vpn',
      priority: 'high',
      status: 'in_progress',
      createdAt: '2024-11-30T15:45:00Z',
      updatedAt: '2024-12-01T09:15:00Z',
      assignedTo: 'अमित सिंह',
      assignedTeam: 'Network Support Team',
      source: 'mobile',
      attachments: [
        { name: 'vpn_error_screenshot.png', size: 2.3 }
      ],
      comments: [
        {
          id: '1',
          author: 'अमित सिंह',
          content: language === 'hi'
            ? 'आपकी समस्या की जांच कर रहा हूं। कृपया अपना IP address बताएं।'
            : 'Investigating your issue. Please provide your IP address.',
          createdAt: '2024-12-01T09:15:00Z',
          isInternal: false
        }
      ],
      estimatedResolution: '2 hours',
      slaStatus: 'within_sla'
    },
    {
      id: '3',
      ticketId: 'PG20241129003',
      title: language === 'hi' ? 'प्रिंटर जाम की समस्या - हल हो गई' : 'Printer Jam Issue - Resolved',
      description: language === 'hi'
        ? 'फाइनेंस डिपार्टमेंट का प्रिंटर काम नहीं कर रहा था। पेपर जाम की समस्या थी।'
        : 'Finance department printer was not working. There was a paper jam issue.',
      category: 'printer',
      priority: 'low',
      status: 'resolved',
      createdAt: '2024-11-29T09:15:00Z',
      updatedAt: '2024-11-29T14:30:00Z',
      assignedTo: 'राहुल शर्मा',
      assignedTeam: 'Hardware Support Team',
      source: 'email',
      attachments: [],
      comments: [
        {
          id: '1',
          author: 'राहुल शर्मा',
          content: language === 'hi'
            ? 'प्रिंटर की जांच की और पेपर जाम हटाया। अब सामान्य रूप से काम कर रहा है।'
            : 'Checked printer and cleared paper jam. Now working normally.',
          createdAt: '2024-11-29T14:30:00Z',
          isInternal: false
        }
      ],
      resolution: {
        content: language === 'hi'
          ? 'पेपर जाम हटाया गया और प्रिंटर की सफाई की गई। प्रिंटर अब सामान्य रूप से काम कर रहा है।'
          : 'Paper jam cleared and printer cleaned. Printer is now working normally.',
        resolvedBy: 'राहुल शर्मा',
        resolvedAt: '2024-11-29T14:30:00Z',
        satisfactionRating: 5
      },
      estimatedResolution: 'Completed',
      slaStatus: 'resolved_within_sla'
    }
  ]);

  const tabLabels = [
    language === 'hi' ? 'सभी टिकट' : 'All Tickets',
    language === 'hi' ? 'खुले टिकट' : 'Open',
    language === 'hi' ? 'प्रगति में' : 'In Progress', 
    language === 'hi' ? 'हल हो गया' : 'Resolved'
  ];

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
        ticket.ticketId.toLowerCase().includes(searchQuery.toLowerCase()) ||
        ticket.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    
    return filtered;
  };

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

  const getCategoryText = (category) => {
    const categoryMap = {
      'hardware': language === 'hi' ? 'हार्डवेयर' : 'Hardware',
      'software': language === 'hi' ? 'सॉफ्टवेयर' : 'Software',
      'network': language === 'hi' ? 'नेटवर्क' : 'Network',
      'email': language === 'hi' ? 'ईमेल' : 'Email',
      'vpn': 'VPN',
      'password_reset': language === 'hi' ? 'पासवर्ड रीसेट' : 'Password Reset',
      'printer': language === 'hi' ? 'प्रिंटर' : 'Printer',
      'phone': language === 'hi' ? 'फोन' : 'Phone',
      'other': language === 'hi' ? 'अन्य' : 'Other'
    };
    return categoryMap[category] || category;
  };

  const handleTicketClick = (ticket) => {
    setSelectedTicket(ticket);
    setDetailDialogOpen(true);
  };

  const handleAddComment = async () => {
    if (!newComment.trim()) return;
    
    const comment = {
      id: Date.now().toString(),
      author: `${user?.firstName} ${user?.lastName}`,
      content: newComment,
      createdAt: new Date().toISOString(),
      isInternal: false
    };
    
    setSelectedTicket(prev => ({
      ...prev,
      comments: [...prev.comments, comment]
    }));
    
    setNewComment('');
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
      {/* Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Box>
          <Typography variant="h4" color="primary" fontWeight="bold">
            {language === 'hi' ? 'मेरे सहायता टिकट' : 'My Support Tickets'}
          </Typography>
          <Typography variant="body1" color="text.secondary">
            {language === 'hi' 
              ? 'अपने IT सहायता अनुरोधों को ट्रैक और प्रबंधित करें'
              : 'Track and manage your IT support requests'}
          </Typography>
        </Box>
        <Button
          variant="contained"
          startIcon={<Add />}
          size="large"
          onClick={() => navigate('/tickets/new')}
          sx={{ 
            borderRadius: 3,
            background: 'linear-gradient(45deg, #1976d2 30%, #42a5f5 90%)',
            boxShadow: '0 3px 5px 2px rgba(25, 118, 210, .3)',
          }}
        >
          {language === 'hi' ? 'नया टिकट बनाएं' : 'Create New Ticket'}
        </Button>
      </Box>

      {/* Search and Filter */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Grid container spacing={2} alignItems="center">
            <Grid item xs={12} md={8}>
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
            </Grid>
            <Grid item xs={12} md={4}>
              <Box sx={{ display: 'flex', gap: 1, justifyContent: 'flex-end' }}>
                <Button
                  startIcon={<FilterList />}
                  variant="outlined"
                  size="small"
                >
                  {language === 'hi' ? 'फ़िल्टर' : 'Filter'}
                </Button>
              </Box>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      {/* Tabs */}
      <Card sx={{ mb: 3 }}>
        <Tabs 
          value={currentTab} 
          onChange={(e, newValue) => setCurrentTab(newValue)}
          variant="fullWidth"
          indicatorColor="primary"
          textColor="primary"
        >
          {tabLabels.map((label, index) => (
            <Tab 
              key={index} 
              label={
                <Badge 
                  badgeContent={
                    index === 0 ? stats.total :
                    index === 1 ? stats.open :
                    index === 2 ? stats.inProgress :
                    stats.resolved
                  } 
                  color="primary"
                  max={99}
                >
                  {label}
                </Badge>
              } 
            />
          ))}
        </Tabs>
      </Card>

      {/* Stats Overview */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={6} sm={3}>
          <Card sx={{ textAlign: 'center', p: 2, bgcolor: 'primary.50' }}>
            <Typography variant="h3" color="primary" fontWeight="bold">
              {stats.total}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {language === 'hi' ? 'कुल टिकट' : 'Total'}
            </Typography>
          </Card>
        </Grid>
        <Grid item xs={6} sm={3}>
          <Card sx={{ textAlign: 'center', p: 2, bgcolor: 'error.50' }}>
            <Typography variant="h3" color="error" fontWeight="bold">
              {stats.open}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {language === 'hi' ? 'खुला' : 'Open'}
            </Typography>
          </Card>
        </Grid>
        <Grid item xs={6} sm={3}>
          <Card sx={{ textAlign: 'center', p: 2, bgcolor: 'warning.50' }}>
            <Typography variant="h3" color="warning.main" fontWeight="bold">
              {stats.inProgress}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {language === 'hi' ? 'प्रगति में' : 'In Progress'}
            </Typography>
          </Card>
        </Grid>
        <Grid item xs={6} sm={3}>
          <Card sx={{ textAlign: 'center', p: 2, bgcolor: 'success.50' }}>
            <Typography variant="h3" color="success.main" fontWeight="bold">
              {stats.resolved}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {language === 'hi' ? 'हल हो गया' : 'Resolved'}
            </Typography>
          </Card>
        </Grid>
      </Grid>

      {/* Tickets List */}
      <Card>
        <CardContent>
          {filteredTickets.length === 0 ? (
            <Box sx={{ textAlign: 'center', py: 6 }}>
              <Assignment sx={{ fontSize: 64, color: 'text.disabled', mb: 2 }} />
              <Typography variant="h6" color="text.secondary" gutterBottom>
                {language === 'hi' ? 'कोई टिकट नहीं मिला' : 'No tickets found'}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {searchQuery 
                  ? (language === 'hi' ? 'अपनी खोज बदलने का प्रयास करें' : 'Try changing your search')
                  : (language === 'hi' ? 'अपना पहला टिकट बनाएं' : 'Create your first ticket')}
              </Typography>
            </Box>
          ) : (
            <List>
              {filteredTickets.map((ticket, index) => (
                <React.Fragment key={ticket.id}>
                  <ListItem
                    sx={{
                      border: 1,
                      borderColor: 'divider',
                      borderRadius: 2,
                      mb: 2,
                      p: 2,
                      '&:hover': {
                        backgroundColor: 'action.hover',
                        cursor: 'pointer',
                        transform: 'translateY(-1px)',
                        boxShadow: 2
                      },
                      transition: 'all 0.2s ease-in-out'
                    }}
                    onClick={() => handleTicketClick(ticket)}
                  >
                    <ListItemIcon>
                      <Avatar sx={{ bgcolor: 'transparent' }}>
                        {getStatusIcon(ticket.status)}
                      </Avatar>
                    </ListItemIcon>
                    <ListItemText
                      primary={
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1, flexWrap: 'wrap' }}>
                          <Typography variant="h6" fontWeight="bold" sx={{ mr: 1 }}>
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
                          <Chip
                            size="small"
                            label={getCategoryText(ticket.category)}
                            color="info"
                            variant="outlined"
                            sx={{ fontSize: '0.75rem' }}
                          />
                        </Box>
                      }
                      secondary={
                        <Box>
                          <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                            {ticket.description.length > 100 
                              ? `${ticket.description.substring(0, 100)}...`
                              : ticket.description}
                          </Typography>
                          
                          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                              <Typography variant="caption" color="primary" fontWeight="bold">
                                {ticket.ticketId}
                              </Typography>
                              
                              {ticket.assignedTo && (
                                <Chip
                                  size="small"
                                  label={`${language === 'hi' ? 'सौंपा गया:' : 'Assigned:'} ${ticket.assignedTo}`}
                                  color="secondary"
                                  variant="outlined"
                                  sx={{ fontSize: '0.7rem', height: 24 }}
                                />
                              )}
                              
                              {ticket.attachments.length > 0 && (
                                <Tooltip title={language === 'hi' ? 'अटैचमेंट' : 'Attachments'}>
                                  <Badge badgeContent={ticket.attachments.length} color="info">
                                    <AttachFile fontSize="small" color="action" />
                                  </Badge>
                                </Tooltip>
                              )}
                              
                              {ticket.comments.length > 0 && (
                                <Tooltip title={language === 'hi' ? 'टिप्पणियां' : 'Comments'}>
                                  <Badge badgeContent={ticket.comments.length} color="secondary">
                                    <Comment fontSize="small" color="action" />
                                  </Badge>
                                </Tooltip>
                              )}
                            </Box>
                            
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                              <Typography variant="caption" color="text.secondary">
                                {language === 'hi' ? 'बनाया गया:' : 'Created:'} {new Date(ticket.createdAt).toLocaleDateString(language === 'hi' ? 'hi-IN' : 'en-IN')}
                              </Typography>
                              
                              {ticket.slaStatus === 'within_sla' ? (
                                <Chip size="small" label="SLA ✓" color="success" sx={{ fontSize: '0.7rem', height: 20 }} />
                              ) : (
                                <Chip size="small" label="SLA ⚠" color="warning" sx={{ fontSize: '0.7rem', height: 20 }} />
                              )}
                            </Box>
                          </Box>
                        </Box>
                      }
                    />
                  </ListItem>
                </React.Fragment>
              ))}
            </List>
          )}
          
          {/* Pagination */}
          {filteredTickets.length > 0 && (
            <Box sx={{ display: 'flex', justifyContent: 'center', mt: 3 }}>
              <Pagination count={Math.ceil(filteredTickets.length / 10)} color="primary" />
            </Box>
          )}
        </CardContent>
      </Card>

      {/* Ticket Detail Dialog */}
      <Dialog 
        open={detailDialogOpen} 
        onClose={() => setDetailDialogOpen(false)}
        maxWidth="md"
        fullWidth
      >
        {selectedTicket && (
          <>
            <DialogTitle>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Box>
                  <Typography variant="h6" fontWeight="bold">
                    {selectedTicket.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {selectedTicket.ticketId} • {language === 'hi' ? 'बनाया गया:' : 'Created:'} {new Date(selectedTicket.createdAt).toLocaleString(language === 'hi' ? 'hi-IN' : 'en-IN')}
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', gap: 1 }}>
                  <Chip label={getStatusText(selectedTicket.status)} color={getStatusColor(selectedTicket.status)} />
                  <Chip label={getPriorityText(selectedTicket.priority)} color={getPriorityColor(selectedTicket.priority)} />
                </Box>
              </Box>
            </DialogTitle>
            
            <DialogContent>
              {/* Ticket Details */}
              <Grid container spacing={3}>
                <Grid item xs={12} md={8}>
                  <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Assignment color="primary" />
                    {language === 'hi' ? 'समस्या विवरण' : 'Issue Description'}
                  </Typography>
                  <Paper sx={{ p: 2, bgcolor: 'grey.50', mb: 3 }}>
                    <Typography variant="body1" sx={{ lineHeight: 1.6 }}>
                      {selectedTicket.description}
                    </Typography>
                  </Paper>

                  {/* Comments Section */}
                  <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Comment color="primary" />
                    {language === 'hi' ? 'टिप्पणियां' : 'Comments'} 
                    <Badge badgeContent={selectedTicket.comments.length} color="primary" />
                  </Typography>
                  
                  <Box sx={{ maxHeight: 300, overflow: 'auto', mb: 2 }}>
                    {selectedTicket.comments.map((comment, index) => (
                      <Paper key={comment.id} sx={{ p: 2, mb: 2, bgcolor: comment.author === 'System' ? 'info.50' : 'grey.50' }}>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                          <Typography variant="subtitle2" fontWeight="bold" color="primary">
                            {comment.author}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            {new Date(comment.createdAt).toLocaleString(language === 'hi' ? 'hi-IN' : 'en-IN')}
                          </Typography>
                        </Box>
                        <Typography variant="body2">
                          {comment.content}
                        </Typography>
                      </Paper>
                    ))}
                  </Box>

                  {/* Add Comment */}
                  {selectedTicket.status !== 'closed' && (
                    <Box sx={{ display: 'flex', gap: 1, mt: 2 }}>
                      <TextField
                        fullWidth
                        multiline
                        rows={2}
                        placeholder={language === 'hi' ? 'टिप्पणी जोड़ें...' : 'Add a comment...'}
                        value={newComment}
                        onChange={(e) => setNewComment(e.target.value)}
                        size="small"
                      />
                      <Button
                        variant="contained"
                        onClick={handleAddComment}
                        disabled={!newComment.trim()}
                        sx={{ minWidth: 'auto', px: 2 }}
                      >
                        <Send />
                      </Button>
                    </Box>
                  )}
                </Grid>

                <Grid item xs={12} md={4}>
                  {/* Ticket Info */}
                  <Typography variant="h6" gutterBottom color="primary">
                    {language === 'hi' ? 'टिकट जानकारी' : 'Ticket Information'}
                  </Typography>
                  
                  <Box sx={{ mb: 3 }}>
                    <Typography variant="body2" color="text.secondary">
                      {language === 'hi' ? 'श्रेणी:' : 'Category:'}
                    </Typography>
                    <Typography variant="body1" fontWeight="medium">
                      {getCategoryText(selectedTicket.category)}
                    </Typography>
                  </Box>

                  <Box sx={{ mb: 3 }}>
                    <Typography variant="body2" color="text.secondary">
                      {language === 'hi' ? 'सौंपा गया:' : 'Assigned To:'}
                    </Typography>
                    <Typography variant="body1" fontWeight="medium">
                      {selectedTicket.assignedTo || (language === 'hi' ? 'अभी तक नहीं' : 'Not yet assigned')}
                    </Typography>
                  </Box>

                  <Box sx={{ mb: 3 }}>
                    <Typography variant="body2" color="text.secondary">
                      {language === 'hi' ? 'टीम:' : 'Team:'}
                    </Typography>
                    <Typography variant="body1" fontWeight="medium">
                      {selectedTicket.assignedTeam}
                    </Typography>
                  </Box>

                  <Box sx={{ mb: 3 }}>
                    <Typography variant="body2" color="text.secondary">
                      {language === 'hi' ? 'अनुमानित समाधान:' : 'Estimated Resolution:'}
                    </Typography>
                    <Typography variant="body1" fontWeight="medium" color="info.main">
                      {selectedTicket.estimatedResolution}
                    </Typography>
                  </Box>

                  {/* Attachments */}
                  {selectedTicket.attachments.length > 0 && (
                    <Box sx={{ mb: 3 }}>
                      <Typography variant="body2" color="text.secondary" gutterBottom>
                        {language === 'hi' ? 'अटैचमेंट:' : 'Attachments:'}
                      </Typography>
                      {selectedTicket.attachments.map((file, index) => (
                        <Chip
                          key={index}
                          label={`${file.name} (${file.size}MB)`}
                          color="info"
                          variant="outlined"
                          size="small"
                          sx={{ mr: 1, mb: 1 }}
                          clickable
                        />
                      ))}
                    </Box>
                  )}

                  {/* Resolution */}
                  {selectedTicket.resolution && (
                    <Box sx={{ p: 2, bgcolor: 'success.50', borderRadius: 2 }}>
                      <Typography variant="subtitle2" color="success.dark" gutterBottom>
                        ✅ {language === 'hi' ? 'समाधान:' : 'Resolution:'}
                      </Typography>
                      <Typography variant="body2" sx={{ mb: 2 }}>
                        {selectedTicket.resolution.content}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {language === 'hi' ? 'हल किया गया:' : 'Resolved by:'} {selectedTicket.resolution.resolvedBy} • 
                        {new Date(selectedTicket.resolution.resolvedAt).toLocaleString(language === 'hi' ? 'hi-IN' : 'en-IN')}
                      </Typography>
                      
                      {selectedTicket.resolution.satisfactionRating && (
                        <Box sx={{ mt: 2 }}>
                          <Typography variant="caption" color="text.secondary">
                            {language === 'hi' ? 'संतुष्टि रेटिंग:' : 'Satisfaction Rating:'}
                          </Typography>
                          <Box sx={{ display: 'flex', gap: 0.5, mt: 0.5 }}>
                            {[1, 2, 3, 4, 5].map((star) => (
                              star <= selectedTicket.resolution.satisfactionRating 
                                ? <Star key={star} fontSize="small" color="warning" />
                                : <StarBorder key={star} fontSize="small" color="action" />
                            ))}
                          </Box>
                        </Box>
                      )}
                    </Box>
                  )}
                </Grid>
              </Grid>
            </DialogContent>
            
            <DialogActions sx={{ p: 3 }}>
              <Button onClick={() => setDetailDialogOpen(false)}>
                {language === 'hi' ? 'बंद करें' : 'Close'}
              </Button>
              {selectedTicket.status === 'resolved' && !selectedTicket.resolution?.satisfactionRating && (
                <Button variant="contained" color="success">
                  {language === 'hi' ? 'रेटिंग दें' : 'Rate Service'}
                </Button>
              )}
            </DialogActions>
          </>
        )}
      </Dialog>
    </Container>
  );
};

export default TicketsComplete;