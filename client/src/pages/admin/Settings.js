import React from 'react';
import { Container, Typography, Card, CardContent } from '@mui/material';
import { useLanguage } from '../../contexts/LanguageContext';

const Settings = () => {
  const { language } = useLanguage();
  
  return (
    <Container maxWidth="xl" sx={{ py: 3 }}>
      <Typography variant="h4" gutterBottom fontWeight="bold" color="primary">
        {language === 'hi' ? 'सिस्टम सेटिंग्स' : 'System Settings'}
      </Typography>
      
      <Card>
        <CardContent>
          <Typography variant="h6">
            {language === 'hi' ? 'सेटिंग्स पैनल विकास में है...' : 'Settings Panel under development...'}
          </Typography>
        </CardContent>
      </Card>
    </Container>
  );
};

export default Settings;