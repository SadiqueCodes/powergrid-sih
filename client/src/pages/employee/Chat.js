import React, { useState, useRef, useEffect } from 'react';
import {
  Container,
  Card,
  CardContent,
  Typography,
  TextField,
  IconButton,
  Box,
  Avatar,
  Paper,
  Button,
  Grid,
  Chip,
  Divider
} from '@mui/material';
import {
  Send,
  SmartToy,
  Person,
  VpnKey,
  Wifi,
  LockOpen,
  Help
} from '@mui/icons-material';
import { useLanguage } from '../../contexts/LanguageContext';
import { useAuth } from '../../contexts/AuthContext';

const Chat = () => {
  const { language } = useLanguage();
  const { user } = useAuth();
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'bot',
      content: language === 'hi' 
        ? 'नमस्ते! मैं POWERGRID का AI सहायक हूँ। मैं आपकी IT समस्याओं में सहायता कर सकता हूँ। आप मुझसे कोई भी सवाल पूछ सकते हैं।'
        : 'Hello! I\'m POWERGRID\'s AI assistant. I can help you with your IT issues. Feel free to ask me anything.',
      timestamp: new Date()
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const quickActions = [
    {
      id: 'password_reset',
      label: language === 'hi' ? 'पासवर्ड रीसेट' : 'Password Reset',
      icon: <VpnKey />,
      color: 'primary'
    },
    {
      id: 'vpn_help',
      label: language === 'hi' ? 'VPN सहायता' : 'VPN Help',
      icon: <Wifi />,
      color: 'secondary'
    },
    {
      id: 'account_unlock',
      label: language === 'hi' ? 'अकाउंट अनलॉक' : 'Account Unlock',
      icon: <LockOpen />,
      color: 'warning'
    },
    {
      id: 'general_help',
      label: language === 'hi' ? 'सामान्य सहायता' : 'General Help',
      icon: <Help />,
      color: 'success'
    }
  ];

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSendMessage = async (messageContent = inputMessage) => {
    if (!messageContent.trim()) return;

    const userMessage = {
      id: Date.now(),
      type: 'user',
      content: messageContent,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      const botResponse = generateBotResponse(messageContent);
      const botMessage = {
        id: Date.now() + 1,
        type: 'bot',
        content: botResponse,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, botMessage]);
      setIsTyping(false);
    }, 1500);
  };

  const generateBotResponse = (userMessage) => {
    const lowerMessage = userMessage.toLowerCase();
    
    if (lowerMessage.includes('password') || lowerMessage.includes('पासवर्ड')) {
      return language === 'hi'
        ? 'पासवर्ड रीसेट के लिए: 1) IT हेल्पडेस्क को ext. 1234 पर कॉल करें 2) अपनी कर्मचारी आईडी तैयार रखें 3) या helpdesk@powergrid.in पर ईमेल करें। क्या मैं आपके लिए टिकट बना दूं?'
        : 'For password reset: 1) Call IT helpdesk at ext. 1234 2) Keep your employee ID ready 3) Or email helpdesk@powergrid.in. Shall I create a ticket for you?';
    } else if (lowerMessage.includes('vpn') || lowerMessage.includes('वीपीएन')) {
      return language === 'hi'
        ? 'VPN समस्या के लिए: 1) VPN क्लाइंट को बंद करके फिर खोलें 2) इंटरनेट कनेक्शन चेक करें 3) यदि समस्या बनी रहे तो helpdesk@powergrid.in पर संपर्क करें। मैं एक टिकट बना सकता हूं यदि आप चाहें।'
        : 'For VPN issues: 1) Close and restart VPN client 2) Check internet connection 3) If problem persists, contact helpdesk@powergrid.in. I can create a ticket if you\'d like.';
    } else if (lowerMessage.includes('email') || lowerMessage.includes('ईमेल')) {
      return language === 'hi'
        ? 'ईमेल समस्या के लिए: 1) Outlook को फिर से शुरू करें 2) इंटरनेट कनेक्शन चेक करें 3) Server settings: IMAP: mail.powergrid.in, SMTP: smtp.powergrid.in। अधिक सहायता के लिए टिकट बनाएं?'
        : 'For email issues: 1) Restart Outlook 2) Check internet connection 3) Server settings: IMAP: mail.powergrid.in, SMTP: smtp.powergrid.in. Create a ticket for more help?';
    } else {
      return language === 'hi'
        ? 'मैं आपकी समस्या को समझने की कोशिश कर रहा हूं। कृपया अधिक विवरण दें या Quick Actions का उपयोग करें। मैं पासवर्ड रीसेट, VPN, ईमेल और अन्य IT समस्याओं में सहायता कर सकता हूं।'
        : 'I\'m trying to understand your issue. Please provide more details or use Quick Actions. I can help with password reset, VPN, email, and other IT issues.';
    }
  };

  const handleQuickAction = (actionId) => {
    const actionMessages = {
      password_reset: language === 'hi' ? 'मुझे पासवर्ड रीसेट करने में सहायता चाहिए' : 'I need help with password reset',
      vpn_help: language === 'hi' ? 'मुझे VPN कनेक्शन में समस्या हो रही है' : 'I\'m having VPN connection issues',
      account_unlock: language === 'hi' ? 'मेरा अकाउंट लॉक हो गया है' : 'My account is locked',
      general_help: language === 'hi' ? 'मुझे सामान्य IT सहायता चाहिए' : 'I need general IT help'
    };
    
    handleSendMessage(actionMessages[actionId]);
  };

  return (
    <Box sx={{ height: 'calc(100vh - 64px)', display: 'flex', flexDirection: 'column' }}>
      <Container maxWidth="md" sx={{ py: 2, flex: 1, display: 'flex', flexDirection: 'column' }}>
        <Typography variant="h4" color="primary" fontWeight="bold" gutterBottom>
          {language === 'hi' ? 'AI चैट सहायता' : 'AI Chat Support'}
        </Typography>

        <Card sx={{ flex: 1, display: 'flex', flexDirection: 'column', borderRadius: 0 }}>
        {/* Quick Actions */}
        <Box sx={{ p: 2, backgroundColor: 'grey.50' }}>
          <Typography variant="subtitle2" gutterBottom color="text.secondary">
            {language === 'hi' ? 'त्वरित कार्रवाई:' : 'Quick Actions:'}
          </Typography>
          <Grid container spacing={1}>
            {quickActions.map((action) => (
              <Grid item key={action.id}>
                <Button
                  size="small"
                  variant="outlined"
                  startIcon={action.icon}
                  onClick={() => handleQuickAction(action.id)}
                  sx={{ 
                    fontSize: '0.75rem',
                    textTransform: 'none',
                    borderRadius: 20
                  }}
                >
                  {action.label}
                </Button>
              </Grid>
            ))}
          </Grid>
        </Box>

        <Divider />

        {/* Messages */}
        <Box 
          sx={{ 
            flexGrow: 1, 
            overflow: 'auto', 
            p: 2,
            backgroundColor: '#f8f9fa'
          }}
        >
          {messages.map((message) => (
            <Box
              key={message.id}
              sx={{
                display: 'flex',
                justifyContent: message.type === 'user' ? 'flex-end' : 'flex-start',
                mb: 2
              }}
            >
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  maxWidth: '70%',
                  flexDirection: message.type === 'user' ? 'row-reverse' : 'row'
                }}
              >
                <Avatar
                  sx={{
                    bgcolor: message.type === 'user' ? 'primary.main' : 'secondary.main',
                    mx: 1,
                    width: 32,
                    height: 32
                  }}
                >
                  {message.type === 'user' ? <Person /> : <SmartToy />}
                </Avatar>
                <Paper
                  sx={{
                    p: 2,
                    backgroundColor: message.type === 'user' ? 'primary.main' : 'white',
                    color: message.type === 'user' ? 'white' : 'text.primary',
                    borderRadius: 2,
                    maxWidth: '100%'
                  }}
                >
                  <Typography variant="body2" sx={{ lineHeight: 1.6 }}>
                    {message.content}
                  </Typography>
                  <Typography 
                    variant="caption" 
                    sx={{ 
                      display: 'block', 
                      mt: 1, 
                      opacity: 0.7,
                      textAlign: 'right'
                    }}
                  >
                    {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </Typography>
                </Paper>
              </Box>
            </Box>
          ))}

          {/* Typing indicator */}
          {isTyping && (
            <Box sx={{ display: 'flex', justifyContent: 'flex-start', mb: 2 }}>
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <Avatar sx={{ bgcolor: 'secondary.main', mx: 1, width: 32, height: 32 }}>
                  <SmartToy />
                </Avatar>
                <Chip
                  label={language === 'hi' ? 'AI टाइप कर रहा है...' : 'AI is typing...'}
                  size="small"
                  sx={{ 
                    backgroundColor: 'grey.100',
                    '& .MuiChip-label': {
                      animation: 'pulse 1.5s ease-in-out infinite'
                    }
                  }}
                />
              </Box>
            </Box>
          )}
          <div ref={messagesEndRef} />
        </Box>

        {/* Input */}
        <Box sx={{ p: 2, backgroundColor: 'white', borderTop: 1, borderColor: 'divider' }}>
          <Box sx={{ display: 'flex', gap: 1 }}>
            <TextField
              fullWidth
              placeholder={language === 'hi' ? 'यहाँ अपना संदेश लिखें...' : 'Type your message here...'}
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && !e.shiftKey && (e.preventDefault(), handleSendMessage())}
              variant="outlined"
              size="small"
              multiline
              maxRows={3}
              disabled={isTyping}
            />
            <IconButton
              color="primary"
              onClick={() => handleSendMessage()}
              disabled={!inputMessage.trim() || isTyping}
              sx={{
                bgcolor: 'primary.main',
                color: 'white',
                '&:hover': { bgcolor: 'primary.dark' },
                '&:disabled': { bgcolor: 'grey.300' }
              }}
            >
              <Send />
            </IconButton>
          </Box>
        </Box>
      </Card>
      </Container>
    </Box>
  );
};

export default Chat;