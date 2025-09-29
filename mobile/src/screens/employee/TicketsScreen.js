import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  RefreshControl,
  Alert
} from 'react-native';
import { Card, Badge, SearchBar } from 'react-native-elements';
import { Ionicons } from '@expo/vector-icons';
import { useLanguage } from '../../contexts/LanguageContext';
import { ticketService } from '../../services/ticketService';

const TicketsScreen = ({ navigation }) => {
  const { language, t } = useLanguage();
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    loadTickets();
  }, []);

  const loadTickets = async () => {
    try {
      const response = await ticketService.getTickets();
      setTickets(response.tickets || []);
    } catch (error) {
      Alert.alert('Error', error.message);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const onRefresh = () => {
    setRefreshing(true);
    loadTickets();
  };

  const getStatusBadgeStyle = (status) => {
    switch (status) {
      case 'open': return { backgroundColor: '#f44336' };
      case 'in_progress': return { backgroundColor: '#ff9800' };
      case 'resolved': return { backgroundColor: '#4caf50' };
      case 'closed': return { backgroundColor: '#9e9e9e' };
      default: return { backgroundColor: '#757575' };
    }
  };

  const getStatusText = (status) => {
    const statusMap = {
      'open': language === 'hi' ? 'खुला' : 'Open',
      'in_progress': language === 'hi' ? 'प्रगति में' : 'In Progress',
      'resolved': language === 'hi' ? 'हल हो गया' : 'Resolved',
      'closed': language === 'hi' ? 'बंद' : 'Closed'
    };
    return statusMap[status] || status;
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <Text>{t('loading')}</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <SearchBar
        placeholder={language === 'hi' ? 'टिकट खोजें...' : 'Search tickets...'}
        value={searchQuery}
        onChangeText={setSearchQuery}
        containerStyle={styles.searchContainer}
        inputContainerStyle={styles.searchInput}
      />
      
      <ScrollView
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        {tickets.map((ticket) => (
          <Card key={ticket._id} containerStyle={styles.ticketCard}>
            <View style={styles.ticketHeader}>
              <Text style={styles.ticketId}>{ticket.ticketId}</Text>
              <Badge
                value={getStatusText(ticket.status)}
                badgeStyle={getStatusBadgeStyle(ticket.status)}
                textStyle={styles.badgeText}
              />
            </View>
            
            <Text style={styles.ticketTitle}>
              {language === 'hi' ? ticket.title_hi || ticket.title : ticket.title}
            </Text>
            
            <Text style={styles.ticketDescription} numberOfLines={2}>
              {ticket.description}
            </Text>
            
            <View style={styles.ticketFooter}>
              <Text style={styles.ticketDate}>
                {new Date(ticket.createdAt).toLocaleDateString('hi-IN')}
              </Text>
              <TouchableOpacity
                style={styles.viewButton}
                onPress={() => navigation.navigate('TicketDetail', { ticketId: ticket._id })}
              >
                <Text style={styles.viewButtonText}>
                  {language === 'hi' ? 'देखें' : 'View'}
                </Text>
              </TouchableOpacity>
            </View>
          </Card>
        ))}
      </ScrollView>
      
      <TouchableOpacity
        style={styles.fab}
        onPress={() => navigation.navigate('CreateTicket')}
      >
        <Ionicons name="add" size={24} color="#fff" />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  searchContainer: {
    backgroundColor: '#fff',
    borderBottomColor: '#e0e0e0',
    borderTopColor: '#e0e0e0',
  },
  searchInput: {
    backgroundColor: '#f8f9fa',
  },
  ticketCard: {
    margin: 8,
    borderRadius: 12,
    elevation: 2,
  },
  ticketHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  ticketId: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#1976d2',
  },
  badgeText: {
    fontSize: 10,
  },
  ticketTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  ticketDescription: {
    fontSize: 14,
    color: '#666',
    marginBottom: 12,
    lineHeight: 20,
  },
  ticketFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  ticketDate: {
    fontSize: 12,
    color: '#999',
  },
  viewButton: {
    backgroundColor: '#1976d2',
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 16,
  },
  viewButtonText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '500',
  },
  fab: {
    position: 'absolute',
    bottom: 20,
    right: 20,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#1976d2',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
});

export default TicketsScreen;