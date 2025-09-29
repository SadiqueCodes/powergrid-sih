import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, Alert } from 'react-native';
import { Card, Button, Input } from 'react-native-elements';
import { Picker } from '@react-native-picker/picker';
import { useLanguage } from '../../contexts/LanguageContext';
import { ticketService } from '../../services/ticketService';

const CreateTicketScreen = ({ navigation }) => {
  const { language } = useLanguage();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    priority: 'medium'
  });
  const [loading, setLoading] = useState(false);

  const categories = [
    { value: 'hardware', label: language === 'hi' ? 'हार्डवेयर' : 'Hardware' },
    { value: 'software', label: language === 'hi' ? 'सॉफ्टवेयर' : 'Software' },
    { value: 'network', label: language === 'hi' ? 'नेटवर्क' : 'Network' },
    { value: 'email', label: language === 'hi' ? 'ईमेल' : 'Email' },
    { value: 'vpn', label: 'VPN' },
    { value: 'password_reset', label: language === 'hi' ? 'पासवर्ड रीसेट' : 'Password Reset' }
  ];

  const handleSubmit = async () => {
    if (!formData.title || !formData.description || !formData.category) {
      Alert.alert(
        language === 'hi' ? 'त्रुटि' : 'Error',
        language === 'hi' ? 'कृपया सभी आवश्यक फ़ील्ड भरें' : 'Please fill all required fields'
      );
      return;
    }

    setLoading(true);
    try {
      const result = await ticketService.createTicket(formData);
      if (result.success) {
        Alert.alert(
          language === 'hi' ? 'सफलता' : 'Success',
          language === 'hi' ? 'टिकट सफलतापूर्वक बनाया गया' : 'Ticket created successfully',
          [{ text: 'OK', onPress: () => navigation.goBack() }]
        );
      }
    } catch (error) {
      Alert.alert('Error', error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Card containerStyle={styles.card}>
        <Text style={styles.title}>
          {language === 'hi' ? 'नया टिकट बनाएं' : 'Create New Ticket'}
        </Text>
        
        <Input
          label={language === 'hi' ? 'समस्या का शीर्षक *' : 'Issue Title *'}
          value={formData.title}
          onChangeText={(text) => setFormData({...formData, title: text})}
          placeholder={language === 'hi' ? 'समस्या का संक्षिप्त विवरण' : 'Brief description of issue'}
        />
        
        <Text style={styles.label}>
          {language === 'hi' ? 'श्रेणी चुनें *' : 'Select Category *'}
        </Text>
        <View style={styles.pickerContainer}>
          <Picker
            selectedValue={formData.category}
            onValueChange={(value) => setFormData({...formData, category: value})}
          >
            <Picker.Item label={language === 'hi' ? 'श्रेणी चुनें' : 'Select Category'} value="" />
            {categories.map(cat => (
              <Picker.Item key={cat.value} label={cat.label} value={cat.value} />
            ))}
          </Picker>
        </View>
        
        <Input
          label={language === 'hi' ? 'विस्तृत विवरण *' : 'Detailed Description *'}
          value={formData.description}
          onChangeText={(text) => setFormData({...formData, description: text})}
          multiline
          numberOfLines={4}
          placeholder={language === 'hi' ? 'समस्या का विस्तृत विवरण दें' : 'Provide detailed description'}
        />
        
        <Button
          title={loading ? (language === 'hi' ? 'बनाया जा रहा है...' : 'Creating...') : (language === 'hi' ? 'टिकट बनाएं' : 'Create Ticket')}
          onPress={handleSubmit}
          loading={loading}
          buttonStyle={styles.submitButton}
        />
      </Card>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  card: { margin: 16, borderRadius: 12 },
  title: { fontSize: 20, fontWeight: 'bold', marginBottom: 16, textAlign: 'center' },
  label: { fontSize: 16, fontWeight: '500', marginBottom: 8, marginLeft: 10 },
  pickerContainer: { borderWidth: 1, borderColor: '#ddd', borderRadius: 8, marginBottom: 16 },
  submitButton: { backgroundColor: '#1976d2', borderRadius: 8, marginTop: 16 }
});

export default CreateTicketScreen;