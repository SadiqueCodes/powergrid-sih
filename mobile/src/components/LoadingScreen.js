import React from 'react';
import { View, Text, ActivityIndicator, StyleSheet } from 'react-native';

const LoadingScreen = () => {
  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" color="#1976d2" />
      <Text style={styles.text}>POWERGRID Smart Helpdesk</Text>
      <Text style={styles.subtext}>Loading...</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
  },
  text: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1976d2',
    marginTop: 16,
  },
  subtext: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
});

export default LoadingScreen;