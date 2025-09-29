import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  RefreshControl,
  Alert,
  Image
} from 'react-native';
import { Card, Button, Badge, Avatar } from 'react-native-elements';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../../contexts/AuthContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { ticketService } from '../../services/ticketService';

const { width } = Dimensions.get('window');

const DashboardScreen = ({ navigation }) => {
  const { user } = useAuth();
  const { language, t } = useLanguage();
  const [stats, setStats] = useState({
    total: 0,
    open: 0,
    inProgress: 0,
    resolved: 0
  });
  const [recentTickets, setRecentTickets] = useState([]);
  const [refreshing, setRefreshing] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      const [statsResponse, ticketsResponse] = await Promise.all([
        ticketService.getStats(),
        ticketService.getTickets({ limit: 5 })
      ]);

      setStats(statsResponse.stats || stats);
      setRecentTickets(ticketsResponse.tickets || []);
    } catch (error) {
      Alert.alert(
        language === 'hi' ? 'त्रुटि' : 'Error',
        error.message || (language === 'hi' ? 'डेटा लोड करने में त्रुटि' : 'Error loading data')
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const onRefresh = () => {
    setRefreshing(true);
    loadDashboardData();
  };

  const quickActions = [
    {
      id: 'create',
      title: language === 'hi' ? 'नया टिकट बनाएं' : 'Create New Ticket',
      icon: 'add-circle',
      color: '#1976d2',
      onPress: () => navigation.navigate('CreateTicket')
    },
    {
      id: 'chat',
      title: language === 'hi' ? 'चैट सहायता' : 'Chat Support',
      icon: 'chatbubbles',
      color: '#f57c00',
      onPress: () => navigation.navigate('Chat')
    },
    {
      id: 'knowledge',
      title: language === 'hi' ? 'नॉलेज बेस' : 'Knowledge Base',
      icon: 'library',
      color: '#388e3c',
      onPress: () => navigation.navigate('Knowledge')
    }
  ];

  const getStatusBadgeStyle = (status) => {
    switch (status) {
      case 'open':
        return { backgroundColor: '#f44336' };
      case 'in_progress':
        return { backgroundColor: '#ff9800' };
      case 'resolved':
        return { backgroundColor: '#4caf50' };
      case 'closed':
        return { backgroundColor: '#9e9e9e' };
      default:
        return { backgroundColor: '#757575' };
    }
  };

  const getStatusText = (status) => {
    const statusMap = {
      'open': language === 'hi' ? 'खुला' : 'Open',
      'in_progress': language === 'hi' ? 'प्रगति में' : 'In Progress',
      'resolved': language === 'hi' ? 'हल हो गया' : 'Resolved',
      'closed': language === 'hi' ? 'बंद' : 'Closed',
      'pending': language === 'hi' ? 'लंबित' : 'Pending'
    };
    return statusMap[status] || status;
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.loadingText}>
          {language === 'hi' ? 'लोड हो रहा है...' : 'Loading...'}
        </Text>
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.container}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
    >
      {/* Welcome Section with POWERGRID Logo */}
      <Card containerStyle={styles.welcomeCard}>
        <View style={styles.headerSection}>
          <View style={styles.logoContainer}>
            <Image
              source={require('../../../assets/powergrid-logo.png')}
              style={styles.headerLogo}
              resizeMode="contain"
            />
          </View>
          <View style={styles.titleSection}>
            <Text style={styles.powergridTitle}>POWERGRID</Text>
            <Text style={styles.systemTitle}>
              {language === 'hi' ? 'स्मार्ट हेल्पडेस्क' : 'Smart Helpdesk'}
            </Text>
          </View>
        </View>
        
        <View style={styles.welcomeContent}>
          <View style={styles.welcomeText}>
            <Text style={styles.welcomeTitle}>
              {language === 'hi' ? 'नमस्ते' : 'Welcome'}, {user?.firstName}! 👋
            </Text>
            <Text style={styles.welcomeSubtitle}>
              {language === 'hi' 
                ? 'आपकी IT सहायता के लिए हम यहाँ हैं'
                : 'We\'re here to help with your IT support needs'}
            </Text>
          </View>
          <Avatar
            rounded
            size="medium"
            source={{
              uri: user?.profileImage || `https://ui-avatars.com/api/?name=${user?.firstName}+${user?.lastName}&background=1976d2&color=fff&size=100`
            }}
            containerStyle={styles.avatar}
          />
        </View>
      </Card>

      {/* Stats Cards */}
      <View style={styles.statsContainer}>
        <View style={styles.statsRow}>
          <Card containerStyle={[styles.statCard, { backgroundColor: '#e3f2fd' }]}>
            <Text style={styles.statNumber}>{stats.total}</Text>
            <Text style={styles.statLabel}>
              {language === 'hi' ? 'कुल टिकट' : 'Total Tickets'}
            </Text>
          </Card>
          <Card containerStyle={[styles.statCard, { backgroundColor: '#ffebee' }]}>
            <Text style={[styles.statNumber, { color: '#f44336' }]}>{stats.open}</Text>
            <Text style={styles.statLabel}>
              {language === 'hi' ? 'खुले टिकट' : 'Open Tickets'}
            </Text>
          </Card>
        </View>
        <View style={styles.statsRow}>
          <Card containerStyle={[styles.statCard, { backgroundColor: '#fff3e0' }]}>
            <Text style={[styles.statNumber, { color: '#ff9800' }]}>{stats.inProgress}</Text>
            <Text style={styles.statLabel}>
              {language === 'hi' ? 'प्रगति में' : 'In Progress'}
            </Text>
          </Card>
          <Card containerStyle={[styles.statCard, { backgroundColor: '#e8f5e8' }]}>
            <Text style={[styles.statNumber, { color: '#4caf50' }]}>{stats.resolved}</Text>
            <Text style={styles.statLabel}>
              {language === 'hi' ? 'हल हो गया' : 'Resolved'}
            </Text>
          </Card>
        </View>
      </View>

      {/* Quick Actions */}
      <Card containerStyle={styles.card}>
        <Card.Title style={styles.cardTitle}>
          {language === 'hi' ? 'त्वरित कार्रवाई' : 'Quick Actions'}
        </Card.Title>
        <Card.Divider />
        <View style={styles.quickActionsContainer}>
          {quickActions.map((action) => (
            <TouchableOpacity
              key={action.id}
              style={[styles.quickActionButton, { borderColor: action.color }]}
              onPress={action.onPress}
            >
              <Ionicons name={action.icon} size={32} color={action.color} />
              <Text style={[styles.quickActionText, { color: action.color }]}>
                {action.title}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </Card>

      {/* Recent Tickets */}
      <Card containerStyle={styles.card}>
        <View style={styles.cardHeader}>
          <Text style={styles.cardTitle}>
            {language === 'hi' ? 'हाल के टिकट' : 'Recent Tickets'}
          </Text>
          <TouchableOpacity onPress={() => navigation.navigate('Tickets')}>
            <Text style={styles.viewAllText}>
              {language === 'hi' ? 'सभी देखें' : 'View All'}
            </Text>
          </TouchableOpacity>
        </View>
        <Card.Divider />
        
        {recentTickets.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Ionicons name="document-outline" size={48} color="#ccc" />
            <Text style={styles.emptyText}>
              {language === 'hi' ? 'कोई टिकट नहीं मिला' : 'No tickets found'}
            </Text>
          </View>
        ) : (
          recentTickets.map((ticket, index) => (
            <TouchableOpacity
              key={ticket._id}
              style={styles.ticketItem}
              onPress={() => navigation.navigate('TicketDetail', { ticketId: ticket._id })}
            >
              <View style={styles.ticketHeader}>
                <Text style={styles.ticketId}>{ticket.ticketId}</Text>
                <Badge
                  value={getStatusText(ticket.status)}
                  badgeStyle={getStatusBadgeStyle(ticket.status)}
                  textStyle={styles.badgeText}
                />
              </View>
              <Text style={styles.ticketTitle} numberOfLines={2}>
                {ticket.title}
              </Text>
              <View style={styles.ticketMeta}>
                <Text style={styles.ticketMetaText}>
                  {new Date(ticket.createdAt).toLocaleDateString('hi-IN')}
                </Text>
                <Text style={[styles.ticketMetaText, styles.ticketCategory]}>
                  {ticket.category}
                </Text>
              </View>
            </TouchableOpacity>
          ))
        )}
      </Card>

      {/* System Status */}
      <Card containerStyle={[styles.card, { backgroundColor: '#f0f8ff' }]}>
        <Card.Title style={styles.cardTitle}>
          {language === 'hi' ? 'सिस्टम स्थिति' : 'System Status'}
        </Card.Title>
        <Card.Divider />
        <View style={styles.statusContainer}>
          <View style={styles.statusItem}>
            <View style={[styles.statusIndicator, { backgroundColor: '#4caf50' }]} />
            <Text style={styles.statusText}>
              {language === 'hi' ? 'ईमेल सेवा: चालू' : 'Email Service: Online'}
            </Text>
          </View>
          <View style={styles.statusItem}>
            <View style={[styles.statusIndicator, { backgroundColor: '#4caf50' }]} />
            <Text style={styles.statusText}>
              {language === 'hi' ? 'नेटवर्क: स्थिर' : 'Network: Stable'}
            </Text>
          </View>
          <View style={styles.statusItem}>
            <View style={[styles.statusIndicator, { backgroundColor: '#ff9800' }]} />
            <Text style={styles.statusText}>
              {language === 'hi' ? 'VPN सेवा: रखरखाव' : 'VPN Service: Maintenance'}
            </Text>
          </View>
        </View>
      </Card>
    </ScrollView>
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
    backgroundColor: '#f5f5f5',
  },
  loadingText: {
    fontSize: 16,
    color: '#666',
  },
  welcomeCard: {
    margin: 16,
    borderRadius: 12,
    elevation: 3,
  },
  headerSection: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  logoContainer: {
    width: 50,
    height: 50,
    backgroundColor: '#f8f9fa',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
    elevation: 2,
  },
  headerLogo: {
    width: 40,
    height: 40,
  },
  titleSection: {
    flex: 1,
  },
  powergridTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1976d2',
  },
  systemTitle: {
    fontSize: 14,
    color: '#666',
    marginTop: 2,
  },
  welcomeContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  welcomeText: {
    flex: 1,
  },
  welcomeTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1976d2',
    marginBottom: 4,
  },
  welcomeSubtitle: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
  avatar: {
    marginLeft: 16,
  },
  statsContainer: {
    paddingHorizontal: 16,
  },
  statsRow: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  statCard: {
    flex: 1,
    marginHorizontal: 4,
    paddingVertical: 20,
    paddingHorizontal: 16,
    borderRadius: 12,
    alignItems: 'center',
    elevation: 2,
  },
  statNumber: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#1976d2',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#666',
    textAlign: 'center',
  },
  card: {
    margin: 16,
    borderRadius: 12,
    elevation: 3,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1976d2',
    marginBottom: 0,
  },
  viewAllText: {
    color: '#1976d2',
    fontSize: 14,
    fontWeight: '500',
  },
  quickActionsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 16,
  },
  quickActionButton: {
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    borderWidth: 2,
    width: (width - 80) / 3,
    backgroundColor: '#fff',
  },
  quickActionText: {
    marginTop: 8,
    fontSize: 12,
    fontWeight: '500',
    textAlign: 'center',
  },
  ticketItem: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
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
    fontWeight: '500',
    color: '#333',
    marginBottom: 8,
    lineHeight: 22,
  },
  ticketMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  ticketMetaText: {
    fontSize: 12,
    color: '#666',
  },
  ticketCategory: {
    textTransform: 'capitalize',
  },
  emptyContainer: {
    alignItems: 'center',
    paddingVertical: 32,
  },
  emptyText: {
    marginTop: 8,
    fontSize: 14,
    color: '#666',
  },
  statusContainer: {
    paddingVertical: 8,
  },
  statusItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
  },
  statusIndicator: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 12,
  },
  statusText: {
    fontSize: 14,
    color: '#333',
  },
});

export default DashboardScreen;