import React, { useState } from 'react';
import {
  Container,
  Typography,
  TextField,
  Card,
  CardContent,
  Grid,
  Chip,
  Box,
  InputAdornment,
  List,
  ListItem,
  ListItemText,
  Avatar,
  Divider,
  Button,
  Rating
} from '@mui/material';
import {
  Search,
  Article,
  ThumbUp,
  ThumbDown,
  Visibility,
  TrendingUp
} from '@mui/icons-material';
import { useLanguage } from '../../contexts/LanguageContext';

const Knowledge = () => {
  const { language } = useLanguage();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  // Mock data
  const categories = [
    { id: 'all', label: language === 'hi' ? 'सभी' : 'All', count: 15 },
    { id: 'password_reset', label: language === 'hi' ? 'पासवर्ड रीसेट' : 'Password Reset', count: 3 },
    { id: 'vpn', label: language === 'hi' ? 'VPN' : 'VPN', count: 2 },
    { id: 'email', label: language === 'hi' ? 'ईमेल' : 'Email', count: 4 },
    { id: 'hardware', label: language === 'hi' ? 'हार्डवेयर' : 'Hardware', count: 3 },
    { id: 'software', label: language === 'hi' ? 'सॉफ्टवेयर' : 'Software', count: 3 }
  ];

  const articles = [
    {
      id: 1,
      title: language === 'hi' ? 'अपना पासवर्ड कैसे रीसेट करें' : 'How to Reset Your Password',
      summary: language === 'hi' 
        ? 'POWERGRID खाता पासवर्ड रीसेट करने की चरणबद्ध गाइड'
        : 'Step-by-step guide to reset your POWERGRID account password',
      category: 'password_reset',
      views: 1250,
      helpful: 45,
      notHelpful: 3,
      lastUpdated: '2024-11-15',
      difficulty: 'beginner'
    },
    {
      id: 2,
      title: language === 'hi' ? 'VPN कनेक्शन सेटअप गाइड' : 'VPN Connection Setup Guide',
      summary: language === 'hi'
        ? 'Windows और मोबाइल डिवाइस पर VPN कॉन्फ़िगरेशन'
        : 'VPN configuration for Windows and mobile devices',
      category: 'vpn',
      views: 890,
      helpful: 38,
      notHelpful: 5,
      lastUpdated: '2024-11-20',
      difficulty: 'intermediate'
    },
    {
      id: 3,
      title: language === 'hi' ? 'Outlook ईमेल कॉन्फ़िगरेशन' : 'Outlook Email Configuration',
      summary: language === 'hi'
        ? 'Microsoft Outlook में POWERGRID ईमेल सेटअप'
        : 'Setting up POWERGRID email in Microsoft Outlook',
      category: 'email',
      views: 670,
      helpful: 32,
      notHelpful: 2,
      lastUpdated: '2024-11-10',
      difficulty: 'beginner'
    }
  ];

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'beginner': return 'success';
      case 'intermediate': return 'warning';
      case 'advanced': return 'error';
      default: return 'default';
    }
  };

  const getDifficultyText = (difficulty) => {
    const difficultyMap = {
      'beginner': language === 'hi' ? 'शुरुआती' : 'Beginner',
      'intermediate': language === 'hi' ? 'मध्यम' : 'Intermediate',
      'advanced': language === 'hi' ? 'उन्नत' : 'Advanced'
    };
    return difficultyMap[difficulty] || difficulty;
  };

  const filteredArticles = articles.filter(article => {
    const matchesSearch = article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         article.summary.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || article.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Typography variant="h4" color="primary" fontWeight="bold" gutterBottom>
        {language === 'hi' ? 'नॉलेज बेस' : 'Knowledge Base'}
      </Typography>
      
      <Typography variant="h6" color="text.secondary" gutterBottom sx={{ mb: 3 }}>
        {language === 'hi' 
          ? 'IT समस्याओं का समाधान खोजें और सेल्फ-सर्विस गाइड पढ़ें'
          : 'Find solutions to IT problems and read self-service guides'}
      </Typography>

      {/* Search */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <TextField
            fullWidth
            placeholder={language === 'hi' ? 'लेख खोजें...' : 'Search articles...'}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Search color="action" />
                </InputAdornment>
              ),
            }}
            sx={{ mb: 2 }}
          />
          
          {/* Categories */}
          <Box>
            <Typography variant="subtitle2" gutterBottom>
              {language === 'hi' ? 'श्रेणियां:' : 'Categories:'}
            </Typography>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
              {categories.map((category) => (
                <Chip
                  key={category.id}
                  label={`${category.label} (${category.count})`}
                  onClick={() => setSelectedCategory(category.id)}
                  color={selectedCategory === category.id ? 'primary' : 'default'}
                  variant={selectedCategory === category.id ? 'filled' : 'outlined'}
                  sx={{ cursor: 'pointer' }}
                />
              ))}
            </Box>
          </Box>
        </CardContent>
      </Card>

      <Grid container spacing={3}>
        {/* Popular Articles */}
        <Grid item xs={12} md={8}>
          <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <TrendingUp color="primary" />
            {language === 'hi' ? 'लेख' : 'Articles'}
            <Chip label={filteredArticles.length} size="small" color="primary" />
          </Typography>
          
          {filteredArticles.map((article) => (
            <Card key={article.id} sx={{ mb: 2, '&:hover': { boxShadow: 4 }, cursor: 'pointer' }}>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2 }}>
                  <Avatar sx={{ bgcolor: 'primary.50', color: 'primary.main' }}>
                    <Article />
                  </Avatar>
                  <Box sx={{ flexGrow: 1 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                      <Typography variant="h6" fontWeight="bold">
                        {article.title}
                      </Typography>
                      <Chip
                        size="small"
                        label={getDifficultyText(article.difficulty)}
                        color={getDifficultyColor(article.difficulty)}
                        sx={{ fontSize: '0.75rem' }}
                      />
                    </Box>
                    
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                      {article.summary}
                    </Typography>
                    
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 3, flexWrap: 'wrap' }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                        <Visibility fontSize="small" color="action" />
                        <Typography variant="caption">
                          {article.views} {language === 'hi' ? 'बार देखा गया' : 'views'}
                        </Typography>
                      </Box>
                      
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                          <ThumbUp fontSize="small" color="success" />
                          <Typography variant="caption" color="success.main">
                            {article.helpful}
                          </Typography>
                        </Box>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                          <ThumbDown fontSize="small" color="error" />
                          <Typography variant="caption" color="error.main">
                            {article.notHelpful}
                          </Typography>
                        </Box>
                      </Box>
                      
                      <Typography variant="caption" color="text.secondary">
                        {language === 'hi' ? 'अपडेट:' : 'Updated:'} {new Date(article.lastUpdated).toLocaleDateString(language === 'hi' ? 'hi-IN' : 'en-IN')}
                      </Typography>
                    </Box>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          ))}
          
          {filteredArticles.length === 0 && (
            <Card>
              <CardContent sx={{ textAlign: 'center', py: 4 }}>
                <Article sx={{ fontSize: 64, color: 'text.disabled', mb: 2 }} />
                <Typography variant="h6" color="text.secondary">
                  {language === 'hi' ? 'कोई लेख नहीं मिला' : 'No articles found'}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {language === 'hi' 
                    ? 'अपनी खोज को बदलने का प्रयास करें या किसी अन्य श्रेणी का चयन करें'
                    : 'Try changing your search or selecting a different category'}
                </Typography>
              </CardContent>
            </Card>
          )}
        </Grid>

        {/* Sidebar */}
        <Grid item xs={12} md={4}>
          {/* Quick Help */}
          <Card sx={{ mb: 3 }}>
            <CardContent>
              <Typography variant="h6" gutterBottom color="primary">
                {language === 'hi' ? 'त्वरित सहायता' : 'Quick Help'}
              </Typography>
              <List dense>
                <ListItem>
                  <ListItemText
                    primary={language === 'hi' ? 'पासवर्ड रीसेट' : 'Password Reset'}
                    secondary={language === 'hi' ? 'ext. 1234 पर कॉल करें' : 'Call ext. 1234'}
                  />
                </ListItem>
                <Divider />
                <ListItem>
                  <ListItemText
                    primary={language === 'hi' ? 'तकनीकी सहायता' : 'Technical Support'}
                    secondary="helpdesk@powergrid.in"
                  />
                </ListItem>
                <Divider />
                <ListItem>
                  <ListItemText
                    primary={language === 'hi' ? 'आपातकालीन सहायता' : 'Emergency Support'}
                    secondary="1800-XXX-XXXX"
                  />
                </ListItem>
              </List>
            </CardContent>
          </Card>

          {/* Feedback */}
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom color="primary">
                {language === 'hi' ? 'फीडबैक' : 'Feedback'}
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                {language === 'hi' 
                  ? 'नॉलेज बेस की रेटिंग दें:'
                  : 'Rate the Knowledge Base:'}
              </Typography>
              <Rating size="small" defaultValue={4} />
              <Button
                variant="outlined"
                size="small"
                fullWidth
                sx={{ mt: 2 }}
              >
                {language === 'hi' ? 'सुझाव दें' : 'Send Suggestion'}
              </Button>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Container>
  );
};

export default Knowledge;