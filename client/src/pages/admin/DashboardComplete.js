import React, { useState, useEffect } from 'react';
import {
  Container,
  Grid,
  Card,
  CardContent,
  Typography,
  Box,
  Paper,
  LinearProgress,
  Chip,
  Avatar,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Button,
  IconButton,
  Tooltip,
  Alert,
  Tabs,
  Tab,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
  Divider
} from '@mui/material';
import {
  Assignment,
  People,
  TrendingUp,
  Warning,
  CheckCircle,
  Schedule,
  Person,
  Group,
  Speed,
  AccessTime,
  Assessment,
  Notifications,
  Security,
  Settings,
  Download,
  Refresh,
  FilterList,
  EventNote,
  Timer
} from '@mui/icons-material';
import { 
  LineChart, 
  Line, 
  AreaChart, 
  Area, 
  BarChart, 
  Bar, 
  PieChart, 
  Pie, 
  Cell, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip as RechartsTooltip, 
  Legend, 
  ResponsiveContainer 
} from 'recharts';
import { useLanguage } from '../../contexts/LanguageContext';
import { useAuth } from '../../contexts/AuthContext';

const DashboardComplete = () => {
  const { language } = useLanguage();
  const { user } = useAuth();
  const [selectedPeriod, setSelectedPeriod] = useState('7d');
  const [loading, setLoading] = useState(false);

  // Comprehensive mock data
  const dashboardStats = {
    tickets: {
      total: 1247,
      open: 23,
      inProgress: 45,
      resolved: 156,
      closed: 98,
      cancelled: 8,
      avgResolutionTime: 4.2,
      slaCompliance: 94.5,
      criticalTickets: 3
    },
    users: {
      total: 2847,
      active: 2234,
      employees: 2456,
      technicians: 42,
      managers: 28,
      admins: 8,
      newThisMonth: 34
    },
    teams: {
      total: 12,
      active: 11,
      avgWorkload: 8.3,
      topPerformer: 'Network Support Team'
    },
    performance: {
      responseTime: 2.1,
      firstCallResolution: 78.5,
      customerSatisfaction: 4.6,
      knowledgeBaseUsage: 65.2
    }
  };

  // Chart data
  const ticketTrendData = [
    { name: language === 'hi' ? 'सोम' : 'Mon', created: 24, resolved: 18 },
    { name: language === 'hi' ? 'मंगल' : 'Tue', created: 18, resolved: 22 },
    { name: language === 'hi' ? 'बुध' : 'Wed', created: 32, resolved: 28 },
    { name: language === 'hi' ? 'गुरु' : 'Thu', created: 28, resolved: 25 },
    { name: language === 'hi' ? 'शुक्र' : 'Fri', created: 35, resolved: 30 },
    { name: language === 'hi' ? 'शनि' : 'Sat', created: 12, resolved: 15 },
    { name: language === 'hi' ? 'रवि' : 'Sun', created: 8, resolved: 12 }
  ];

  const categoryData = [
    { name: language === 'hi' ? 'हार्डवेयर' : 'Hardware', value: 234, color: '#1976d2' },
    { name: language === 'hi' ? 'सॉफ्टवेयर' : 'Software', value: 198, color: '#f57c00' },
    { name: language === 'hi' ? 'नेटवर्क' : 'Network', value: 167, color: '#388e3c' },
    { name: language === 'hi' ? 'ईमेल' : 'Email', value: 145, color: '#7b1fa2' },
    { name: language === 'hi' ? 'अन्य' : 'Other', value: 89, color: '#d32f2f' }
  ];

  const recentTickets = [
    {
      id: 'PG20241201008',
      title: language === 'hi' ? 'सर्वर कनेक्शन समस्या - गंभीर' : 'Server Connection Issue - Critical',
      user: 'राज कुमार',
      department: 'Operations',
      priority: 'critical',
      status: 'open',
      createdAt: '2024-12-01T14:30:00Z',
      assignedTo: null
    },
    {
      id: 'PG20241201007',
      title: language === 'hi' ? 'ईमेल कॉन्फ़िगरेशन सहायता' : 'Email Configuration Help',
      user: 'प्रिया शर्मा',
      department: 'Finance',
      priority: 'medium',
      status: 'in_progress',
      createdAt: '2024-12-01T13:15:00Z',
      assignedTo: 'अमित सिंह'
    },
    {
      id: 'PG20241201006',
      title: language === 'hi' ? 'प्रिंटर ड्राइवर इंस्टॉलेशन' : 'Printer Driver Installation',
      user: 'सुनील कुमार',
      department: 'HR',
      priority: 'low',
      status: 'resolved',
      createdAt: '2024-12-01T11:45:00Z',
      assignedTo: 'राहुल वर्मा'
    }
  ];

  const teamPerformance = [
    { 
      name: 'Hardware Support', 
      resolved: 45, 
      total: 52, 
      rate: 86.5,
      avgTime: 3.2,
      satisfaction: 4.5,
      lead: 'राहुल वर्मा'
    },
    { 
      name: 'Software Support', 
      resolved: 38, 
      total: 41, 
      rate: 92.7,
      avgTime: 2.8,
      satisfaction: 4.7,
      lead: 'प्रीति पटेल'
    },
    { 
      name: 'Network Support', 
      resolved: 29, 
      total: 35, 
      rate: 82.9,
      avgTime: 4.1,
      satisfaction: 4.3,
      lead: 'अमित सिंह'
    },
    { 
      name: 'Email Support', 
      resolved: 22, 
      total: 25, 
      rate: 88.0,
      avgTime: 1.5,
      satisfaction: 4.8,
      lead: 'सुनीता राय'
    }
  ];

  const StatCard = ({ title, value, icon, color = 'primary', subtitle, trend, onClick }) => (
    <Card 
      sx={{ 
        cursor: onClick ? 'pointer' : 'default',
        transition: 'all 0.2s',
        '&:hover': onClick ? { transform: 'translateY(-2px)', boxShadow: 4 } : {}
      }}
      onClick={onClick}
    >
      <CardContent>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Box>
            <Typography variant="h3" color={color} fontWeight="bold">
              {typeof value === 'number' ? value.toLocaleString() : value}
            </Typography>
            <Typography variant="body2" color="text.secondary" fontWeight="medium">
              {title}
            </Typography>
            {subtitle && (
              <Typography variant="caption" color="text.secondary">
                {subtitle}
              </Typography>
            )}
            {trend && (
              <Box sx={{ display: 'flex', alignItems: 'center', mt: 1 }}>
                <TrendingUp 
                  fontSize="small" 
                  color={trend > 0 ? 'success' : 'error'} 
                  sx={{ transform: trend < 0 ? 'rotate(180deg)' : 'none' }}
                />
                <Typography variant="caption" color={trend > 0 ? 'success.main' : 'error.main'} sx={{ ml: 0.5 }}>
                  {Math.abs(trend)}% {language === 'hi' ? 'इस सप्ताह' : 'this week'}
                </Typography>
              </Box>
            )}
          </Box>
          <Avatar sx={{ bgcolor: `${color}.main`, width: 56, height: 56 }}>
            {icon}
          </Avatar>
        </Box>
      </CardContent>
    </Card>
  );

  return (
    <Container maxWidth="xl" sx={{ py: 3 }}>
      {/* Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
        <Box>
          <Typography variant="h4" gutterBottom fontWeight="bold" color="primary">
            {language === 'hi' ? 'प्रशासन डैशबोर्ड' : 'Admin Dashboard'}
          </Typography>
          <Typography variant="body1" color="text.secondary">
            {language === 'hi' 
              ? 'POWERGRID स्मार्ट हेल्पडेस्क सिस्टम अवलोकन'
              : 'POWERGRID Smart Helpdesk System Overview'}
          </Typography>
        </Box>
        
        <Box sx={{ display: 'flex', gap: 2 }}>
          <FormControl size="small" sx={{ minWidth: 120 }}>
            <InputLabel>{language === 'hi' ? 'अवधि' : 'Period'}</InputLabel>
            <Select
              value={selectedPeriod}
              onChange={(e) => setSelectedPeriod(e.target.value)}
              label={language === 'hi' ? 'अवधि' : 'Period'}
            >
              <MenuItem value="24h">{language === 'hi' ? '24 घंटे' : '24 Hours'}</MenuItem>
              <MenuItem value="7d">{language === 'hi' ? '7 दिन' : '7 Days'}</MenuItem>
              <MenuItem value="30d">{language === 'hi' ? '30 दिन' : '30 Days'}</MenuItem>
              <MenuItem value="90d">{language === 'hi' ? '90 दिन' : '90 Days'}</MenuItem>
            </Select>
          </FormControl>
          
          <Button
            variant="outlined"
            startIcon={<Refresh />}
            onClick={() => setLoading(true)}
          >
            {language === 'hi' ? 'रिफ्रेश' : 'Refresh'}
          </Button>
          
          <Button
            variant="contained"
            startIcon={<Download />}
            color="secondary"
          >
            {language === 'hi' ? 'रिपोर्ट' : 'Export'}
          </Button>
        </Box>
      </Box>

      {/* System Health Alert */}
      <Alert 
        severity="success" 
        sx={{ mb: 3 }}
        action={
          <Button color="inherit" size="small">
            {language === 'hi' ? 'विवरण' : 'Details'}
          </Button>
        }
      >
        <Typography variant="body2">
          🟢 {language === 'hi' 
            ? 'सिस्टम स्वस्थ है - सभी सेवाएं चालू • अंतिम अपडेट: 2 मिनट पहले'
            : 'System Healthy - All services operational • Last updated: 2 minutes ago'}
        </Typography>
      </Alert>

      {/* Key Metrics Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title={language === 'hi' ? 'कुल टिकट' : 'Total Tickets'}
            value={dashboardStats.tickets.total}
            icon={<Assignment />}
            color="primary"
            subtitle={language === 'hi' ? 'पिछले 30 दिन' : 'Last 30 days'}
            trend={12}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title={language === 'hi' ? 'खुले टिकट' : 'Open Tickets'}
            value={dashboardStats.tickets.open}
            icon={<Warning />}
            color="error"
            subtitle={language === 'hi' ? 'तत्काल ध्यान चाहिए' : 'Need attention'}
            trend={-15}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title={language === 'hi' ? 'औसत समाधान समय' : 'Avg Resolution Time'}
            value={`${dashboardStats.tickets.avgResolutionTime}h`}
            icon={<AccessTime />}
            color="info"
            subtitle={language === 'hi' ? 'SLA: 6 घंटे' : 'SLA: 6 hours'}
            trend={8}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title={language === 'hi' ? 'SLA अनुपालन' : 'SLA Compliance'}
            value={`${dashboardStats.tickets.slaCompliance}%`}
            icon={<Speed />}
            color="success"
            subtitle={language === 'hi' ? 'लक्ष्य: 95%' : 'Target: 95%'}
            trend={3}
          />
        </Grid>
      </Grid>

      <Grid container spacing={3}>
        {/* Ticket Trends Chart */}
        <Grid item xs={12} lg={8}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                <Typography variant="h6" color="primary" fontWeight="bold">
                  {language === 'hi' ? 'टिकट रुझान विश्लेषण' : 'Ticket Trend Analysis'}
                </Typography>
                <Chip 
                  label={language === 'hi' ? 'पिछले 7 दिन' : 'Last 7 days'} 
                  color="info" 
                  size="small" 
                />
              </Box>
              
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={ticketTrendData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis 
                    dataKey="name" 
                    tick={{ fontSize: 12 }}
                    axisLine={{ stroke: '#e0e0e0' }}
                  />
                  <YAxis 
                    tick={{ fontSize: 12 }}
                    axisLine={{ stroke: '#e0e0e0' }}
                  />
                  <RechartsTooltip 
                    contentStyle={{ 
                      backgroundColor: '#fff', 
                      border: '1px solid #e0e0e0',
                      borderRadius: '8px',
                      boxShadow: '0 4px 8px rgba(0,0,0,0.1)'
                    }}
                  />
                  <Legend />
                  <Area
                    type="monotone"
                    dataKey="created"
                    stackId="1"
                    stroke="#1976d2"
                    fill="#1976d2"
                    fillOpacity={0.3}
                    name={language === 'hi' ? 'बनाए गए' : 'Created'}
                  />
                  <Area
                    type="monotone"
                    dataKey="resolved"
                    stackId="2"
                    stroke="#4caf50"
                    fill="#4caf50"
                    fillOpacity={0.3}
                    name={language === 'hi' ? 'हल किए गए' : 'Resolved'}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>

        {/* Category Distribution */}
        <Grid item xs={12} lg={4}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Typography variant="h6" color="primary" fontWeight="bold" gutterBottom>
                {language === 'hi' ? 'श्रेणी वितरण' : 'Category Distribution'}
              </Typography>
              
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={categoryData}
                    cx="50%"
                    cy="50%"
                    outerRadius={80}
                    dataKey="value"
                    label={({name, percent}) => `${name} ${(percent * 100).toFixed(0)}%`}
                    labelLine={false}
                  >
                    {categoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <RechartsTooltip />
                </PieChart>
              </ResponsiveContainer>
              
              <Box sx={{ mt: 2 }}>
                {categoryData.map((item) => (
                  <Box key={item.name} sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', py: 0.5 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Box sx={{ width: 12, height: 12, borderRadius: '50%', bgcolor: item.color }} />
                      <Typography variant="body2">{item.name}</Typography>
                    </Box>
                    <Typography variant="body2" fontWeight="bold">{item.value}</Typography>
                  </Box>
                ))}
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Team Performance */}
        <Grid item xs={12} lg={6}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Typography variant="h6" color="primary" fontWeight="bold" gutterBottom>
                {language === 'hi' ? 'टीम प्रदर्शन मैट्रिक्स' : 'Team Performance Metrics'}
              </Typography>
              
              <TableContainer component={Paper} variant="outlined" sx={{ maxHeight: 300 }}>
                <Table size="small" stickyHeader>
                  <TableHead>
                    <TableRow>
                      <TableCell><strong>{language === 'hi' ? 'टीम' : 'Team'}</strong></TableCell>
                      <TableCell align="center"><strong>{language === 'hi' ? 'दर' : 'Rate'}</strong></TableCell>
                      <TableCell align="center"><strong>{language === 'hi' ? 'समय' : 'Time'}</strong></TableCell>
                      <TableCell align="center"><strong>{language === 'hi' ? 'रेटिंग' : 'Rating'}</strong></TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {teamPerformance.map((team) => (
                      <TableRow key={team.name} hover>
                        <TableCell>
                          <Box>
                            <Typography variant="body2" fontWeight="medium">
                              {team.name}
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                              {language === 'hi' ? 'लीड:' : 'Lead:'} {team.lead}
                            </Typography>
                          </Box>
                        </TableCell>
                        <TableCell align="center">
                          <Box>
                            <Typography variant="body2" fontWeight="bold" color={team.rate >= 90 ? 'success.main' : team.rate >= 80 ? 'warning.main' : 'error.main'}>
                              {team.rate}%
                            </Typography>
                            <LinearProgress
                              variant="determinate"
                              value={team.rate}
                              sx={{
                                height: 4,
                                borderRadius: 2,
                                backgroundColor: 'grey.200',
                                '& .MuiLinearProgress-bar': {
                                  backgroundColor: team.rate >= 90 ? '#4caf50' : team.rate >= 80 ? '#ff9800' : '#f44336'
                                }
                              }}
                            />
                          </Box>
                        </TableCell>
                        <TableCell align="center">
                          <Typography variant="body2" fontWeight="medium">
                            {team.avgTime}h
                          </Typography>
                        </TableCell>
                        <TableCell align="center">
                          <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 0.5 }}>
                            <Typography variant="body2" fontWeight="bold">
                              {team.satisfaction}
                            </Typography>
                            <CheckCircle fontSize="small" color="warning" />
                          </Box>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </CardContent>
          </Card>
        </Grid>

        {/* Recent Activity */}
        <Grid item xs={12} lg={6}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                <Typography variant="h6" color="primary" fontWeight="bold">
                  {language === 'hi' ? 'हाल की गतिविधि' : 'Recent Activity'}
                </Typography>
                <Button size="small" color="primary">
                  {language === 'hi' ? 'सभी देखें' : 'View All'}
                </Button>
              </Box>
              
              <List sx={{ maxHeight: 300, overflow: 'auto' }}>
                {recentTickets.map((ticket) => (
                  <ListItem key={ticket.id} sx={{ px: 0, py: 1 }}>
                    <ListItemAvatar>
                      <Avatar 
                        sx={{ 
                          bgcolor: ticket.priority === 'critical' ? 'error.main' : 
                                 ticket.priority === 'high' ? 'warning.main' : 'primary.main',
                          width: 40, 
                          height: 40 
                        }}
                      >
                        <Assignment fontSize="small" />
                      </Avatar>
                    </ListItemAvatar>
                    <ListItemText
                      primary={
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
                          <Typography variant="body2" fontWeight="medium" noWrap sx={{ maxWidth: 200 }}>
                            {ticket.title}
                          </Typography>
                          <Chip
                            size="small"
                            label={ticket.priority}
                            color={ticket.priority === 'critical' ? 'error' : 
                                  ticket.priority === 'high' ? 'warning' : 'default'}
                            sx={{ fontSize: '0.7rem', height: 18 }}
                          />
                        </Box>
                      }
                      secondary={
                        <Box>
                          <Typography variant="caption" color="text.secondary">
                            {language === 'hi' ? 'उपयोगकर्ता:' : 'User:'} {ticket.user} • {ticket.department}
                          </Typography>
                          <br />
                          <Typography variant="caption" color="text.secondary">
                            {ticket.id} • {new Date(ticket.createdAt).toLocaleString(language === 'hi' ? 'hi-IN' : 'en-IN')}
                          </Typography>
                          {ticket.assignedTo && (
                            <>
                              <br />
                              <Typography variant="caption" color="success.main">
                                {language === 'hi' ? 'सौंपा गया:' : 'Assigned:'} {ticket.assignedTo}
                              </Typography>
                            </>
                          )}
                        </Box>
                      }
                    />
                  </ListItem>
                ))}
              </List>
            </CardContent>
          </Card>
        </Grid>

        {/* Quick Actions & System Status */}
        <Grid item xs={12}>
          <Grid container spacing={3}>
            {/* Critical Alerts */}
            <Grid item xs={12} md={6}>
              <Card sx={{ bgcolor: 'error.50', border: 1, borderColor: 'error.200' }}>
                <CardContent>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                    <Avatar sx={{ bgcolor: 'error.main' }}>
                      <Warning />
                    </Avatar>
                    <Typography variant="h6" color="error.dark" fontWeight="bold">
                      {language === 'hi' ? 'गंभीर अलर्ट' : 'Critical Alerts'}
                    </Typography>
                    <Chip label={dashboardStats.tickets.criticalTickets} color="error" size="small" />
                  </Box>
                  
                  <Typography variant="body2" sx={{ mb: 2 }}>
                    {language === 'hi' 
                      ? '3 गंभीर टिकट तत्काल ध्यान देने की आवश्यकता है।'
                      : '3 critical tickets require immediate attention.'}
                  </Typography>
                  
                  <Button variant="contained" color="error" size="small" fullWidth>
                    {language === 'hi' ? 'गंभीर टिकट देखें' : 'View Critical Tickets'}
                  </Button>
                </CardContent>
              </Card>
            </Grid>

            {/* System Performance */}
            <Grid item xs={12} md={6}>
              <Card>
                <CardContent>
                  <Typography variant="h6" color="primary" fontWeight="bold" gutterBottom>
                    {language === 'hi' ? 'सिस्टम प्रदर्शन' : 'System Performance'}
                  </Typography>
                  
                  <Grid container spacing={2}>
                    <Grid item xs={6}>
                      <Box sx={{ textAlign: 'center', p: 2, bgcolor: 'success.50', borderRadius: 2 }}>
                        <Typography variant="h5" color="success.main" fontWeight="bold">
                          99.8%
                        </Typography>
                        <Typography variant="caption">
                          {language === 'hi' ? 'अपटाइम' : 'Uptime'}
                        </Typography>
                      </Box>
                    </Grid>
                    <Grid item xs={6}>
                      <Box sx={{ textAlign: 'center', p: 2, bgcolor: 'info.50', borderRadius: 2 }}>
                        <Typography variant="h5" color="info.main" fontWeight="bold">
                          {dashboardStats.performance.customerSatisfaction}
                        </Typography>
                        <Typography variant="caption">
                          {language === 'hi' ? 'संतुष्टि स्कोर' : 'Satisfaction'}
                        </Typography>
                      </Box>
                    </Grid>
                  </Grid>

                  <Box sx={{ mt: 3 }}>
                    <Typography variant="body2" gutterBottom>
                      {language === 'hi' ? 'API प्रतिक्रिया समय:' : 'API Response Time:'}
                    </Typography>
                    <LinearProgress 
                      variant="determinate" 
                      value={85} 
                      color="success"
                      sx={{ height: 8, borderRadius: 4 }}
                    />
                    <Typography variant="caption" color="text.secondary">
                      156ms avg ({language === 'hi' ? 'उत्कृष्ट' : 'Excellent'})
                    </Typography>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </Grid>

        {/* Top Issues This Week */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" color="primary" fontWeight="bold" gutterBottom>
                {language === 'hi' ? 'इस सप्ताह के मुख्य मुद्दे' : 'Top Issues This Week'}
              </Typography>
              
              <List dense>
                {[
                  { issue: language === 'hi' ? 'VPN कनेक्शन समस्याएं' : 'VPN connection issues', count: 12, trend: '+3' },
                  { issue: language === 'hi' ? 'पासवर्ड रीसेट अनुरोध' : 'Password reset requests', count: 8, trend: '-2' },
                  { issue: language === 'hi' ? 'ईमेल कॉन्फ़िगरेशन' : 'Email configuration', count: 6, trend: '+1' },
                  { issue: language === 'hi' ? 'सॉफ्टवेयर इंस्टॉलेशन' : 'Software installation', count: 4, trend: '0' }
                ].map((item, index) => (
                  <ListItem key={index} sx={{ px: 0 }}>
                    <ListItemText
                      primary={
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <Typography variant="body2">{item.issue}</Typography>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <Chip label={item.count} size="small" color="primary" />
                            <Typography 
                              variant="caption" 
                              color={item.trend.startsWith('+') ? 'error.main' : item.trend.startsWith('-') ? 'success.main' : 'text.secondary'}
                            >
                              {item.trend}
                            </Typography>
                          </Box>
                        </Box>
                      }
                    />
                  </ListItem>
                ))}
              </List>
            </CardContent>
          </Card>
        </Grid>

        {/* Quick Stats */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" color="primary" fontWeight="bold" gutterBottom>
                {language === 'hi' ? 'त्वरित आंकड़े' : 'Quick Stats'}
              </Typography>
              
              <Grid container spacing={2}>
                <Grid item xs={6}>
                  <Paper sx={{ p: 2, textAlign: 'center', bgcolor: 'info.50' }}>
                    <Typography variant="h4" color="info.main" fontWeight="bold">
                      {dashboardStats.performance.firstCallResolution}%
                    </Typography>
                    <Typography variant="caption">
                      {language === 'hi' ? 'पहली कॉल समाधान' : 'First Call Resolution'}
                    </Typography>
                  </Paper>
                </Grid>
                <Grid item xs={6}>
                  <Paper sx={{ p: 2, textAlign: 'center', bgcolor: 'warning.50' }}>
                    <Typography variant="h4" color="warning.main" fontWeight="bold">
                      {dashboardStats.performance.responseTime}h
                    </Typography>
                    <Typography variant="caption">
                      {language === 'hi' ? 'औसत प्रतिक्रिया' : 'Avg Response'}
                    </Typography>
                  </Paper>
                </Grid>
                <Grid item xs={6}>
                  <Paper sx={{ p: 2, textAlign: 'center', bgcolor: 'success.50' }}>
                    <Typography variant="h4" color="success.main" fontWeight="bold">
                      {dashboardStats.performance.knowledgeBaseUsage}%
                    </Typography>
                    <Typography variant="caption">
                      {language === 'hi' ? 'KB उपयोग' : 'KB Usage'}
                    </Typography>
                  </Paper>
                </Grid>
                <Grid item xs={6}>
                  <Paper sx={{ p: 2, textAlign: 'center', bgcolor: 'secondary.50' }}>
                    <Typography variant="h4" color="secondary.main" fontWeight="bold">
                      24/7
                    </Typography>
                    <Typography variant="caption">
                      {language === 'hi' ? 'AI सहायता' : 'AI Support'}
                    </Typography>
                  </Paper>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Container>
  );
};

export default DashboardComplete;