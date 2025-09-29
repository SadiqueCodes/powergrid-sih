import React, { useState } from 'react';
import {
  Container,
  Typography,
  Card,
  CardContent,
  Grid,
  Box,
  Button,
  Avatar,
  Chip,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  LinearProgress,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Divider,
  Paper,
  IconButton
} from '@mui/material';
import {
  Add,
  Group,
  Person,
  Star,
  Edit,
  Delete,
  TrendingUp,
  Assessment,
  Schedule,
  CheckCircle
} from '@mui/icons-material';
import { useLanguage } from '../../contexts/LanguageContext';

const TeamsComplete = () => {
  const { language } = useLanguage();
  const [createDialogOpen, setCreateDialogOpen] = useState(false);

  const teams = [
    {
      id: '1',
      name: 'Hardware Support Team',
      description: 'Handles hardware issues, computer repairs, and printer support',
      lead: { name: 'राहुल वर्मा', email: 'rahul.verma@powergrid.in' },
      members: [
        { name: 'राहुल वर्मा', role: 'lead', workload: 8 },
        { name: 'अनिल कुमार', role: 'senior', workload: 6 },
        { name: 'रीता सिंह', role: 'member', workload: 4 }
      ],
      categories: ['hardware', 'printer'],
      performance: {
        totalTickets: 156,
        resolvedTickets: 142,
        resolutionRate: 91.0,
        avgResolutionTime: 3.2,
        satisfactionRating: 4.5
      },
      slaTargets: {
        responseTime: { critical: 1, high: 4, medium: 8, low: 24 },
        resolutionTime: { critical: 4, high: 8, medium: 24, low: 72 }
      },
      isActive: true
    },
    {
      id: '2',
      name: 'Software Support Team',
      description: 'Software installations, configurations, and application support',
      lead: { name: 'प्रीति पटेल', email: 'preeti.patel@powergrid.in' },
      members: [
        { name: 'प्रीति पटेल', role: 'lead', workload: 7 },
        { name: 'विकास शर्मा', role: 'senior', workload: 9 },
        { name: 'नीरज गुप्ता', role: 'member', workload: 5 }
      ],
      categories: ['software', 'application_support'],
      performance: {
        totalTickets: 198,
        resolvedTickets: 185,
        resolutionRate: 93.4,
        avgResolutionTime: 2.8,
        satisfactionRating: 4.7
      },
      slaTargets: {
        responseTime: { critical: 1, high: 2, medium: 4, low: 12 },
        resolutionTime: { critical: 2, high: 8, medium: 16, low: 48 }
      },
      isActive: true
    },
    {
      id: '3',
      name: 'Network Support Team',
      description: 'Network connectivity, VPN issues, and infrastructure support',
      lead: { name: 'अमित सिंह', email: 'amit.singh@powergrid.in' },
      members: [
        { name: 'अमित सिंह', role: 'lead', workload: 10 },
        { name: 'सुरेश कुमार', role: 'senior', workload: 8 },
        { name: 'मीरा जोशी', role: 'member', workload: 6 }
      ],
      categories: ['network', 'vpn'],
      performance: {
        totalTickets: 134,
        resolvedTickets: 118,
        resolutionRate: 88.1,
        avgResolutionTime: 4.1,
        satisfactionRating: 4.3
      },
      slaTargets: {
        responseTime: { critical: 0.5, high: 1, medium: 4, low: 12 },
        resolutionTime: { critical: 1, high: 4, medium: 8, low: 24 }
      },
      isActive: true
    }
  ];

  const getWorkloadColor = (workload) => {
    if (workload >= 9) return 'error';
    if (workload >= 7) return 'warning';
    return 'success';
  };

  const getPerformanceColor = (rate) => {
    if (rate >= 90) return 'success';
    if (rate >= 80) return 'warning';
    return 'error';
  };

  return (
    <Container maxWidth="xl" sx={{ py: 3 }}>
      {/* Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Box>
          <Typography variant="h4" gutterBottom fontWeight="bold" color="primary">
            {language === 'hi' ? 'टीम प्रबंधन' : 'Team Management'}
          </Typography>
          <Typography variant="body1" color="text.secondary">
            {language === 'hi' 
              ? 'IT सपोर्ट टीमों का प्रदर्शन और संरचना प्रबंधित करें'
              : 'Manage IT support teams performance and structure'}
          </Typography>
        </Box>
        
        <Button
          variant="contained"
          startIcon={<Add />}
          onClick={() => setCreateDialogOpen(true)}
        >
          {language === 'hi' ? 'नई टीम बनाएं' : 'Create New Team'}
        </Button>
      </Box>

      {/* Teams Grid */}
      <Grid container spacing={3}>
        {teams.map((team) => (
          <Grid item xs={12} lg={4} key={team.id}>
            <Card sx={{ height: '100%', position: 'relative' }}>
              <CardContent>
                {/* Team Header */}
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <Avatar sx={{ bgcolor: 'primary.main', width: 48, height: 48 }}>
                      <Group />
                    </Avatar>
                    <Box>
                      <Typography variant="h6" fontWeight="bold">
                        {team.name}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {team.members.length} {language === 'hi' ? 'सदस्य' : 'members'}
                      </Typography>
                    </Box>
                  </Box>
                  <IconButton size="small">
                    <Edit />
                  </IconButton>
                </Box>

                <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                  {team.description}
                </Typography>

                {/* Categories */}
                <Box sx={{ mb: 2 }}>
                  <Typography variant="subtitle2" gutterBottom>
                    {language === 'hi' ? 'विशेषज्ञता:' : 'Expertise:'}
                  </Typography>
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                    {team.categories.map((category) => (
                      <Chip
                        key={category}
                        label={category}
                        size="small"
                        color="info"
                        variant="outlined"
                      />
                    ))}
                  </Box>
                </Box>

                {/* Performance Metrics */}
                <Box sx={{ mb: 2 }}>
                  <Typography variant="subtitle2" gutterBottom>
                    {language === 'hi' ? 'प्रदर्शन मेट्रिक्स:' : 'Performance Metrics:'}
                  </Typography>
                  
                  <Grid container spacing={2}>
                    <Grid item xs={6}>
                      <Paper sx={{ p: 1, textAlign: 'center', bgcolor: 'success.50' }}>
                        <Typography variant="h6" color="success.main" fontWeight="bold">
                          {team.performance.resolutionRate}%
                        </Typography>
                        <Typography variant="caption">
                          {language === 'hi' ? 'समाधान दर' : 'Resolution Rate'}
                        </Typography>
                      </Paper>
                    </Grid>
                    <Grid item xs={6}>
                      <Paper sx={{ p: 1, textAlign: 'center', bgcolor: 'info.50' }}>
                        <Typography variant="h6" color="info.main" fontWeight="bold">
                          {team.performance.avgResolutionTime}h
                        </Typography>
                        <Typography variant="caption">
                          {language === 'hi' ? 'औसत समय' : 'Avg Time'}
                        </Typography>
                      </Paper>
                    </Grid>
                  </Grid>
                </Box>

                {/* Team Members */}
                <Typography variant="subtitle2" gutterBottom>
                  {language === 'hi' ? 'टीम सदस्य:' : 'Team Members:'}
                </Typography>
                
                <List dense sx={{ maxHeight: 150, overflow: 'auto' }}>
                  {team.members.map((member, index) => (
                    <ListItem key={index} sx={{ px: 0 }}>
                      <ListItemAvatar>
                        <Avatar sx={{ width: 32, height: 32, bgcolor: member.role === 'lead' ? 'warning.main' : 'primary.main' }}>
                          {member.role === 'lead' ? <Star /> : <Person />}
                        </Avatar>
                      </ListItemAvatar>
                      <ListItemText
                        primary={
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <Typography variant="body2" fontWeight="medium">
                              {member.name}
                            </Typography>
                            <Chip
                              label={member.role}
                              size="small"
                              color={member.role === 'lead' ? 'warning' : 'default'}
                              sx={{ fontSize: '0.7rem', height: 18 }}
                            />
                          </Box>
                        }
                        secondary={
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <Typography variant="caption">
                              {language === 'hi' ? 'कार्यभार:' : 'Workload:'}
                            </Typography>
                            <Box sx={{ flex: 1 }}>
                              <LinearProgress
                                variant="determinate"
                                value={(member.workload / 10) * 100}
                                color={getWorkloadColor(member.workload)}
                                sx={{ height: 4, borderRadius: 2 }}
                              />
                            </Box>
                            <Typography variant="caption" color={getWorkloadColor(member.workload) + '.main'}>
                              {member.workload}/10
                            </Typography>
                          </Box>
                        }
                      />
                    </ListItem>
                  ))}
                </List>

                {/* Team Actions */}
                <Divider sx={{ my: 2 }} />
                <Box sx={{ display: 'flex', gap: 1, justifyContent: 'space-between' }}>
                  <Button size="small" startIcon={<Assessment />} variant="outlined">
                    {language === 'hi' ? 'रिपोर्ट' : 'Reports'}
                  </Button>
                  <Button size="small" startIcon={<Person />} variant="outlined">
                    {language === 'hi' ? 'सदस्य' : 'Members'}
                  </Button>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Create Team Dialog */}
      <Dialog open={createDialogOpen} onClose={() => setCreateDialogOpen(false)} maxWidth="md" fullWidth>
        <DialogTitle>
          {language === 'hi' ? 'नई टीम बनाएं' : 'Create New Team'}
        </DialogTitle>
        <DialogContent>
          <Grid container spacing={3} sx={{ mt: 1 }}>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label={language === 'hi' ? 'टीम का नाम *' : 'Team Name *'}
                required
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                multiline
                rows={3}
                label={language === 'hi' ? 'विवरण' : 'Description'}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <FormControl fullWidth>
                <InputLabel>{language === 'hi' ? 'टीम लीड' : 'Team Lead'}</InputLabel>
                <Select>
                  <MenuItem value="amit">अमित सिंह</MenuItem>
                  <MenuItem value="rahul">राहुल वर्मा</MenuItem>
                  <MenuItem value="preeti">प्रीति पटेल</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={6}>
              <FormControl fullWidth>
                <InputLabel>{language === 'hi' ? 'विशेषज्ञता श्रेणी' : 'Expertise Categories'}</InputLabel>
                <Select multiple>
                  <MenuItem value="hardware">Hardware</MenuItem>
                  <MenuItem value="software">Software</MenuItem>
                  <MenuItem value="network">Network</MenuItem>
                  <MenuItem value="email">Email</MenuItem>
                </Select>
              </FormControl>
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setCreateDialogOpen(false)}>
            {language === 'hi' ? 'रद्द करें' : 'Cancel'}
          </Button>
          <Button variant="contained">
            {language === 'hi' ? 'टीम बनाएं' : 'Create Team'}
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

const getWorkloadColor = (workload) => {
  if (workload >= 9) return 'error';
  if (workload >= 7) return 'warning';
  return 'success';
};

export default TeamsComplete;