import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { Card, SearchBar, ListItem } from 'react-native-elements';
import { useLanguage } from '../../contexts/LanguageContext';

const KnowledgeScreen = () => {
  const { language } = useLanguage();
  const [searchQuery, setSearchQuery] = useState('');

  const articles = [
    {
      id: '1',
      title: language === 'hi' ? 'पासवर्ड रीसेट कैसे करें' : 'How to Reset Password',
      summary: language === 'hi' ? 'अपना पासवर्ड रीसेट करने की चरणबद्ध गाइड' : 'Step-by-step guide to reset your password',
      category: 'password_reset'
    },
    {
      id: '2',
      title: language === 'hi' ? 'VPN कनेक्शन सेटअप' : 'VPN Connection Setup',
      summary: language === 'hi' ? 'VPN कॉन्फ़िगरेशन गाइड' : 'VPN configuration guide',
      category: 'vpn'
    },
    {
      id: '3',
      title: language === 'hi' ? 'ईमेल कॉन्फ़िगरेशन' : 'Email Configuration',
      summary: language === 'hi' ? 'Outlook ईमेल सेटअप गाइड' : 'Outlook email setup guide',
      category: 'email'
    }
  ];

  return (
    <View style={styles.container}>
      <SearchBar
        placeholder={language === 'hi' ? 'लेख खोजें...' : 'Search articles...'}
        value={searchQuery}
        onChangeText={setSearchQuery}
        containerStyle={styles.searchContainer}
      />
      
      <ScrollView>
        <Card containerStyle={styles.card}>
          <Text style={styles.sectionTitle}>
            {language === 'hi' ? 'लोकप्रिय लेख' : 'Popular Articles'}
          </Text>
          
          {articles.map((article) => (
            <ListItem key={article.id} bottomDivider>
              <ListItem.Content>
                <ListItem.Title style={styles.articleTitle}>
                  {article.title}
                </ListItem.Title>
                <ListItem.Subtitle style={styles.articleSummary}>
                  {article.summary}
                </ListItem.Subtitle>
              </ListItem.Content>
              <ListItem.Chevron />
            </ListItem>
          ))}
        </Card>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  searchContainer: { backgroundColor: '#fff' },
  card: { margin: 16, borderRadius: 12 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 16 },
  articleTitle: { fontSize: 16, fontWeight: '600' },
  articleSummary: { fontSize: 14, color: '#666' }
});

export default KnowledgeScreen;