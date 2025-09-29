import React from 'react';
import {
  Card,
  CardContent,
  Typography,
  Grid,
  Box,
  Chip,
  Avatar,
  LinearProgress,
  Divider,
  Button
} from '@mui/material';
import {
  CloudSync,
  Email,
  Hub,
  CheckCircle,
  Schedule,
  Sync
} from '@mui/icons-material';
import { useLanguage } from '../contexts/LanguageContext';

const UnifiedIngestionDemo = ({ selectedSource, onSourceSelect }) => {
  const { language } = useLanguage();

  const integrationSources = [
    {
      id: 'glpi',
      name: 'GLPI System',
      description: language === 'hi' ? 'मौजूदा GLPI टिकटिंग सिस्टम से आयात' : 'Import from existing GLPI ticketing system',
      status: 'active',
      ticketsIngested: 156,
      lastSync: '2 मिनट पहले',
      icon: '🎫',
      color: '#3b82f6'
    },
    {
      id: 'solman',
      name: 'SAP Solman',
      description: language === 'hi' ? 'SAP सॉल्यूशन मैनेजर से एंटरप्राइज टिकट' : 'Enterprise tickets from SAP Solution Manager',
      status: 'active',
      ticketsIngested: 89,
      lastSync: '5 मिनट पहले',
      icon: '🏢',
      color: '#3b82f6'
    },
    {
      id: 'email',
      name: 'Email Monitoring',
      description: language === 'hi' ? 'helpdesk@powergrid.in पर भेजे गए ईमेल' : 'Emails sent to helpdesk@powergrid.in',
      status: 'active',
      ticketsIngested: 234,
      lastSync: '1 मिनट पहले',
      icon: '📧',
      color: '#3b82f6'
    },
    {
      id: 'web',
      name: 'Web Portal',
      description: language === 'hi' ? 'नया वेब इंटरफेस से सीधे टिकट' : 'Direct tickets from new web interface',
      status: 'active',
      ticketsIngested: 67,
      lastSync: 'रीयल-टाइम',
      icon: '🌐',
      color: '#3b82f6'
    },
    {
      id: 'mobile',
      name: 'Mobile App',
      description: language === 'hi' ? 'मोबाइल एप्लिकेशन से टिकट' : 'Tickets from mobile application',
      status: 'active',
      ticketsIngested: 45,
      lastSync: 'रीयल-टाइम',
      icon: '📱',
      color: '#3b82f6'
    },
    {
      id: 'chat',
      name: 'AI Chatbot',
      description: language === 'hi' ? 'चैटबॉट बातचीत से बनाए गए टिकट' : 'Tickets created from chatbot conversations',
      status: 'active',
      ticketsIngested: 78,
      lastSync: 'रीयल-टाइम',
      icon: '🤖',
      color: '#3b82f6'
    }
  ];

  const totalTickets = integrationSources.reduce((sum, source) => sum + source.ticketsIngested, 0);

  return (
    <Card sx={{ mb: 4, border: '2px solid #e0f2fe', borderRadius: 0 }}>
      <CardContent sx={{ p: 4 }}>

        <Grid container spacing={3}>
          {integrationSources.map((source, index) => (
            <Grid item xs={12} md={6} lg={4} key={index}>
              <Card 
                onClick={() => onSourceSelect(source.id)}
                sx={{ 
                  background: selectedSource === source.id 
                    ? `linear-gradient(135deg, ${source.color}20 0%, ${source.color}08 100%)`
                    : `linear-gradient(135deg, ${source.color}08 0%, #ffffff 100%)`,
                  border: selectedSource === source.id 
                    ? `2px solid ${source.color}`
                    : `1px solid ${source.color}20`,
                  borderRadius: 3,
                  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                  position: 'relative',
                  overflow: 'hidden',
                  cursor: 'pointer',
                  transform: selectedSource === source.id ? 'translateY(-4px) scale(1.02)' : 'none',
                  boxShadow: selectedSource === source.id 
                    ? `0 12px 24px ${source.color}30`
                    : '0 2px 8px rgba(0,0,0,0.1)',
                  '&:hover': {
                    transform: 'translateY(-8px) scale(1.02)',
                    boxShadow: `0 20px 40px ${source.color}20`,
                    borderColor: `${source.color}60`
                  },
                  '&::before': {
                    content: '""',
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    height: selectedSource === source.id ? 6 : 4,
                    background: `linear-gradient(90deg, ${source.color}, ${source.color}dd)`
                  }
                }}>
                <CardContent sx={{ p: 4 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                    <Box sx={{
                      width: 56,
                      height: 56,
                      borderRadius: 3,
                      background: `linear-gradient(135deg, ${source.color}15, ${source.color}08)`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      mr: 3,
                      border: `2px solid ${source.color}20`
                    }}>
                      <Typography sx={{ fontSize: '2rem' }}>
                        {source.icon}
                      </Typography>
                    </Box>
                    <Box sx={{ flex: 1 }}>
                      <Typography variant="h6" fontWeight="bold" sx={{ mb: 0.5 }}>
                        {source.name}
                      </Typography>
                      <Chip 
                        label={source.status === 'active' ? (language === 'hi' ? 'सक्रिय' : 'Live') : 'Offline'}
                        size="small"
                        sx={{
                          backgroundColor: '#f0fdf4',
                          color: '#047857',
                          fontWeight: 600,
                          fontSize: '0.7rem',
                          height: 22,
                          border: '1px solid #bbf7d0'
                        }}
                      />
                    </Box>
                  </Box>
                  
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 3, lineHeight: 1.6 }}>
                    {source.description}
                  </Typography>
                  
                  <Box sx={{ 
                    p: 2, 
                    borderRadius: 2, 
                    backgroundColor: `${source.color}08`,
                    border: `1px solid ${source.color}15`,
                    mb: 2
                  }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <Typography variant="h4" fontWeight="bold" sx={{ color: source.color }}>
                        {source.ticketsIngested.toLocaleString()}
                      </Typography>
                      <Typography variant="caption" color="text.secondary" fontWeight="500">
                        {language === 'hi' ? 'टिकट आयातित' : 'tickets ingested'}
                      </Typography>
                    </Box>
                  </Box>
                  
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

      </CardContent>
    </Card>
  );
};

export default UnifiedIngestionDemo;