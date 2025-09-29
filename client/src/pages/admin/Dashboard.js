import React from 'react';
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
  ListItemText
} from '@mui/material';
import {
  Assignment,
  People,
  TrendingUp,
  Warning,
  CheckCircle,
  Schedule,
  Person,
  Group
} from '@mui/icons-material';
import { useLanguage } from '../../contexts/LanguageContext';

const Dashboard = () => {
  const { language } = useLanguage();

  // Mock data
  const stats = {
    totalTickets: 156,
    openTickets: 23,
    inProgressTickets: 18,
    resolvedTickets: 98,
    totalUsers: 450,
    activeUsers: 342,
    teams: 8,
    avgResolutionTime: 4.2
  };

  const recentTickets = [
    {
      id: 'PG20241201005',
      title: language === 'hi' ? 'सर्वर कनेक्शन समस्या' : 'Server Connection Issue',
      user: 'राज कुमार',
      priority: 'high',
      status: 'open',
      createdAt: '2024-12-01T14:30:00Z'
    },
    {
      id: 'PG20241201004',
      title: language === 'hi' ? 'प्रिंटर जाम' : 'Printer Jam',
      user: 'प्रिया शर्मा',
      priority: 'low',
      status: 'in_progress',
      createdAt: '2024-12-01T13:15:00Z'
    }
  ];

  const teamPerformance = [
    { name: 'Hardware Support', resolved: 45, total: 52, rate: 86.5 },
    { name: 'Software Support', resolved: 38, total: 41, rate: 92.7 },
    { name: 'Network Support', resolved: 29, total: 35, rate: 82.9 }
  ];

  const StatCard = ({ title, value, icon, color = 'primary', subtitle }) => (
    <Card>
      <CardContent>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Box>
            <Typography variant="h4" color={color} fontWeight="bold">
              {value}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {title}
            </Typography>
            {subtitle && (
              <Typography variant="caption" color="text.secondary">
                {subtitle}
              </Typography>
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
      <Typography variant="h4" gutterBottom fontWeight="bold" color="primary">
        {language === 'hi' ? 'प्रशासन डैशबोर्ड' : 'Admin Dashboard'}
      </Typography>

      {/* Stats Overview */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title={language === 'hi' ? 'कुल टिकट' : 'Total Tickets'}
            value={stats.totalTickets}
            icon={<Assignment />}
            color="primary"
            subtitle={language === 'hi' ? 'इस महीने' : 'This month'}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title={language === 'hi' ? 'खुले टिकट' : 'Open Tickets'}
            value={stats.openTickets}
            icon={<Warning />}
            color="error"
            subtitle={language === 'hi' ? 'तत्काल ध्यान चाहिए' : 'Need attention'}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title={language === 'hi' ? 'सक्रिय उपयोगकर्ता' : 'Active Users'}
            value={stats.activeUsers}
            icon={<People />}
            color="success"
            subtitle={`${stats.totalUsers} ${language === 'hi' ? 'में से' : 'total'}`}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title={language === 'hi' ? 'औसत समाधान समय' : 'Avg Resolution Time'}
            value={`${stats.avgResolutionTime}h`}
            icon={<Schedule />}
            color="info"
            subtitle={language === 'hi' ? 'पिछला सप्ताह' : 'Last week'}
          />
        </Grid>
      </Grid>

      <Grid container spacing={3}>
        {/* Ticket Status Chart */}
        <Grid item xs={12} md={8}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Typography variant="h6" gutterBottom color="primary">
                {language === 'hi' ? 'टिकट स्थिति वितरण' : 'Ticket Status Distribution'}
              </Typography>
              
              <Grid container spacing={2} sx={{ mb: 3 }}>
                <Grid item xs={3}>
                  <Paper sx={{ p: 2, textAlign: 'center', bgcolor: 'error.50' }}>
                    <Typography variant="h5" color="error.main">{stats.openTickets}</Typography>
                    <Typography variant="caption">{language === 'hi' ? 'खुला' : 'Open'}</Typography>
                  </Paper>
                </Grid>
                <Grid item xs={3}>
                  <Paper sx={{ p: 2, textAlign: 'center', bgcolor: 'warning.50' }}>
                    <Typography variant="h5" color="warning.main">{stats.inProgressTickets}</Typography>
                    <Typography variant="caption">{language === 'hi' ? 'प्रगति में' : 'In Progress'}</Typography>
                  </Paper>
                </Grid>
                <Grid item xs={3}>
                  <Paper sx={{ p: 2, textAlign: 'center', bgcolor: 'success.50' }}>
                    <Typography variant="h5" color="success.main">{stats.resolvedTickets}</Typography>
                    <Typography variant="caption">{language === 'hi' ? 'हल हो गया' : 'Resolved'}</Typography>
                  </Paper>
                </Grid>
                <Grid item xs={3}>
                  <Paper sx={{ p: 2, textAlign: 'center', bgcolor: 'info.50' }}>
                    <Typography variant="h5" color="info.main">17</Typography>
                    <Typography variant="caption">{language === 'hi' ? 'बंद' : 'Closed'}</Typography>
                  </Paper>
                </Grid>
              </Grid>

              {/* Team Performance */}
              <Typography variant="h6" gutterBottom color="primary" sx={{ mt: 3 }}>
                {language === 'hi' ? 'टीम प्रदर्शन' : 'Team Performance'}
              </Typography>
              
              {teamPerformance.map((team) => (
                <Box key={team.name} sx={{ mb: 2 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                    <Typography variant="body2" fontWeight="medium">
                      {team.name}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {team.resolved}/{team.total} ({team.rate}%)
                    </Typography>
                  </Box>
                  <LinearProgress
                    variant="determinate"
                    value={team.rate}
                    sx={{
                      height: 8,
                      borderRadius: 4,
                      backgroundColor: 'grey.200',
                      '& .MuiLinearProgress-bar': {
                        backgroundColor: team.rate >= 90 ? 'success.main' : team.rate >= 80 ? 'warning.main' : 'error.main'
                      }
                    }}
                  />
                </Box>
              ))}
            </CardContent>
          </Card>
        </Grid>

        {/* Recent Activity */}
        <Grid item xs={12} md={4}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Typography variant="h6" gutterBottom color="primary">
                {language === 'hi' ? 'हाल की गतिविधि' : 'Recent Activity'}
              </Typography>
              
              <List>
                {recentTickets.map((ticket) => (
                  <ListItem key={ticket.id} sx={{ px: 0 }}>
                    <ListItemAvatar>
                      <Avatar sx={{ bgcolor: 'primary.main', width: 40, height: 40 }}>
                        <Assignment fontSize="small" />
                      </Avatar>
                    </ListItemAvatar>
                    <ListItemText
                      primary={
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <Typography variant="body2" fontWeight="medium" noWrap>
                            {ticket.title}
                          </Typography>
                          <Chip
                            size="small"
                            label={ticket.priority}
                            color={ticket.priority === 'high' ? 'error' : 'warning'}
                            sx={{ fontSize: '0.7rem', height: 20 }}
                          />
                        </Box>
                      }
                      secondary={
                        <Box>
                          <Typography variant="caption" color="text.secondary">
                            {language === 'hi' ? 'उपयोगकर्ता:' : 'User:'} {ticket.user}
                          </Typography>
                          <br />
                          <Typography variant="caption" color="text.secondary">
                            {new Date(ticket.createdAt).toLocaleString(language === 'hi' ? 'hi-IN' : 'en-IN')}
                          </Typography>
                        </Box>
                      }
                    />
                  </ListItem>
                ))}
              </List>

              {/* Quick Stats */}
              <Box sx={{ mt: 3, pt: 2, borderTop: 1, borderColor: 'divider' }}>
                <Typography variant="subtitle2" gutterBottom>
                  {language === 'hi' ? 'त्वरित आंकड़े' : 'Quick Stats'}
                </Typography>
                <Grid container spacing={1}>
                  <Grid item xs={6}>
                    <Box sx={{ textAlign: 'center', p: 1, bgcolor: 'grey.50', borderRadius: 1 }}>
                      <Typography variant="h6" color="primary">{stats.teams}</Typography>
                      <Typography variant="caption">{language === 'hi' ? 'टीमें' : 'Teams'}</Typography>
                    </Box>
                  </Grid>
                  <Grid item xs={6}>
                    <Box sx={{ textAlign: 'center', p: 1, bgcolor: 'grey.50', borderRadius: 1 }}>
                      <Typography variant="h6" color="primary">24/7</Typography>
                      <Typography variant="caption">{language === 'hi' ? 'सहायता' : 'Support'}</Typography>
                    </Box>
                  </Grid>
                </Grid>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Container>
  );
};

export default Dashboard;