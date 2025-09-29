import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity } from 'react-native';
import { Card } from 'react-native-elements';
import { Ionicons } from '@expo/vector-icons';
import { useLanguage } from '../../contexts/LanguageContext';
import { useAuth } from '../../contexts/AuthContext';

const ChatScreen = () => {
  const { language } = useLanguage();
  const { user } = useAuth();
  const [inputText, setInputText] = useState('');
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: language === 'hi' 
        ? 'नमस्ते! मैं POWERGRID का AI सहायक हूँ। मैं आपकी IT समस्याओं में सहायता कर सकता हूँ।'
        : 'Hello! I\'m POWERGRID\'s AI assistant. I can help you with your IT issues.',
      isBot: true,
      timestamp: new Date()
    }
  ]);

  const sendMessage = () => {
    if (!inputText.trim()) return;

    const userMessage = {
      id: Date.now(),
      text: inputText,
      isBot: false,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');

    // Simulate AI response
    setTimeout(() => {
      const botResponse = generateBotResponse(inputText);
      setMessages(prev => [...prev, botResponse]);
    }, 1000);
  };

  const generateBotResponse = (userText) => {
    const lowerText = userText.toLowerCase();
    let responseText = '';
    
    if (lowerText.includes('password') || lowerText.includes('पासवर्ड')) {
      responseText = language === 'hi'
        ? 'पासवर्ड रीसेट के लिए IT हेल्पडेस्क को ext. 1234 पर कॉल करें।'
        : 'For password reset, call IT helpdesk at ext. 1234.';
    } else if (lowerText.includes('vpn')) {
      responseText = language === 'hi'
        ? 'VPN समस्या के लिए VPN क्लाइंट को रीस्टार्ट करें।'
        : 'For VPN issues, restart your VPN client.';
    } else {
      responseText = language === 'hi'
        ? 'मैं आपकी सहायता के लिए यहाँ हूँ। कृपया अधिक विवरण दें।'
        : 'I\'m here to help. Please provide more details.';
    }

    return {
      id: Date.now() + 1,
      text: responseText,
      isBot: true,
      timestamp: new Date()
    };
  };

  return (
    <View style={styles.container}>
      <ScrollView style={styles.messagesContainer}>
        {messages.map((message) => (
          <View key={message.id} style={[
            styles.messageRow,
            message.isBot ? styles.botMessageRow : styles.userMessageRow
          ]}>
            <View style={[
              styles.messageBubble,
              message.isBot ? styles.botBubble : styles.userBubble
            ]}>
              <Text style={[
                styles.messageText,
                message.isBot ? styles.botText : styles.userText
              ]}>
                {message.text}
              </Text>
            </View>
          </View>
        ))}
      </ScrollView>
      
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.textInput}
          value={inputText}
          onChangeText={setInputText}
          placeholder={language === 'hi' ? 'यहाँ संदेश लिखें...' : 'Type message...'}
          multiline
        />
        <TouchableOpacity style={styles.sendButton} onPress={sendMessage}>
          <Ionicons name="send" size={20} color="#fff" />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  messagesContainer: {
    flex: 1,
    padding: 16,
  },
  messageRow: {
    marginBottom: 12,
  },
  botMessageRow: {
    alignItems: 'flex-start',
  },
  userMessageRow: {
    alignItems: 'flex-end',
  },
  messageBubble: {
    maxWidth: '80%',
    padding: 12,
    borderRadius: 16,
  },
  botBubble: {
    backgroundColor: '#e3f2fd',
    borderBottomLeftRadius: 4,
  },
  userBubble: {
    backgroundColor: '#1976d2',
    borderBottomRightRadius: 4,
  },
  messageText: {
    fontSize: 16,
    lineHeight: 22,
  },
  botText: {
    color: '#333',
  },
  userText: {
    color: '#fff',
  },
  inputContainer: {
    flexDirection: 'row',
    padding: 16,
    backgroundColor: '#fff',
    alignItems: 'flex-end',
  },
  textInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginRight: 8,
    maxHeight: 100,
  },
  sendButton: {
    backgroundColor: '#1976d2',
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default ChatScreen;