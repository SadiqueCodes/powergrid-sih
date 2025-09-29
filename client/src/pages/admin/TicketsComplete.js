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
  Menu,
  MenuItem,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  FormControl,
  InputLabel,
  Select,
  Tabs,
  Tab,
  Badge,
  Tooltip,
  Alert,
  Paper,
  Divider,
  InputAdornment
} from '@mui/material';
import {
  Search,
  FilterList,
  Assignment,
  Person,
  Schedule,
  Warning,
  CheckCircle,
  MoreVert,
  Edit,
  Visibility,
  PersonAdd,
  Send,
  AttachFile,
  Download,
  Refresh,
  Sort,
  TrendingUp,
  PriorityHigh
} from '@mui/icons-material';
import { DataGrid } from '@mui/x-data-grid';
import { useLanguage } from '../../contexts/LanguageContext';
import { useAuth } from '../../contexts/AuthContext';

const TicketsComplete = () => {
  const { language } = useLanguage();
  const { user } = useAuth();
  
  const [tickets, setTickets] = useState([]);
  const [filteredTickets, setFilteredTickets] = useState([]);
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [detailDialogOpen, setDetailDialogOpen] = useState(false);
  const [assignDialogOpen, setAssignDialogOpen] = useState(false);
  const [currentTab, setCurrentTab] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [loading, setLoading] = useState(false);
  const [newComment, setNewComment] = useState('');
  const [assigneeId, setAssigneeId] = useState('');

  // Comprehensive mock ticket data
  const mockTickets = [
    {
      id: '1',
      ticketId: 'PG20241201001',
      title: language === 'hi' ? 'पासवर्ड रीसेट आवश्यक' : 'Password Reset Required',
      description: 'User forgot password and needs reset assistance',
      category: 'password_reset',
      priority: 'medium',
      status: 'open',
      createdBy: {
        id: '2',
        name: 'राजेश कुमार',
        email: 'rajesh.kumar@powergrid.in',
        department: 'Operations',
        employeeId: 'EMP001'
      },
      assignedTo: null,
      assignedTeam: null,
      createdAt: '2024-12-01T10:30:00Z',
      updatedAt: '2024-12-01T10:30:00Z',
      source: 'web',
      estimatedResolution: '4 hours',
      ageInHours: 6,
      slaStatus: 'within_sla',
      comments: []
    },
    {
      id: '2',
      ticketId: 'PG20241201002',
      title: language === 'hi' ? 'VPN कनेक्शन विफलता - गंभीर' : 'VPN Connection Failure - Critical',
      description: 'Multiple users unable to connect to VPN, affecting remote work',
      category: 'vpn',
      priority: 'critical',
      status: 'in_progress',
      createdBy: {
        id: '3',
        name: 'प्रिया शर्मा',
        email: 'priya.sharma@powergrid.in',
        department: 'Finance',
        employeeId: 'EMP002'
      },
      assignedTo: {
        id: '4',
        name: 'अमित सिंह',
        email: 'amit.singh@powergrid.in',
        role: 'technician'
      },
      assignedTeam: 'Network Support Team',
      createdAt: '2024-12-01T08:15:00Z',
      updatedAt: '2024-12-01T14:30:00Z',
      source: 'email',
      estimatedResolution: '2 hours',
      ageInHours: 8,
      slaStatus: 'approaching_breach',
      comments: [
        {
          id: '1',
          author: 'अमित सिंह',
          content: 'Investigating VPN server logs. Issue seems to be with authentication service.',
          createdAt: '2024-12-01T14:30:00Z'
        }
      ]
    },
    {
      id: '3',
      ticketId: 'PG20241130025',
      title: language === 'hi' ? 'प्रिंटर ड्राइवर इंस्टॉलेशन - हल' : 'Printer Driver Installation - Resolved',
      description: 'Need to install printer drivers for new HP LaserJet in HR department',
      category: 'printer',
      priority: 'low',
      status: 'resolved',
      createdBy: {
        id: '5',
        name: 'सुनील कुमार',
        email: 'sunil.kumar@powergrid.in',
        department: 'HR',
        employeeId: 'EMP003'
      },
      assignedTo: {
        id: '6',
        name: 'राहुल वर्मा',
        email: 'rahul.verma@powergrid.in',
        role: 'technician'
      },
      assignedTeam: 'Hardware Support Team',
      createdAt: '2024-11-30T09:15:00Z',
      updatedAt: '2024-11-30T16:45:00Z',
      resolvedAt: '2024-11-30T16:45:00Z',
      source: 'mobile',
      estimatedResolution: 'Completed',
      ageInHours: 24,
      slaStatus: 'resolved_within_sla',
      resolution: {
        content: 'Printer drivers installed successfully. Printer is now operational.',
        resolvedBy: 'राहुल वर्मा',
        satisfactionRating: 5
      },
      comments: [
        {
          id: '1',
          author: 'राहुल वर्मा',
          content: 'Printer drivers downloaded and installed. Testing functionality.',
          createdAt: '2024-11-30T16:30:00Z'
        },
        {
          id: '2',
          author: 'राहुल वर्मा',
          content: 'Installation completed. Printer working normally.',
          createdAt: '2024-11-30T16:45:00Z'
        }
      ]
    }
  ];

  const availableAssignees = [
    { id: '4', name: 'अमित सिंह', role: 'technician', team: 'Network Support' },
    { id: '6', name: 'राहुल वर्मा', role: 'technician', team: 'Hardware Support' },
    { id: '7', name: 'प्रीति पटेल', role: 'technician', team: 'Software Support' },
    { id: '8', name: 'सुनीता राय', role: 'technician', team: 'Email Support' }
  ];

  useEffect(() => {
    setTickets(mockTickets);
    setFilteredTickets(mockTickets);
  }, []);

  const getStatusIcon = (status) => {
    switch (status) {
      case 'open': return <Warning color="error" />;
      case 'in_progress': return <Schedule color="warning" />;
      case 'resolved': return <CheckCircle color="success" />;
      case 'closed': return <CheckCircle color="action" />;
      default: return <Assignment />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'open': return 'error';
      case 'in_progress': return 'warning';
      case 'resolved': return 'success';
      case 'closed': return 'default';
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

  const getSlaStatusColor = (slaStatus) => {
    switch (slaStatus) {
      case 'within_sla': return 'success';
      case 'approaching_breach': return 'warning';
      case 'breached': return 'error';
      case 'resolved_within_sla': return 'info';
      default: return 'default';
    }
  };

  const handleTicketClick = (ticket) => {
    setSelectedTicket(ticket);
    setDetailDialogOpen(true);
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
          ? { ...ticket, assignedTo: assignee, status: 'in_progress' }
          : ticket
      ));
    }
    
    setAssignDialogOpen(false);
    setAssigneeId('');
  };

  const columns = [
    {
      field: 'ticketId',
      headerName: language === 'hi' ? 'टिकट ID' : 'Ticket ID',
      width: 150,
      renderCell: (params) => (
        <Typography variant="body2" color="primary" fontWeight="bold">
          {params.value}
        </Typography>
      )
    },
    {
      field: 'title',
      headerName: language === 'hi' ? 'शीर्षक' : 'Title',
      width: 300,
      renderCell: (params) => (
        <Tooltip title={params.value}>
          <Typography variant="body2" noWrap>
            {params.value}
          </Typography>
        </Tooltip>
      )
    },
    {
      field: 'createdBy',
      headerName: language === 'hi' ? 'उपयोगकर्ता' : 'User',
      width: 180,
      renderCell: (params) => (
        <Box>
          <Typography variant="body2" fontWeight="medium">
            {params.value.name}
          </Typography>
          <Typography variant="caption" color="text.secondary">
            {params.value.department}
          </Typography>
        </Box>
      )
    },
    {
      field: 'priority',
      headerName: language === 'hi' ? 'प्राथमिकता' : 'Priority',
      width: 120,
      renderCell: (params) => (
        <Chip
          label={params.value}
          color={getPriorityColor(params.value)}
          size="small"
          sx={{ textTransform: 'capitalize' }}
        />
      )
    },
    {
      field: 'status',
      headerName: language === 'hi' ? 'स्थिति' : 'Status',
      width: 130,
      renderCell: (params) => (
        <Chip
          label={params.value.replace('_', ' ')}
          color={getStatusColor(params.value)}
          size="small"
          sx={{ textTransform: 'capitalize' }}
        />
      )
    },
    {
      field: 'assignedTo',
      headerName: language === 'hi' ? 'सौंपा गया' : 'Assigned',
      width: 150,
      renderCell: (params) => (
        params.value ? (
          <Typography variant="body2">{params.value.name}</Typography>
        ) : (
          <Button
            size="small"
            variant="outlined"
            startIcon={<PersonAdd />}
            onClick={() => handleAssignTicket(params.row)}
          >
            {language === 'hi' ? 'सौंपें' : 'Assign'}
          </Button>
        )
      )
    },
    {
      field: 'slaStatus',
      headerName: 'SLA',
      width: 100,
      renderCell: (params) => (
        <Chip
          label={params.value === 'within_sla' ? '✓' : params.value === 'approaching_breach' ? '⚠' : '✗'}
          color={getSlaStatusColor(params.value)}
          size="small"
        />
      )
    },
    {
      field: 'actions',
      headerName: language === 'hi' ? 'कार्य' : 'Actions',
      width: 120,
      renderCell: (params) => (
        <Box>
          <IconButton size="small" onClick={() => handleTicketClick(params.row)}>
            <Visibility />
          </IconButton>
          <IconButton size="small">
            <Edit />
          </IconButton>
        </Box>
      )
    }
  ];

  const stats = {
    total: mockTickets.length,
    open: mockTickets.filter(t => t.status === 'open').length,
    inProgress: mockTickets.filter(t => t.status === 'in_progress').length,
    resolved: mockTickets.filter(t => t.status === 'resolved').length,
    critical: mockTickets.filter(t => t.priority === 'critical').length,
    slaBreached: mockTickets.filter(t => t.slaStatus === 'breached').length
  };

  return (
    <Container maxWidth="xl" sx={{ py: 3 }}>
      {/* Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Box>
          <Typography variant="h4" gutterBottom fontWeight="bold" color="primary">
            {language === 'hi' ? 'टिकट प्रबंधन केंद्र' : 'Ticket Management Center'}
          </Typography>
          <Typography variant="body1" color="text.secondary">
            {language === 'hi' 
              ? 'सभी सहायता टिकटों को देखें, प्रबंधित करें और ट्रैक करें'
              : 'View, manage and track all support tickets across the organization'}
          </Typography>
        </Box>
        
        <Box sx={{ display: 'flex', gap: 2 }}>
          <Button
            variant="outlined"
            startIcon={<Download />}
            color="secondary"
          >
            {language === 'hi' ? 'निर्यात करें' : 'Export'}
          </Button>
          <Button
            variant="contained"
            startIcon={<Refresh />}
            onClick={() => setLoading(true)}
          >
            {language === 'hi' ? 'रिफ्रेश' : 'Refresh'}
          </Button>
        </Box>
      </Box>

      {/* Critical Alerts */}
      {stats.critical > 0 && (
        <Alert 
          severity="error" 
          sx={{ mb: 3 }}
          action={
            <Button color="inherit" size="small">
              {language === 'hi' ? 'देखें' : 'View'}
            </Button>
          }
        >
          <Typography variant="body2">
            🚨 {stats.critical} {language === 'hi' 
              ? 'गंभीर टिकट तत्काल ध्यान देने की आवश्यकता है!'
              : 'critical tickets require immediate attention!'}
          </Typography>
        </Alert>
      )}

      {/* Stats Overview */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={6} sm={4} md={2}>
          <Card sx={{ textAlign: 'center', p: 2, bgcolor: 'primary.50' }}>
            <Typography variant="h4" color="primary" fontWeight="bold">
              {stats.total}
            </Typography>
            <Typography variant="caption">
              {language === 'hi' ? 'कुल टिकट' : 'Total'}
            </Typography>
          </Card>
        </Grid>
        <Grid item xs={6} sm={4} md={2}>
          <Card sx={{ textAlign: 'center', p: 2, bgcolor: 'error.50' }}>
            <Typography variant="h4" color="error" fontWeight="bold">
              {stats.open}
            </Typography>
            <Typography variant="caption">
              {language === 'hi' ? 'खुला' : 'Open'}
            </Typography>
          </Card>
        </Grid>
        <Grid item xs={6} sm={4} md={2}>
          <Card sx={{ textAlign: 'center', p: 2, bgcolor: 'warning.50' }}>
            <Typography variant="h4" color="warning.main" fontWeight="bold">
              {stats.inProgress}
            </Typography>
            <Typography variant="caption">
              {language === 'hi' ? 'प्रगति में' : 'In Progress'}
            </Typography>
          </Card>
        </Grid>
        <Grid item xs={6} sm={4} md={2}>
          <Card sx={{ textAlign: 'center', p: 2, bgcolor: 'success.50' }}>
            <Typography variant="h4" color="success.main" fontWeight="bold">
              {stats.resolved}
            </Typography>
            <Typography variant="caption">
              {language === 'hi' ? 'हल हो गया' : 'Resolved'}
            </Typography>
          </Card>
        </Grid>
        <Grid item xs={6} sm={4} md={2}>
          <Card sx={{ textAlign: 'center', p: 2, bgcolor: 'error.50' }}>
            <Typography variant="h4" color="error" fontWeight="bold">
              {stats.critical}
            </Typography>
            <Typography variant="caption">
              {language === 'hi' ? 'गंभीर' : 'Critical'}
            </Typography>
          </Card>
        </Grid>
        <Grid item xs={6} sm={4} md={2}>
          <Card sx={{ textAlign: 'center', p: 2, bgcolor: 'warning.50' }}>
            <Typography variant="h4" color="warning.main" fontWeight="bold">
              {stats.slaBreached}
            </Typography>
            <Typography variant="caption">
              {language === 'hi' ? 'SLA उल्लंघन' : 'SLA Breach'}
            </Typography>
          </Card>
        </Grid>
      </Grid>

      {/* Filters and Search */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Grid container spacing={2} alignItems="center">
            <Grid item xs={12} md={4}>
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
            
            <Grid item xs={12} md={2}>
              <FormControl fullWidth size="small">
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
            </Grid>
            
            <Grid item xs={12} md={2}>
              <FormControl fullWidth size="small">
                <InputLabel>{language === 'hi' ? 'प्राथमिकता' : 'Priority'}</InputLabel>
                <Select
                  value={priorityFilter}
                  onChange={(e) => setPriorityFilter(e.target.value)}
                  label={language === 'hi' ? 'प्राथमिकता' : 'Priority'}
                >
                  <MenuItem value="all">{language === 'hi' ? 'सभी' : 'All'}</MenuItem>
                  <MenuItem value="critical">{language === 'hi' ? 'गंभीर' : 'Critical'}</MenuItem>
                  <MenuItem value="high">{language === 'hi' ? 'उच्च' : 'High'}</MenuItem>
                  <MenuItem value="medium">{language === 'hi' ? 'मध्यम' : 'Medium'}</MenuItem>
                  <MenuItem value="low">{language === 'hi' ? 'कम' : 'Low'}</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            
            <Grid item xs={12} md={2}>
              <FormControl fullWidth size="small">
                <InputLabel>{language === 'hi' ? 'श्रेणी' : 'Category'}</InputLabel>
                <Select
                  value={categoryFilter}
                  onChange={(e) => setCategoryFilter(e.target.value)}
                  label={language === 'hi' ? 'श्रेणी' : 'Category'}
                >
                  <MenuItem value="all">{language === 'hi' ? 'सभी' : 'All'}</MenuItem>
                  <MenuItem value="hardware">{language === 'hi' ? 'हार्डवेयर' : 'Hardware'}</MenuItem>
                  <MenuItem value="software">{language === 'hi' ? 'सॉफ्टवेयर' : 'Software'}</MenuItem>
                  <MenuItem value="network">{language === 'hi' ? 'नेटवर्क' : 'Network'}</MenuItem>
                  <MenuItem value="email">{language === 'hi' ? 'ईमेल' : 'Email'}</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            
            <Grid item xs={12} md={2}>
              <Button
                fullWidth
                variant="outlined"
                startIcon={<FilterList />}
                size="small"
              >
                {language === 'hi' ? 'फ़िल्टर' : 'Advanced Filter'}
              </Button>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      {/* Tickets Table */}
      <Card>
        <CardContent sx={{ p: 0 }}>
          <Box sx={{ height: 600, width: '100%' }}>
            <DataGrid
              rows={mockTickets}
              columns={columns}
              pageSize={rowsPerPage}
              rowsPerPageOptions={[5, 10, 25, 50]}
              pagination
              disableSelectionOnClick
              loading={loading}
              sx={{
                border: 0,
                '& .MuiDataGrid-columnHeaders': {
                  backgroundColor: 'grey.50',
                  fontWeight: 'bold'
                },
                '& .MuiDataGrid-row:hover': {
                  backgroundColor: 'action.hover',
                  cursor: 'pointer'
                }
              }}
              onRowClick={(params) => handleTicketClick(params.row)}
              localeText={{
                noRowsLabel: language === 'hi' ? 'कोई टिकट नहीं मिला' : 'No tickets found',
                footerRowSelected: (count) => 
                  `${count} ${language === 'hi' ? 'चयनित' : 'selected'}`,
                footerTotalRows: (total) =>
                  `${language === 'hi' ? 'कुल' : 'Total'}: ${total.toLocaleString()}`
              }}
            />
          </Box>
        </CardContent>
      </Card>

      {/* Ticket Detail Dialog */}
      <Dialog 
        open={detailDialogOpen} 
        onClose={() => setDetailDialogOpen(false)}
        maxWidth="lg"
        fullWidth
      >
        {selectedTicket && (
          <>
            <DialogTitle>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Box>
                  <Typography variant="h5" fontWeight="bold">
                    {selectedTicket.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {selectedTicket.ticketId} • {language === 'hi' ? 'आयु:' : 'Age:'} {selectedTicket.ageInHours}h
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', gap: 1 }}>
                  <Chip label={selectedTicket.status} color={getStatusColor(selectedTicket.status)} />
                  <Chip label={selectedTicket.priority} color={getPriorityColor(selectedTicket.priority)} />
                  <Chip label={selectedTicket.slaStatus.replace('_', ' ')} color={getSlaStatusColor(selectedTicket.slaStatus)} />
                </Box>
              </Box>
            </DialogTitle>
            
            <DialogContent>
              <Grid container spacing={3}>
                {/* Ticket Information */}
                <Grid item xs={12} md={8}>
                  <Typography variant="h6" gutterBottom>
                    {language === 'hi' ? 'टिकट विवरण' : 'Ticket Details'}
                  </Typography>
                  
                  <Paper sx={{ p: 2, bgcolor: 'grey.50', mb: 3 }}>
                    <Typography variant="body1">
                      {selectedTicket.description}
                    </Typography>
                  </Paper>

                  {/* User Information */}
                  <Typography variant="h6" gutterBottom>
                    {language === 'hi' ? 'उपयोगकर्ता जानकारी' : 'User Information'}
                  </Typography>
                  
                  <Paper sx={{ p: 2, mb: 3 }}>
                    <Grid container spacing={2}>
                      <Grid item xs={6}>
                        <Typography variant="body2" color="text.secondary">
                          {language === 'hi' ? 'नाम:' : 'Name:'}
                        </Typography>
                        <Typography variant="body1" fontWeight="medium">
                          {selectedTicket.createdBy.name}
                        </Typography>
                      </Grid>
                      <Grid item xs={6}>
                        <Typography variant="body2" color="text.secondary">
                          {language === 'hi' ? 'विभाग:' : 'Department:'}
                        </Typography>
                        <Typography variant="body1" fontWeight="medium">
                          {selectedTicket.createdBy.department}
                        </Typography>
                      </Grid>
                      <Grid item xs={6}>
                        <Typography variant="body2" color="text.secondary">
                          {language === 'hi' ? 'ईमेल:' : 'Email:'}
                        </Typography>
                        <Typography variant="body1" fontWeight="medium">
                          {selectedTicket.createdBy.email}
                        </Typography>
                      </Grid>
                      <Grid item xs={6}>
                        <Typography variant="body2" color="text.secondary">
                          {language === 'hi' ? 'कर्मचारी ID:' : 'Employee ID:'}
                        </Typography>
                        <Typography variant="body1" fontWeight="medium">
                          {selectedTicket.createdBy.employeeId}
                        </Typography>
                      </Grid>
                    </Grid>
                  </Paper>

                  {/* Comments */}
                  <Typography variant="h6" gutterBottom>
                    {language === 'hi' ? 'टिप्पणियां और अपडेट' : 'Comments & Updates'}
                  </Typography>
                  
                  <Box sx={{ maxHeight: 200, overflow: 'auto', mb: 2 }}>
                    {selectedTicket.comments.length === 0 ? (
                      <Paper sx={{ p: 2, textAlign: 'center', bgcolor: 'grey.50' }}>
                        <Typography variant="body2" color="text.secondary">
                          {language === 'hi' ? 'अभी तक कोई टिप्पणी नहीं' : 'No comments yet'}
                        </Typography>
                      </Paper>
                    ) : (
                      selectedTicket.comments.map((comment, index) => (
                        <Paper key={comment.id} sx={{ p: 2, mb: 1 }}>
                          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                            <Typography variant="subtitle2" color="primary">
                              {comment.author}
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                              {new Date(comment.createdAt).toLocaleString()}
                            </Typography>
                          </Box>
                          <Typography variant="body2">
                            {comment.content}
                          </Typography>
                        </Paper>
                      ))
                    )}
                  </Box>

                  {/* Add Comment */}
                  <Box sx={{ display: 'flex', gap: 1 }}>
                    <TextField
                      fullWidth
                      multiline
                      rows={2}
                      placeholder={language === 'hi' ? 'टिप्पणी या अपडेट जोड़ें...' : 'Add comment or update...'}
                      value={newComment}
                      onChange={(e) => setNewComment(e.target.value)}
                      size="small"
                    />
                    <Button
                      variant="contained"
                      onClick={() => {
                        // Add comment logic
                        setNewComment('');
                      }}
                      disabled={!newComment.trim()}
                      sx={{ minWidth: 'auto', px: 2 }}
                    >
                      <Send />
                    </Button>
                  </Box>
                </Grid>

                {/* Sidebar Info */}
                <Grid item xs={12} md={4}>
                  <Typography variant="h6" gutterBottom>
                    {language === 'hi' ? 'टिकट मेटाडेटा' : 'Ticket Metadata'}
                  </Typography>
                  
                  <Paper sx={{ p: 2 }}>
                    <Box sx={{ mb: 2 }}>
                      <Typography variant="body2" color="text.secondary">
                        {language === 'hi' ? 'स्रोत:' : 'Source:'}
                      </Typography>
                      <Chip label={selectedTicket.source} size="small" color="info" />
                    </Box>

                    <Box sx={{ mb: 2 }}>
                      <Typography variant="body2" color="text.secondary">
                        {language === 'hi' ? 'निर्माण दिनांक:' : 'Created Date:'}
                      </Typography>
                      <Typography variant="body2" fontWeight="medium">
                        {new Date(selectedTicket.createdAt).toLocaleString(language === 'hi' ? 'hi-IN' : 'en-IN')}
                      </Typography>
                    </Box>

                    <Box sx={{ mb: 2 }}>
                      <Typography variant="body2" color="text.secondary">
                        {language === 'hi' ? 'अनुमानित समाधान:' : 'Estimated Resolution:'}
                      </Typography>
                      <Typography variant="body2" fontWeight="medium" color="info.main">
                        {selectedTicket.estimatedResolution}
                      </Typography>
                    </Box>

                    <Box sx={{ mb: 2 }}>
                      <Typography variant="body2" color="text.secondary">
                        {language === 'hi' ? 'सौंपा गया:' : 'Assigned To:'}
                      </Typography>
                      {selectedTicket.assignedTo ? (
                        <Typography variant="body2" fontWeight="medium">
                          {selectedTicket.assignedTo.name}
                        </Typography>
                      ) : (
                        <Button
                          size="small"
                          variant="outlined"
                          startIcon={<PersonAdd />}
                          onClick={() => handleAssignTicket(selectedTicket)}
                        >
                          {language === 'hi' ? 'सौंपें' : 'Assign'}
                        </Button>
                      )}
                    </Box>

                    {selectedTicket.resolution && (
                      <Box sx={{ p: 2, bgcolor: 'success.50', borderRadius: 2 }}>
                        <Typography variant="subtitle2" color="success.dark" gutterBottom>
                          ✅ {language === 'hi' ? 'समाधान:' : 'Resolution:'}
                        </Typography>
                        <Typography variant="body2">
                          {selectedTicket.resolution.content}
                        </Typography>
                        {selectedTicket.resolution.satisfactionRating && (
                          <Box sx={{ mt: 1 }}>
                            <Typography variant="caption">
                              {language === 'hi' ? 'रेटिंग:' : 'Rating:'} {selectedTicket.resolution.satisfactionRating}/5 ⭐
                            </Typography>
                          </Box>
                        )}
                      </Box>
                    )}
                  </Paper>
                </Grid>
              </Grid>
            </DialogContent>
            
            <DialogActions sx={{ p: 3 }}>
              <Button onClick={() => setDetailDialogOpen(false)}>
                {language === 'hi' ? 'बंद करें' : 'Close'}
              </Button>
              {selectedTicket.status === 'open' && (
                <Button variant="contained" color="warning">
                  {language === 'hi' ? 'प्रगति में चिह्नित करें' : 'Mark In Progress'}
                </Button>
              )}
              {selectedTicket.status === 'in_progress' && (
                <Button variant="contained" color="success">
                  {language === 'hi' ? 'हल के रूप में चिह्नित करें' : 'Mark as Resolved'}
                </Button>
              )}
            </DialogActions>
          </>
        )}
      </Dialog>

      {/* Assignment Dialog */}
      <Dialog open={assignDialogOpen} onClose={() => setAssignDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>
          {language === 'hi' ? 'टिकट सौंपें' : 'Assign Ticket'}
        </DialogTitle>
        <DialogContent>
          <FormControl fullWidth sx={{ mt: 2 }}>
            <InputLabel>{language === 'hi' ? 'तकनीशियन चुनें' : 'Select Technician'}</InputLabel>
            <Select
              value={assigneeId}
              onChange={(e) => setAssigneeId(e.target.value)}
              label={language === 'hi' ? 'तकनीशियन चुनें' : 'Select Technician'}
            >
              {availableAssignees.map((assignee) => (
                <MenuItem key={assignee.id} value={assignee.id}>
                  <Box>
                    <Typography variant="body2" fontWeight="medium">
                      {assignee.name}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {assignee.team} • {assignee.role}
                    </Typography>
                  </Box>
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setAssignDialogOpen(false)}>
            {language === 'hi' ? 'रद्द करें' : 'Cancel'}
          </Button>
          <Button variant="contained" onClick={handleAssignSubmit} disabled={!assigneeId}>
            {language === 'hi' ? 'सौंपें' : 'Assign'}
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default TicketsComplete;