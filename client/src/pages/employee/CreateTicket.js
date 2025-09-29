import React, { useState } from 'react';
import {
  Container,
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
  Grid,
  MenuItem,
  FormControl,
  InputLabel,
  Select,
  Box,
  Chip,
  Alert,
  LinearProgress,
  Divider
} from '@mui/material';
import {
  Send,
  AttachFile,
  PriorityHigh,
  Category,
  Description,
  Title
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useDropzone } from 'react-dropzone';
import { useLanguage } from '../../contexts/LanguageContext';
import { useAuth } from '../../contexts/AuthContext';

const CreateTicket = () => {
  const { language } = useLanguage();
  const { user } = useAuth();
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    priority: 'medium',
    language: user?.preferredLanguage || 'hindi'
  });
  const [attachments, setAttachments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const categories = [
    { value: 'hardware', label: language === 'hi' ? 'हार्डवेयर' : 'Hardware' },
    { value: 'software', label: language === 'hi' ? 'सॉफ्टवेयर' : 'Software' },
    { value: 'network', label: language === 'hi' ? 'नेटवर्क' : 'Network' },
    { value: 'email', label: language === 'hi' ? 'ईमेल' : 'Email' },
    { value: 'vpn', label: language === 'hi' ? 'VPN' : 'VPN' },
    { value: 'password_reset', label: language === 'hi' ? 'पासवर्ड रीसेट' : 'Password Reset' },
    { value: 'account_unlock', label: language === 'hi' ? 'अकाउंट अनलॉक' : 'Account Unlock' },
    { value: 'printer', label: language === 'hi' ? 'प्रिंटर' : 'Printer' },
    { value: 'phone', label: language === 'hi' ? 'फोन' : 'Phone' },
    { value: 'other', label: language === 'hi' ? 'अन्य' : 'Other' }
  ];

  const priorities = [
    { value: 'low', label: language === 'hi' ? 'कम' : 'Low', color: 'success' },
    { value: 'medium', label: language === 'hi' ? 'मध्यम' : 'Medium', color: 'warning' },
    { value: 'high', label: language === 'hi' ? 'उच्च' : 'High', color: 'error' },
    { value: 'critical', label: language === 'hi' ? 'गंभीर' : 'Critical', color: 'error' }
  ];

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop: (acceptedFiles) => {
      setAttachments(prev => [...prev, ...acceptedFiles]);
    },
    maxSize: 10 * 1024 * 1024, // 10MB
    accept: {
      'image/*': ['.png', '.jpg', '.jpeg', '.gif'],
      'application/pdf': ['.pdf'],
      'application/msword': ['.doc'],
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
      'text/plain': ['.txt']
    }
  });

  const handleInputChange = (field) => (event) => {
    setFormData({
      ...formData,
      [field]: event.target.value
    });
  };

  const removeAttachment = (index) => {
    setAttachments(prev => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    
    if (!formData.title || !formData.description || !formData.category) {
      alert(language === 'hi' ? 'कृपया सभी आवश्यक फ़ील्ड भरें' : 'Please fill all required fields');
      return;
    }

    setLoading(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      setSuccess(true);
      setTimeout(() => {
        navigate('/tickets');
      }, 1500);
      
    } catch (error) {
      console.error('Error creating ticket:', error);
      alert(language === 'hi' ? 'टिकट बनाने में त्रुटि' : 'Error creating ticket');
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <Container maxWidth="md" sx={{ py: 4, textAlign: 'center' }}>
        <Card sx={{ p: 4 }}>
          <Typography variant="h4" color="success.main" gutterBottom>
            ✅ {language === 'hi' ? 'टिकट सफलतापूर्वक बनाया गया!' : 'Ticket Created Successfully!'}
          </Typography>
          <Typography variant="h6" color="text.secondary" gutterBottom>
            {language === 'hi' ? 'आपका टिकट ID: PG20241201006' : 'Your Ticket ID: PG20241201006'}
          </Typography>
          <Typography variant="body1" sx={{ mb: 3 }}>
            {language === 'hi' 
              ? 'हमारी टीम जल्द ही आपसे संपर्क करेगी।'
              : 'Our team will contact you soon.'}
          </Typography>
          <Button variant="contained" onClick={() => navigate('/tickets')}>
            {language === 'hi' ? 'मेरे टिकट देखें' : 'View My Tickets'}
          </Button>
        </Card>
      </Container>
    );
  }

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Typography variant="h4" color="primary" fontWeight="bold" gutterBottom>
        {language === 'hi' ? 'नया सहायता टिकट बनाएं' : 'Create New Support Ticket'}
      </Typography>
      
      <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
        {language === 'hi' 
          ? 'अपनी IT समस्या का विस्तृत विवरण दें। हमारी AI सिस्टम आपकी समस्या को समझकर सही टीम को भेज देगी।'
          : 'Provide detailed information about your IT issue. Our AI system will understand and route to the right team.'}
      </Typography>

      {loading && <LinearProgress sx={{ mb: 2 }} />}

      <Card>
        <CardContent>
          <Box component="form" onSubmit={handleSubmit}>
            <Grid container spacing={3}>
              {/* Title */}
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label={
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Title fontSize="small" />
                      {language === 'hi' ? 'समस्या का शीर्षक *' : 'Issue Title *'}
                    </Box>
                  }
                  value={formData.title}
                  onChange={handleInputChange('title')}
                  required
                  placeholder={language === 'hi' 
                    ? 'उदाहरण: ईमेल खुल नहीं रहा या VPN कनेक्ट नहीं हो रहा'
                    : 'Example: Email not opening or VPN not connecting'}
                  inputProps={{ maxLength: 100 }}
                  helperText={`${formData.title.length}/100 ${language === 'hi' ? 'अक्षर' : 'characters'}`}
                />
              </Grid>

              {/* Category & Priority */}
              <Grid item xs={12} sm={6}>
                <FormControl fullWidth required>
                  <InputLabel sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Category fontSize="small" />
                    {language === 'hi' ? 'श्रेणी *' : 'Category *'}
                  </InputLabel>
                  <Select
                    value={formData.category}
                    onChange={handleInputChange('category')}
                    label={language === 'hi' ? 'श्रेणी *' : 'Category *'}
                  >
                    {categories.map((cat) => (
                      <MenuItem key={cat.value} value={cat.value}>
                        {cat.label}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>

              <Grid item xs={12} sm={6}>
                <FormControl fullWidth>
                  <InputLabel sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <PriorityHigh fontSize="small" />
                    {language === 'hi' ? 'प्राथमिकता' : 'Priority'}
                  </InputLabel>
                  <Select
                    value={formData.priority}
                    onChange={handleInputChange('priority')}
                    label={language === 'hi' ? 'प्राथमिकता' : 'Priority'}
                  >
                    {priorities.map((pri) => (
                      <MenuItem key={pri.value} value={pri.value}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <Chip size="small" label={pri.label} color={pri.color} />
                        </Box>
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>

              {/* Description */}
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  multiline
                  rows={4}
                  label={
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Description fontSize="small" />
                      {language === 'hi' ? 'समस्या का विस्तृत विवरण *' : 'Detailed Description *'}
                    </Box>
                  }
                  value={formData.description}
                  onChange={handleInputChange('description')}
                  required
                  placeholder={language === 'hi' 
                    ? 'कृपया अपनी समस्या का विस्तार से वर्णन करें:\n- क्या हो रहा है?\n- कब शुरू हुई?\n- कोई एरर मैसेज?\n- आपने क्या कोशिश की?'
                    : 'Please describe your issue in detail:\n- What is happening?\n- When did it start?\n- Any error messages?\n- What have you tried?'}
                  inputProps={{ maxLength: 1000 }}
                  helperText={`${formData.description.length}/1000 ${language === 'hi' ? 'अक्षर' : 'characters'}`}
                />
              </Grid>

              {/* File Upload */}
              <Grid item xs={12}>
                <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <AttachFile />
                  {language === 'hi' ? 'फ़ाइल अपलोड करें (वैकल्पिक)' : 'Upload Files (Optional)'}
                </Typography>
                
                <Box
                  {...getRootProps()}
                  sx={{
                    border: 2,
                    borderColor: isDragActive ? 'primary.main' : 'grey.300',
                    borderStyle: 'dashed',
                    borderRadius: 2,
                    p: 4,
                    textAlign: 'center',
                    cursor: 'pointer',
                    backgroundColor: isDragActive ? 'primary.50' : 'grey.50',
                    transition: 'all 0.2s ease'
                  }}
                >
                  <input {...getInputProps()} />
                  <AttachFile sx={{ fontSize: 48, color: 'text.secondary', mb: 2 }} />
                  <Typography variant="body1" color="text.secondary">
                    {isDragActive
                      ? (language === 'hi' ? 'फ़ाइल यहाँ छोड़ें...' : 'Drop files here...')
                      : (language === 'hi' 
                          ? 'फ़ाइल खींचकर लाएं या क्लिक करें'
                          : 'Drag & drop files here, or click to select')}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    {language === 'hi' 
                      ? 'समर्थित: PDF, DOC, DOCX, PNG, JPG (अधिकतम 10MB)'
                      : 'Supported: PDF, DOC, DOCX, PNG, JPG (Max 10MB)'}
                  </Typography>
                </Box>

                {/* Attached Files */}
                {attachments.length > 0 && (
                  <Box sx={{ mt: 2 }}>
                    <Typography variant="subtitle2" gutterBottom>
                      {language === 'hi' ? 'अपलोड की गई फ़ाइलें:' : 'Uploaded Files:'}
                    </Typography>
                    {attachments.map((file, index) => (
                      <Chip
                        key={index}
                        label={`${file.name} (${(file.size / 1024 / 1024).toFixed(2)} MB)`}
                        onDelete={() => removeAttachment(index)}
                        sx={{ mr: 1, mb: 1 }}
                        color="primary"
                        variant="outlined"
                      />
                    ))}
                  </Box>
                )}
              </Grid>

              {/* AI Prediction Preview */}
              <Grid item xs={12}>
                <Alert severity="info" sx={{ mb: 2 }}>
                  <Typography variant="subtitle2" gutterBottom>
                    🤖 {language === 'hi' ? 'AI पूर्वावलोकन:' : 'AI Preview:'}
                  </Typography>
                  <Typography variant="body2">
                    {formData.title && formData.description ? (
                      language === 'hi' 
                        ? `आपकी समस्या "${formData.category || 'अज्ञात'}" श्रेणी में लगती है। यह "${formData.priority}" प्राथमिकता के साथ IT सपोर्ट टीम को भेजी जाएगी।`
                        : `Your issue appears to be in "${formData.category || 'unknown'}" category. It will be routed to IT support team with "${formData.priority}" priority.`
                    ) : (
                      language === 'hi'
                        ? 'समस्या का विवरण भरने के बाद AI पूर्वावलोकन यहाँ दिखेगा।'
                        : 'AI preview will appear here after filling issue details.'
                    )}
                  </Typography>
                </Alert>
              </Grid>

              {/* Action Buttons */}
              <Grid item xs={12}>
                <Divider sx={{ my: 2 }} />
                <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end' }}>
                  <Button
                    variant="outlined"
                    onClick={() => navigate('/tickets')}
                    disabled={loading}
                  >
                    {language === 'hi' ? 'रद्द करें' : 'Cancel'}
                  </Button>
                  
                  <Button
                    variant="contained"
                    type="submit"
                    disabled={loading || !formData.title || !formData.description || !formData.category}
                    startIcon={<Send />}
                    sx={{
                      background: 'linear-gradient(45deg, #1976d2 30%, #42a5f5 90%)',
                      boxShadow: '0 3px 5px 2px rgba(25, 118, 210, .3)',
                    }}
                  >
                    {loading 
                      ? (language === 'hi' ? 'बनाया जा रहा है...' : 'Creating...') 
                      : (language === 'hi' ? 'टिकट बनाएं' : 'Create Ticket')}
                  </Button>
                </Box>
              </Grid>
            </Grid>
          </Box>
        </CardContent>
      </Card>

      {/* Help Section */}
      <Card sx={{ mt: 3, bgcolor: 'info.50' }}>
        <CardContent>
          <Typography variant="h6" color="info.main" gutterBottom>
            💡 {language === 'hi' ? 'त्वरित सुझाव:' : 'Quick Tips:'}
          </Typography>
          <Typography variant="body2" component="div">
            <ul style={{ margin: 0, paddingLeft: 20 }}>
              <li>{language === 'hi' ? 'समस्या का स्पष्ट शीर्षक दें' : 'Provide a clear title for your issue'}</li>
              <li>{language === 'hi' ? 'कदम-दर-कदम विवरण दें' : 'Include step-by-step details'}</li>
              <li>{language === 'hi' ? 'एरर मैसेज या स्क्रीनशॉट संलग्न करें' : 'Attach error messages or screenshots'}</li>
              <li>{language === 'hi' ? 'आपने क्या कोशिश की है बताएं' : 'Mention what you have already tried'}</li>
            </ul>
          </Typography>
        </CardContent>
      </Card>
    </Container>
  );
};

export default CreateTicket;