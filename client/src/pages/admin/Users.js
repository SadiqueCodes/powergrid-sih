import React from 'react';
import { Container, Typography, Card, CardContent } from '@mui/material';
import { useLanguage } from '../../contexts/LanguageContext';

const Users = () => {
  const { language } = useLanguage();
  
  return (
    <Container maxWidth="xl" sx={{ py: 3 }}>
      <Typography variant="h4" gutterBottom fontWeight="bold" color="primary">
        {language === 'hi' ? 'उपयोगकर्ता प्रबंधन' : 'User Management'}
      </Typography>
      
      <Card>
        <CardContent>
          <Typography variant="h6">
            {language === 'hi' ? 'उपयोगकर्ता प्रबंधन पैनल विकास में है...' : 'User Management Panel under development...'}
          </Typography>
        </CardContent>
      </Card>
    </Container>
  );
};

export default Users;