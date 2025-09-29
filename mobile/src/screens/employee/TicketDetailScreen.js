import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, StyleSheet, Alert } from 'react-native';
import { Card, Button, Badge } from 'react-native-elements';
import { useLanguage } from '../../contexts/LanguageContext';
import { ticketService } from '../../services/ticketService';

const TicketDetailScreen = ({ route, navigation }) => {
  const { ticketId } = route.params;
  const { language } = useLanguage();
  const [ticket, setTicket] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadTicket();
  }, [ticketId]);

  const loadTicket = async () => {
    try {
      const response = await ticketService.getTicketById(ticketId);
      setTicket(response.ticket);
    } catch (error) {
      Alert.alert('Error', error.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <Text>{language === 'hi' ? 'लोड हो रहा है...' : 'Loading...'}</Text>
      </View>
    );
  }

  if (!ticket) {
    return (
      <View style={styles.errorContainer}>
        <Text>{language === 'hi' ? 'टिकट नहीं मिला' : 'Ticket not found'}</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <Card containerStyle={styles.card}>
        <Text style={styles.title}>{ticket.title}</Text>
        <Text style={styles.ticketId}>ID: {ticket.ticketId}</Text>
        
        <View style={styles.statusRow}>
          <Badge value={ticket.status} badgeStyle={{ backgroundColor: '#1976d2' }} />
          <Badge value={ticket.priority} badgeStyle={{ backgroundColor: '#f57c00' }} />
        </View>
        
        <Text style={styles.description}>{ticket.description}</Text>
        
        <Text style={styles.date}>
          {language === 'hi' ? 'बनाया गया:' : 'Created:'} {new Date(ticket.createdAt).toLocaleDateString('hi-IN')}
        </Text>
      </Card>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  loadingContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  errorContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  card: { margin: 16, borderRadius: 12 },
  title: { fontSize: 18, fontWeight: 'bold', marginBottom: 8 },
  ticketId: { fontSize: 14, color: '#1976d2', marginBottom: 8 },
  statusRow: { flexDirection: 'row', gap: 8, marginBottom: 16 },
  description: { fontSize: 16, lineHeight: 24, marginBottom: 16 },
  date: { fontSize: 12, color: '#666' }
});

export default TicketDetailScreen;