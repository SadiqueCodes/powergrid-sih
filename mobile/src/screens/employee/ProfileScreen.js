import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, Alert } from 'react-native';
import { Card, Button, Input, Avatar } from 'react-native-elements';
import { Ionicons } from '@expo/vector-icons';
import { useLanguage } from '../../contexts/LanguageContext';
import { useAuth } from '../../contexts/AuthContext';

const ProfileScreen = () => {
  const { language, toggleLanguage } = useLanguage();
  const { user, logout, updateProfile } = useAuth();
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({
    firstName: user?.firstName || '',
    lastName: user?.lastName || '',
    phone: user?.phone || '',
    designation: user?.designation || ''
  });

  const handleSave = async () => {
    try {
      const result = await updateProfile(formData);
      if (result.success) {
        setEditing(false);
      }
    } catch (error) {
      Alert.alert('Error', error.message);
    }
  };

  const handleLogout = () => {
    Alert.alert(
      language === 'hi' ? 'लॉगआउट करें' : 'Logout',
      language === 'hi' ? 'क्या आप सुनिश्चित हैं?' : 'Are you sure?',
      [
        { text: language === 'hi' ? 'रद्द करें' : 'Cancel', style: 'cancel' },
        { text: language === 'hi' ? 'लॉगआउट' : 'Logout', onPress: logout }
      ]
    );
  };

  return (
    <ScrollView style={styles.container}>
      <Card containerStyle={styles.card}>
        <View style={styles.header}>
          <Avatar
            rounded
            size="large"
            source={{
              uri: `https://ui-avatars.com/api/?name=${user?.firstName}+${user?.lastName}&background=1976d2&color=fff&size=120`
            }}
          />
          <Text style={styles.name}>
            {user?.firstName} {user?.lastName}
          </Text>
          <Text style={styles.designation}>
            {user?.designation} • {user?.department}
          </Text>
          <Text style={styles.employeeId}>
            {language === 'hi' ? 'कर्मचारी ID:' : 'Employee ID:'} {user?.employeeId}
          </Text>
        </View>
      </Card>

      <Card containerStyle={styles.card}>
        <Text style={styles.sectionTitle}>
          {language === 'hi' ? 'व्यक्तिगत जानकारी' : 'Personal Information'}
        </Text>
        
        {editing ? (
          <View>
            <Input
              label={language === 'hi' ? 'पहला नाम' : 'First Name'}
              value={formData.firstName}
              onChangeText={(text) => setFormData({...formData, firstName: text})}
            />
            <Input
              label={language === 'hi' ? 'अंतिम नाम' : 'Last Name'}
              value={formData.lastName}
              onChangeText={(text) => setFormData({...formData, lastName: text})}
            />
            <Input
              label={language === 'hi' ? 'फोन' : 'Phone'}
              value={formData.phone}
              onChangeText={(text) => setFormData({...formData, phone: text})}
            />
            
            <View style={styles.buttonRow}>
              <Button
                title={language === 'hi' ? 'रद्द करें' : 'Cancel'}
                onPress={() => setEditing(false)}
                buttonStyle={[styles.button, styles.cancelButton]}
              />
              <Button
                title={language === 'hi' ? 'सहेजें' : 'Save'}
                onPress={handleSave}
                buttonStyle={[styles.button, styles.saveButton]}
              />
            </View>
          </View>
        ) : (
          <View>
            <Text style={styles.infoText}>
              {language === 'hi' ? 'ईमेल:' : 'Email:'} {user?.email}
            </Text>
            <Text style={styles.infoText}>
              {language === 'hi' ? 'फोन:' : 'Phone:'} {user?.phone || 'Not provided'}
            </Text>
            <Text style={styles.infoText}>
              {language === 'hi' ? 'स्थान:' : 'Location:'} {user?.location || 'Not provided'}
            </Text>
            
            <Button
              title={language === 'hi' ? 'संपादित करें' : 'Edit Profile'}
              onPress={() => setEditing(true)}
              buttonStyle={styles.editButton}
            />
          </View>
        )}
      </Card>

      <Card containerStyle={styles.card}>
        <Text style={styles.sectionTitle}>
          {language === 'hi' ? 'प्राथमिकताएं' : 'Preferences'}
        </Text>
        
        <View style={styles.preferenceItem}>
          <Text style={styles.preferenceLabel}>
            {language === 'hi' ? 'भाषा:' : 'Language:'}
          </Text>
          <Button
            title={language === 'hi' ? 'हिंदी ⇄ English' : 'English ⇄ हिंदी'}
            onPress={toggleLanguage}
            buttonStyle={styles.languageButton}
            titleStyle={styles.languageButtonText}
          />
        </View>
      </Card>

      <Card containerStyle={styles.card}>
        <Button
          title={language === 'hi' ? 'लॉगआउट' : 'Logout'}
          onPress={handleLogout}
          buttonStyle={styles.logoutButton}
          icon={<Ionicons name="log-out-outline" size={20} color="#fff" />}
        />
      </Card>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  card: { margin: 16, borderRadius: 12 },
  header: { alignItems: 'center', marginBottom: 20 },
  name: { fontSize: 20, fontWeight: 'bold', marginTop: 12 },
  designation: { fontSize: 14, color: '#666', marginTop: 4 },
  employeeId: { fontSize: 12, color: '#1976d2', marginTop: 4 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 16 },
  infoText: { fontSize: 16, marginBottom: 8, color: '#333' },
  editButton: { backgroundColor: '#1976d2', marginTop: 16 },
  buttonRow: { flexDirection: 'row', justifyContent: 'space-around', marginTop: 16 },
  button: { paddingHorizontal: 24 },
  cancelButton: { backgroundColor: '#666' },
  saveButton: { backgroundColor: '#4caf50' },
  preferenceItem: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  preferenceLabel: { fontSize: 16, color: '#333' },
  languageButton: { backgroundColor: '#f57c00', paddingHorizontal: 16 },
  languageButtonText: { fontSize: 14 },
  logoutButton: { backgroundColor: '#f44336' }
});

export default ProfileScreen;