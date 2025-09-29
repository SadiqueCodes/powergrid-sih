import React, { useState } from 'react';
import {
  Container,
  Typography,
  Card,
  CardContent,
  Grid,
  Box,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Paper,
  Chip,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow
} from '@mui/material';
import {
  Assessment,
  Download,
  TrendingUp,
  Schedule,
  Speed,
  Group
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
  Tooltip, 
  Legend, 
  ResponsiveContainer 
} from 'recharts';
import { useLanguage } from '../../contexts/LanguageContext';

const AnalyticsComplete = () => {
  const { language } = useLanguage();
  const [selectedPeriod, setSelectedPeriod] = useState('30d');

  const performanceData = [
    { month: language === 'hi' ? 'जन' : 'Jan', tickets: 420, resolved: 398, satisfaction: 4.2 },
    { month: language === 'hi' ? 'फर' : 'Feb', tickets: 380, resolved: 365, satisfaction: 4.4 },
    { month: language === 'hi' ? 'मार' : 'Mar', tickets: 450, resolved: 425, satisfaction: 4.3 },
    { month: language === 'hi' ? 'अप्र' : 'Apr', tickets: 390, resolved: 378, satisfaction: 4.6 },
    { month: language === 'hi' ? 'मई' : 'May', tickets: 480, resolved: 465, satisfaction: 4.5 },
    { month: language === 'hi' ? 'जून' : 'Jun', tickets: 420, resolved: 410, satisfaction: 4.7 }
  ];

  const categoryData = [
    { name: language === 'hi' ? 'हार्डवेयर' : 'Hardware', value: 234, color: '#1976d2' },
    { name: language === 'hi' ? 'सॉफ्टवेयर' : 'Software', value: 198, color: '#f57c00' },
    { name: language === 'hi' ? 'नेटवर्क' : 'Network', value: 167, color: '#388e3c' },
    { name: language === 'hi' ? 'सुरक्षा' : 'Security', value: 145, color: '#7b1fa2' },
    { name: language === 'hi' ? 'अन्य' : 'Other', value: 89, color: '#d32f2f' }
  ];

  return (
    <Container maxWidth="xl" sx={{ py: 3 }}>
      {/* Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Box>
          <Typography variant="h4" gutterBottom fontWeight="bold" color="primary">
            {language === 'hi' ? 'विश्लेषण और रिपोर्ट' : 'Analytics & Reports'}
          </Typography>
          <Typography variant="body1" color="text.secondary">
            {language === 'hi' 
              ? 'विस्तृत प्रदर्शन मेट्रिक्स और ट्रेंड विश्लेषण'
              : 'Detailed performance metrics and trend analysis'}
          </Typography>
        </Box>
        
        <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
          <FormControl size="small" sx={{ minWidth: 120 }}>
            <InputLabel>{language === 'hi' ? 'अवधि' : 'Period'}</InputLabel>
            <Select
              value={selectedPeriod}
              onChange={(e) => setSelectedPeriod(e.target.value)}
              label={language === 'hi' ? 'अवधि' : 'Period'}
              sx={{ height: 40 }}
            >
              <MenuItem value="7d">{language === 'hi' ? '7 दिन' : '7 Days'}</MenuItem>
              <MenuItem value="30d">{language === 'hi' ? '30 दिन' : '30 Days'}</MenuItem>
              <MenuItem value="90d">{language === 'hi' ? '90 दिन' : '90 Days'}</MenuItem>
              <MenuItem value="1y">{language === 'hi' ? '1 साल' : '1 Year'}</MenuItem>
            </Select>
          </FormControl>
          
          <Button
            variant="contained"
            startIcon={<Download />}
            color="secondary"
            sx={{ height: 40, minWidth: 120 }}
          >
            {language === 'hi' ? 'रिपोर्ट डाउनलोड' : 'Export Report'}
          </Button>
        </Box>
      </Box>

      <Grid container spacing={3}>
        {/* Ticket Volume Trends */}
        <Grid item xs={12} lg={8}>
          <Card>
            <CardContent>
              <Typography variant="h6" color="primary" fontWeight="bold" gutterBottom>
                {language === 'hi' ? 'टिकट वॉल्यूम ट्रेंड्स' : 'Ticket Volume Trends'}
              </Typography>
              
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={performanceData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Area
                    type="monotone"
                    dataKey="tickets"
                    stackId="1"
                    stroke="#1976d2"
                    fill="#1976d2"
                    fillOpacity={0.6}
                    name={language === 'hi' ? 'कुल टिकट' : 'Total Tickets'}
                  />
                  <Area
                    type="monotone"
                    dataKey="resolved"
                    stackId="2"
                    stroke="#4caf50"
                    fill="#4caf50"
                    fillOpacity={0.8}
                    name={language === 'hi' ? 'हल किए गए' : 'Resolved'}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>

        {/* Category Distribution */}
        <Grid item xs={12} lg={4}>
          <Card>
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
                    label={({name, percent}) => `${name}\n${(percent * 100).toFixed(0)}%`}
                  >
                    {categoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>

        {/* Performance Metrics */}
        <Grid item xs={12}>
          <Card>
            <CardContent>
              <Typography variant="h6" color="primary" fontWeight="bold" gutterBottom>
                {language === 'hi' ? 'मुख्य प्रदर्शन संकेतक (KPIs)' : 'Key Performance Indicators (KPIs)'}
              </Typography>
              
              <Grid container spacing={3}>
                <Grid item xs={6} md={3}>
                  <Paper sx={{ p: 3, textAlign: 'center', bgcolor: 'success.50' }}>
                    <Typography variant="h3" color="success.main" fontWeight="bold">
                      94.5%
                    </Typography>
                    <Typography variant="body2">
                      {language === 'hi' ? 'SLA अनुपालन' : 'SLA Compliance'}
                    </Typography>
                    <Typography variant="caption" color="success.main">
                      ↗ +2.3% {language === 'hi' ? 'इस महीने' : 'this month'}
                    </Typography>
                  </Paper>
                </Grid>
                
                <Grid item xs={6} md={3}>
                  <Paper sx={{ p: 3, textAlign: 'center', bgcolor: 'info.50' }}>
                    <Typography variant="h3" color="info.main" fontWeight="bold">
                      4.6
                    </Typography>
                    <Typography variant="body2">
                      {language === 'hi' ? 'ग्राहक संतुष्टि' : 'Customer Satisfaction'}
                    </Typography>
                    <Typography variant="caption" color="info.main">
                      ⭐ 5.0 {language === 'hi' ? 'में से' : 'out of'}
                    </Typography>
                  </Paper>
                </Grid>
                
                <Grid item xs={6} md={3}>
                  <Paper sx={{ p: 3, textAlign: 'center', bgcolor: 'warning.50' }}>
                    <Typography variant="h3" color="warning.main" fontWeight="bold">
                      3.2h
                    </Typography>
                    <Typography variant="body2">
                      {language === 'hi' ? 'औसत समाधान समय' : 'Avg Resolution Time'}
                    </Typography>
                    <Typography variant="caption" color="warning.main">
                      ↘ -0.8h {language === 'hi' ? 'सुधार' : 'improved'}
                    </Typography>
                  </Paper>
                </Grid>
                
                <Grid item xs={6} md={3}>
                  <Paper sx={{ p: 3, textAlign: 'center', bgcolor: 'secondary.50' }}>
                    <Typography variant="h3" color="secondary.main" fontWeight="bold">
                      78%
                    </Typography>
                    <Typography variant="body2">
                      {language === 'hi' ? 'पहली कॉल समाधान' : 'First Call Resolution'}
                    </Typography>
                    <Typography variant="caption" color="secondary.main">
                      ↗ +5% {language === 'hi' ? 'वृद्धि' : 'increase'}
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

export default AnalyticsComplete;