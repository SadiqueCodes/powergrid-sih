import React, { useState, useEffect } from 'react';
import {
  Container,
  Typography,
  Card,
  CardContent,
  Grid,
  Box,
  TextField,
  Button,
  Chip,
  Avatar,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Paper,
  InputAdornment,
  Stack,
  Divider,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Pagination,
  Tooltip
} from '@mui/material';
import {
  Search,
  Assignment,
  Warning,
  CheckCircle,
  Schedule,
  PersonAdd,
  Visibility,
  Download,
  Refresh,
  FilterList,
  Person,
  AccessTime,
  Category
} from '@mui/icons-material';
import { useLanguage } from '../../contexts/LanguageContext';
import { useAuth } from '../../contexts/AuthContext';
import UnifiedIngestionDemo from '../../components/UnifiedIngestionDemo';

const TicketsBeautiful = () => {
  const { language } = useLanguage();
  const { user } = useAuth();
  
  const [tickets, setTickets] = useState([]);
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [detailDialogOpen, setDetailDialogOpen] = useState(false);
  const [assignDialogOpen, setAssignDialogOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSource, setSelectedSource] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [page, setPage] = useState(1);
  const [assigneeId, setAssigneeId] = useState('');

  // Enhanced mock tickets with proper source demonstration
  const mockTickets = [
    // GLPI IMPORTED TICKET
    {
      id: 'glpi_001',
      ticketId: 'GLPI-2024-1156',
      title: language === 'hi' ? 'GLPI: लैपटॉप स्क्रीन फ़्लिकर समस्या' : 'GLPI: Laptop Screen Flickering Issue',
      description: 'Screen flickering on Dell Latitude 7420, imported from GLPI system',
      category: 'hardware',
      priority: 'high',
      status: 'open',
      createdBy: {
        name: 'अजय वर्मा',
        department: 'Engineering',
        email: 'ajay.verma@powergrid.in'
      },
      assignedTo: null,
      createdAt: '2024-12-01T09:00:00Z',
      source: 'glpi',
      sourceReference: 'GLPI-Ticket-1156',
      ageInHours: 7,
      aiClassification: {
        confidence: 0.92,
        suggestedTeam: 'Hardware Support',
        keywords: ['laptop', 'screen', 'flickering', 'dell']
      }
    },
    // SAP SOLMAN IMPORTED TICKET
    {
      id: 'solman_001',
      ticketId: 'SAP-SM-24-0089',
      title: language === 'hi' ? 'Solman: SAP मॉड्यूल एक्सेस एरर' : 'Solman: SAP Module Access Error',
      description: 'Authorization error when accessing FI-CO module, escalated from SAP Solman',
      category: 'access_control',
      priority: 'critical',
      status: 'in_progress',
      createdBy: {
        name: 'सुनीता राय',
        department: 'Finance',
        email: 'sunita.ray@powergrid.in'
      },
      assignedTo: {
        name: 'प्रीति पटेल',
        team: 'Software Support'
      },
      createdAt: '2024-11-30T14:20:00Z',
      source: 'solman',
      sourceReference: 'SOLMAN-INC-0089',
      ageInHours: 26,
      aiClassification: {
        confidence: 0.94,
        suggestedTeam: 'Software Support',
        keywords: ['sap', 'access', 'authorization', 'fi-co']
      }
    },
    // EMAIL IMPORTED TICKET
    {
      id: 'email_001',
      ticketId: 'EMAIL-24-1203',
      title: language === 'hi' ? 'Email: नेटवर्क प्रिंटर कनेक्शन समस्या' : 'Email: Network Printer Connection Issue',
      description: 'Email sent to helpdesk@powergrid.in: Cannot connect to network printer in Finance dept',
      category: 'printer',
      priority: 'medium',
      status: 'resolved',
      createdBy: {
        name: 'मोहन लाल',
        department: 'Operations',
        email: 'mohan.lal@powergrid.in'
      },
      assignedTo: {
        name: 'राहुल वर्मा',
        team: 'Hardware Support'
      },
      createdAt: '2024-11-29T16:45:00Z',
      source: 'email',
      sourceReference: 'msg-id-789456',
      ageInHours: 48,
      resolution: {
        content: 'Printer IP configuration updated. Network connectivity restored.',
        resolvedBy: 'राहुल वर्मा'
      },
      aiClassification: {
        confidence: 0.87,
        suggestedTeam: 'Hardware Support',
        keywords: ['printer', 'network', 'connection']
      }
    },
    // WEB PORTAL TICKET
    {
      id: 'web_001',
      ticketId: 'PG20241201001',
      title: language === 'hi' ? 'Web: पासवर्ड रीसेट अनुरोध' : 'Web: Password Reset Request',
      description: 'Password reset request submitted via web portal',
      category: 'password_reset',
      priority: 'medium',
      status: 'open',
      createdBy: {
        name: 'राजेश कुमार',
        department: 'Operations',
        email: 'rajesh.kumar@powergrid.in'
      },
      assignedTo: null,
      createdAt: '2024-12-01T10:30:00Z',
      source: 'web',
      ageInHours: 6,
      aiClassification: {
        confidence: 0.96,
        suggestedTeam: 'IT Support',
        keywords: ['password', 'reset', 'login']
      }
    },
    // MOBILE APP TICKET
    {
      id: 'mobile_001',
      ticketId: 'MOB-24-0156',
      title: language === 'hi' ? 'Mobile: VPN कनेक्शन समस्या' : 'Mobile: VPN Connection Problem',
      description: 'VPN connection timeout submitted via mobile app while working from home',
      category: 'vpn',
      priority: 'high',
      status: 'in_progress',
      createdBy: {
        name: 'प्रिया शर्मा',
        department: 'Finance',
        email: 'priya.sharma@powergrid.in'
      },
      assignedTo: {
        name: 'अमित सिंह',
        team: 'Network Support'
      },
      createdAt: '2024-11-30T15:45:00Z',
      source: 'mobile',
      ageInHours: 24,
      aiClassification: {
        confidence: 0.91,
        suggestedTeam: 'Network Support',
        keywords: ['vpn', 'connection', 'timeout', 'remote']
      }
    },
    // CHATBOT CONVERTED TICKET
    {
      id: 'chat_001',
      ticketId: 'CHAT-24-0078',
      title: language === 'hi' ? 'Chat: ईमेल कॉन्फ़िगरेशन सहायता' : 'Chat: Email Configuration Help',
      description: 'Chatbot conversation converted to ticket: Need help setting up Outlook email',
      category: 'email',
      priority: 'low',
      status: 'open',
      createdBy: {
        name: 'सुनील कुमार',
        department: 'HR',
        email: 'sunil.kumar@powergrid.in'
      },
      assignedTo: null,
      createdAt: '2024-12-01T11:15:00Z',
      source: 'chat',
      ageInHours: 5,
      aiClassification: {
        confidence: 0.85,
        suggestedTeam: 'Email Support',
        keywords: ['email', 'outlook', 'configuration']
      }
    }
  ];

  const availableAssignees = [
    { id: '4', name: 'अमित सिंह', role: 'technician', team: 'Network Support', workload: 8 },
    { id: '6', name: 'राहुल वर्मा', role: 'technician', team: 'Hardware Support', workload: 6 },
    { id: '7', name: 'प्रीति पटेल', role: 'senior', team: 'Software Support', workload: 4 },
    { id: '8', name: 'सुनीता राय', role: 'lead', team: 'Email Support', workload: 3 }
  ];

  useEffect(() => {
    setTickets(mockTickets);
  }, []);

  const getFilteredTickets = () => {
    let filtered = tickets;
    
    // Filter by source
    if (selectedSource !== 'all') {
      filtered = filtered.filter(t => t.source === selectedSource);
    }
    
    // Filter by status
    if (statusFilter !== 'all') {
      filtered = filtered.filter(t => t.status === statusFilter);
    }
    
    // Filter by search
    if (searchQuery) {
      filtered = filtered.filter(t => 
        t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        t.ticketId.toLowerCase().includes(searchQuery.toLowerCase()) ||
        t.createdBy.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    
    return filtered;
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'open': return <Warning sx={{ color: '#ef4444' }} />;
      case 'in_progress': return <Schedule sx={{ color: '#f59e0b' }} />;
      case 'resolved': return <CheckCircle sx={{ color: '#10b981' }} />;
      default: return <Assignment sx={{ color: '#64748b' }} />;
    }
  };

  const getStatusChip = (status) => {
    const config = {
      open: { label: language === 'hi' ? 'खुला' : 'Open', color: '#ef4444', bg: '#fef2f2' },
      in_progress: { label: language === 'hi' ? 'प्रगति में' : 'In Progress', color: '#f59e0b', bg: '#fffbeb' },
      resolved: { label: language === 'hi' ? 'हल हो गया' : 'Resolved', color: '#10b981', bg: '#f0fdf4' },
      closed: { label: language === 'hi' ? 'बंद' : 'Closed', color: '#64748b', bg: '#f8fafc' }
    };
    const conf = config[status] || config.closed;
    
    return (
      <Chip
        label={conf.label}
        size="small"
        sx={{
          backgroundColor: conf.bg,
          color: conf.color,
          fontWeight: 600,
          fontSize: '0.75rem',
          height: 24,
          border: `1px solid ${conf.color}20`
        }}
      />
    );
  };

  const getPriorityChip = (priority) => {
    const config = {
      low: { label: language === 'hi' ? 'कम' : 'Low', color: '#10b981', bg: '#f0fdf4' },
      medium: { label: language === 'hi' ? 'मध्यम' : 'Medium', color: '#f59e0b', bg: '#fffbeb' },
      high: { label: language === 'hi' ? 'उच्च' : 'High', color: '#ef4444', bg: '#fef2f2' },
      critical: { label: language === 'hi' ? 'गंभीर' : 'Critical', color: '#dc2626', bg: '#fef2f2' }
    };
    const conf = config[priority] || config.medium;
    
    return (
      <Chip
        label={conf.label}
        size="small"
        sx={{
          backgroundColor: conf.bg,
          color: conf.color,
          fontWeight: 600,
          fontSize: '0.75rem',
          height: 22
        }}
      />
    );
  };

  const getSourceChip = (source) => {
    const config = {
      glpi: { label: 'GLPI', icon: '🎫' },
      solman: { label: 'Solman', icon: '🏢' },
      email: { label: 'Email', icon: '📧' },
      web: { label: 'Web', icon: '🌐' },
      mobile: { label: 'Mobile', icon: '📱' },
      chat: { label: 'Chat', icon: '🤖' }
    };
    const conf = config[source] || { label: source, icon: '📄' };
    
    return (
      <Chip
        label={`${conf.icon} ${conf.label}`}
        size="small"
        sx={{
          backgroundColor: '#eff6ff',
          color: '#3b82f6',
          fontWeight: 600,
          fontSize: '0.7rem',
          height: 22
        }}
      />
    );
  };

  const handleAssignTicket = (ticket) => {
    setSelectedTicket(ticket);
    setAssignDialogOpen(true);
  };

  const handleAssignSubmit = () => {
    if (!assigneeId) return;
    
    const assignee = availableAssignees.find(a => a.id === assigneeId);
    if (assignee) {
      setTickets(prev => prev.map(ticket => 
        ticket.id === selectedTicket.id 
          ? { ...ticket, assignedTo: { name: assignee.name, team: assignee.team }, status: 'in_progress' }
          : ticket
      ));
      
      alert(`✅ Ticket ${selectedTicket.ticketId} assigned to ${assignee.name}`);
    }
    
    setAssignDialogOpen(false);
    setAssigneeId('');
    setSelectedTicket(null);
  };

  const filteredTickets = getFilteredTickets();
  const itemsPerPage = 8;
  const totalPages = Math.ceil(filteredTickets.length / itemsPerPage);
  const paginatedTickets = filteredTickets.slice((page - 1) * itemsPerPage, page * itemsPerPage);

  const stats = {
    total: filteredTickets.length,
    open: filteredTickets.filter(t => t.status === 'open').length,
    inProgress: filteredTickets.filter(t => t.status === 'in_progress').length,
    resolved: filteredTickets.filter(t => t.status === 'resolved').length
  };

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      {/* Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
        <Box>
          <Typography variant="h4" gutterBottom fontWeight="bold" color="primary">
            {language === 'hi' ? 'टिकट प्रबंधन केंद्र' : 'Ticket Management Center'}
          </Typography>
          <Typography variant="body1" color="text.secondary">
            {language === 'hi' 
              ? 'सभी स्रोतों से एकीकृत टिकट प्रबंधन'
              : 'Unified ticket management from all sources'}
          </Typography>
        </Box>
        
        <Stack direction="row" spacing={2}>
          <Button variant="outlined" startIcon={<Download />} size="small">
            {language === 'hi' ? 'निर्यात' : 'Export'}
          </Button>
          <Button variant="contained" startIcon={<Refresh />} size="small">
            {language === 'hi' ? 'रिफ्रेश' : 'Refresh'}
          </Button>
        </Stack>
      </Box>

      {/* Unified Ingestion Demo */}
      <UnifiedIngestionDemo 
        selectedSource={selectedSource}
        onSourceSelect={setSelectedSource}
      />

      {/* Search and Filters */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Stack direction="row" spacing={2} alignItems="center">
            <TextField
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
              sx={{ flex: 1 }}
            />
            
            <FormControl size="small" sx={{ minWidth: 120 }}>
              <InputLabel>{language === 'hi' ? 'स्थिति' : 'Status'}</InputLabel>
              <Select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                label={language === 'hi' ? 'स्थिति' : 'Status'}
              >
                <MenuItem value="all">{language === 'hi' ? 'सभी' : 'All'}</MenuItem>
                <MenuItem value="open">{language === 'hi' ? 'खुला' : 'Open'}</MenuItem>
                <MenuItem value="in_progress">{language === 'hi' ? 'प्रगति में' : 'In Progress'}</MenuItem>
                <MenuItem value="resolved">{language === 'hi' ? 'हल हो गया' : 'Resolved'}</MenuItem>
              </Select>
            </FormControl>
            
            <Typography variant="body2" color="text.secondary">
              {stats.total} {language === 'hi' ? 'टिकट मिले' : 'tickets found'}
            </Typography>
          </Stack>
        </CardContent>
      </Card>

      {/* Beautiful Ticket List */}
      <Card>
        <CardContent sx={{ p: 0 }}>
          <List sx={{ p: 2 }}>
            {paginatedTickets.map((ticket, index) => (
              <Paper
                key={ticket.id}
                sx={{
                  mb: 2,
                  border: '1px solid #f1f5f9',
                  borderRadius: 3,
                  transition: 'all 0.2s ease',
                  '&:hover': {
                    transform: 'translateY(-2px)',
                    boxShadow: '0 8px 25px rgba(0,0,0,0.1)',
                    borderColor: '#e2e8f0'
                  }
                }}
              >
                <ListItem sx={{ p: 3 }}>
                  <ListItemAvatar>
                    <Avatar sx={{ 
                      bgcolor: 'transparent', 
                      border: '2px solid #f1f5f9',
                      width: 48,
                      height: 48
                    }}>
                      {getStatusIcon(ticket.status)}
                    </Avatar>
                  </ListItemAvatar>
                  
                  <ListItemText
                    primary={
                      <Box sx={{ mb: 2 }}>
                        <Typography variant="h6" fontWeight="bold" color="primary" sx={{ mb: 1 }}>
                          {ticket.ticketId}
                        </Typography>
                        
                        <Typography variant="h6" sx={{ mb: 1, lineHeight: 1.3 }}>
                          {ticket.title}
                        </Typography>
                        
                        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                          {ticket.description.length > 120 
                            ? `${ticket.description.substring(0, 120)}...`
                            : ticket.description}
                        </Typography>
                      </Box>
                    }
                    secondary={
                      <Grid container spacing={3} alignItems="center">
                        <Grid item xs={12} sm={6} md={3}>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <Person fontSize="small" color="action" />
                            <Box>
                              <Typography variant="body2" fontWeight="500">
                                {ticket.createdBy.name}
                              </Typography>
                              <Typography variant="caption" color="text.secondary">
                                {ticket.createdBy.department}
                              </Typography>
                            </Box>
                          </Box>
                        </Grid>
                        
                        <Grid item xs={12} sm={6} md={3}>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <Category fontSize="small" color="action" />
                            <Typography variant="body2" sx={{ textTransform: 'capitalize' }}>
                              {ticket.category.replace('_', ' ')}
                            </Typography>
                          </Box>
                        </Grid>
                        
                        <Grid item xs={12} sm={6} md={3}>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <AccessTime fontSize="small" color="action" />
                            <Typography variant="body2" color="text.secondary">
                              {ticket.ageInHours}h {language === 'hi' ? 'पुराना' : 'old'}
                            </Typography>
                          </Box>
                        </Grid>
                        
                        <Grid item xs={12} sm={6} md={3}>
                          <Stack direction="row" spacing={1}>
                            {ticket.assignedTo ? (
                              <Chip
                                label={`${language === 'hi' ? 'सौंपा:' : 'Assigned:'} ${ticket.assignedTo.name}`}
                                size="small"
                                color="info"
                                sx={{ fontSize: '0.7rem' }}
                              />
                            ) : (
                              <Button
                                size="small"
                                variant="outlined"
                                startIcon={<PersonAdd />}
                                onClick={() => handleAssignTicket(ticket)}
                                sx={{ fontSize: '0.75rem', height: 28 }}
                              >
                                {language === 'hi' ? 'सौंपें' : 'Assign'}
                              </Button>
                            )}
                            
                            <IconButton 
                              size="small" 
                              onClick={() => {
                                setSelectedTicket(ticket);
                                setDetailDialogOpen(true);
                              }}
                              sx={{ 
                                backgroundColor: '#f8fafc',
                                '&:hover': { backgroundColor: '#f1f5f9' }
                              }}
                            >
                              <Visibility fontSize="small" />
                            </IconButton>
                          </Stack>
                        </Grid>
                      </Grid>
                    }
                  />
                </ListItem>
              </Paper>
            ))}
          </List>
          
          {/* Pagination */}
          <Box sx={{ display: 'flex', justifyContent: 'center', py: 3 }}>
            <Pagination 
              count={totalPages} 
              page={page} 
              onChange={(e, newPage) => setPage(newPage)}
              color="primary"
            />
          </Box>
        </CardContent>
      </Card>

      {/* Assignment Dialog */}
      <Dialog open={assignDialogOpen} onClose={() => setAssignDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>
          {language === 'hi' ? 'टिकट सौंपें' : 'Assign Ticket'}
        </DialogTitle>
        <DialogContent sx={{ pt: 2 }}>
          {selectedTicket && (
            <Box>
              <Typography variant="body2" color="text.secondary" gutterBottom>
                <strong>{selectedTicket.ticketId}</strong> - {selectedTicket.title}
              </Typography>
              
              {selectedTicket.aiClassification && (
                <Paper sx={{ p: 2, mb: 3, backgroundColor: '#f0f9ff', border: '1px solid #bae6fd' }}>
                  <Typography variant="subtitle2" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    🤖 AI सुझाव / AI Suggestion
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    <strong>{language === 'hi' ? 'सुझावित टीम:' : 'Suggested Team:'}</strong> {selectedTicket.aiClassification.suggestedTeam}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    {language === 'hi' ? 'विश्वास:' : 'Confidence:'} {(selectedTicket.aiClassification.confidence * 100).toFixed(0)}%
                  </Typography>
                </Paper>
              )}
              
              <FormControl fullWidth>
                <InputLabel>{language === 'hi' ? 'तकनीशियन चुनें' : 'Select Technician'}</InputLabel>
                <Select
                  value={assigneeId}
                  onChange={(e) => setAssigneeId(e.target.value)}
                  label={language === 'hi' ? 'तकनीशियन चुनें' : 'Select Technician'}
                >
                  {availableAssignees.map((assignee) => (
                    <MenuItem key={assignee.id} value={assignee.id}>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
                        <Box>
                          <Typography variant="body2" fontWeight="500">
                            {assignee.name}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            {assignee.team} • {assignee.role}
                          </Typography>
                        </Box>
                        <Chip
                          label={`${assignee.workload}/10`}
                          size="small"
                          color={assignee.workload <= 5 ? 'success' : assignee.workload <= 8 ? 'warning' : 'error'}
                          sx={{ fontSize: '0.7rem' }}
                        />
                      </Box>
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Box>
          )}
        </DialogContent>
        <DialogActions sx={{ p: 3 }}>
          <Button onClick={() => setAssignDialogOpen(false)}>
            {language === 'hi' ? 'रद्द करें' : 'Cancel'}
          </Button>
          <Button variant="contained" onClick={handleAssignSubmit} disabled={!assigneeId}>
            {language === 'hi' ? 'सौंपें' : 'Assign'}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Ticket Detail Dialog */}
      <Dialog open={detailDialogOpen} onClose={() => setDetailDialogOpen(false)} maxWidth="md" fullWidth>
        {selectedTicket && (
          <>
            <DialogTitle>
              <Box>
                <Typography variant="h5" fontWeight="bold">
                  {selectedTicket.title}
                </Typography>
                <Box sx={{ display: 'flex', gap: 1, mt: 1 }}>
                  <Typography variant="body2" color="text.secondary">
                    {selectedTicket.ticketId}
                  </Typography>
                  {getSourceChip(selectedTicket.source)}
                  {getStatusChip(selectedTicket.status)}
                  {getPriorityChip(selectedTicket.priority)}
                </Box>
              </Box>
            </DialogTitle>
            
            <DialogContent>
              <Grid container spacing={3}>
                <Grid item xs={12} md={8}>
                  <Typography variant="h6" gutterBottom>
                    {language === 'hi' ? 'समस्या विवरण' : 'Issue Description'}
                  </Typography>
                  <Paper sx={{ p: 3, backgroundColor: '#f8fafc', mb: 3 }}>
                    <Typography variant="body1" sx={{ lineHeight: 1.6 }}>
                      {selectedTicket.description}
                    </Typography>
                  </Paper>

                  {selectedTicket.aiClassification && (
                    <Box sx={{ mb: 3 }}>
                      <Typography variant="h6" gutterBottom>
                        🤖 {language === 'hi' ? 'AI विश्लेषण' : 'AI Analysis'}
                      </Typography>
                      <Paper sx={{ p: 2, backgroundColor: '#f0f9ff', border: '1px solid #bae6fd' }}>
                        <Typography variant="body2" sx={{ mb: 1 }}>
                          <strong>{language === 'hi' ? 'सुझावित टीम:' : 'Suggested Team:'}</strong> {selectedTicket.aiClassification.suggestedTeam}
                        </Typography>
                        <Typography variant="body2" sx={{ mb: 1 }}>
                          <strong>{language === 'hi' ? 'मुख्य शब्द:' : 'Keywords:'}</strong> {selectedTicket.aiClassification.keywords.join(', ')}
                        </Typography>
                        <Typography variant="body2">
                          <strong>{language === 'hi' ? 'विश्वास स्तर:' : 'Confidence:'}</strong> {(selectedTicket.aiClassification.confidence * 100).toFixed(0)}%
                        </Typography>
                      </Paper>
                    </Box>
                  )}
                </Grid>

                <Grid item xs={12} md={4}>
                  <Typography variant="h6" gutterBottom>
                    {language === 'hi' ? 'टिकट जानकारी' : 'Ticket Information'}
                  </Typography>
                  
                  <Paper sx={{ p: 2 }}>
                    <Stack spacing={2}>
                      <Box>
                        <Typography variant="caption" color="text.secondary">
                          {language === 'hi' ? 'उपयोगकर्ता:' : 'User:'}
                        </Typography>
                        <Typography variant="body2" fontWeight="500">
                          {selectedTicket.createdBy.name}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {selectedTicket.createdBy.department} • {selectedTicket.createdBy.email}
                        </Typography>
                      </Box>
                      
                      <Divider />
                      
                      <Box>
                        <Typography variant="caption" color="text.secondary">
                          {language === 'hi' ? 'स्रोत सिस्टम:' : 'Source System:'}
                        </Typography>
                        <Box sx={{ mt: 1 }}>
                          {getSourceChip(selectedTicket.source)}
                        </Box>
                        <Typography variant="caption" color="text.secondary">
                          ID: {selectedTicket.sourceReference}
                        </Typography>
                      </Box>
                      
                      <Divider />
                      
                      <Box>
                        <Typography variant="caption" color="text.secondary">
                          {language === 'hi' ? 'असाइनमेंट:' : 'Assignment:'}
                        </Typography>
                        {selectedTicket.assignedTo ? (
                          <Typography variant="body2" fontWeight="500">
                            {selectedTicket.assignedTo.name} • {selectedTicket.assignedTo.team}
                          </Typography>
                        ) : (
                          <Button
                            variant="outlined"
                            startIcon={<PersonAdd />}
                            size="small"
                            onClick={() => {
                              setDetailDialogOpen(false);
                              handleAssignTicket(selectedTicket);
                            }}
                            sx={{ mt: 1 }}
                          >
                            {language === 'hi' ? 'अभी सौंपें' : 'Assign Now'}
                          </Button>
                        )}
                      </Box>
                    </Stack>
                  </Paper>
                </Grid>
              </Grid>
            </DialogContent>
            
            <DialogActions>
              <Button onClick={() => setDetailDialogOpen(false)}>
                {language === 'hi' ? 'बंद करें' : 'Close'}
              </Button>
            </DialogActions>
          </>
        )}
      </Dialog>
    </Container>
  );
};

export default TicketsBeautiful;