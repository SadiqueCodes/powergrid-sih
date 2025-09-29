import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Toast from 'react-native-toast-message';

const AuthContext = createContext({});

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Demo users for mobile app
  const demoUsers = [
    {
      id: '1',
      employeeId: 'ADMIN001',
      email: 'admin@powergrid.in',
      password: 'admin123',
      firstName: 'Admin',
      lastName: 'User',
      role: 'admin',
      department: 'IT Department',
      designation: 'System Administrator',
      preferredLanguage: 'hindi'
    },
    {
      id: '2',
      employeeId: 'EMP001',
      email: 'employee@powergrid.in',
      password: 'password123',
      firstName: 'राजेश',
      lastName: 'कुमार',
      role: 'employee',
      department: 'Operations',
      designation: 'Senior Engineer',
      preferredLanguage: 'hindi'
    }
  ];

  useEffect(() => {
    checkAuthStatus();
  }, []);

  const checkAuthStatus = async () => {
    try {
      const token = await AsyncStorage.getItem('userToken');
      const userData = await AsyncStorage.getItem('userData');
      
      if (token && userData) {
        setUser(JSON.parse(userData));
      }
    } catch (error) {
      console.error('Error checking auth status:', error);
    } finally {
      setLoading(false);
    }
  };

  const login = async (email, password) => {
    try {
      setLoading(true);
      
      // Find user in demo data
      const foundUser = demoUsers.find(u => u.email === email && u.password === password);
      
      if (!foundUser) {
        Toast.show({
          type: 'error',
          text1: 'Login Failed',
          text2: 'Invalid email or password',
        });
        return { success: false, error: 'Invalid credentials' };
      }

      // Remove password from user object
      const { password: _, ...userWithoutPassword } = foundUser;
      
      // Store user data
      await AsyncStorage.setItem('userToken', 'demo_token_' + foundUser.id);
      await AsyncStorage.setItem('userData', JSON.stringify(userWithoutPassword));
      
      setUser(userWithoutPassword);

      Toast.show({
        type: 'success',
        text1: 'Login Successful',
        text2: `Welcome back, ${foundUser.firstName}!`,
      });

      return { success: true };
    } catch (error) {
      Toast.show({
        type: 'error',
        text1: 'Login Error',
        text2: error.message || 'Something went wrong',
      });
      return { success: false, error: error.message };
    } finally {
      setLoading(false);
    }
  };

  const register = async (userData) => {
    try {
      setLoading(true);
      
      // Check if user already exists
      const existingUser = demoUsers.find(u => u.email === userData.email);
      if (existingUser) {
        Toast.show({
          type: 'error',
          text1: 'Registration Failed',
          text2: 'User already exists with this email',
        });
        return { success: false, error: 'User already exists' };
      }

      // Create new user
      const newUser = {
        id: String(demoUsers.length + 1),
        ...userData,
        role: 'employee'
      };

      // Remove password from user object for storage
      const { password: _, ...userWithoutPassword } = newUser;
      
      // Store user data
      await AsyncStorage.setItem('userToken', 'demo_token_' + newUser.id);
      await AsyncStorage.setItem('userData', JSON.stringify(userWithoutPassword));
      
      setUser(userWithoutPassword);

      Toast.show({
        type: 'success',
        text1: 'Registration Successful',
        text2: 'Account created successfully!',
      });

      return { success: true };
    } catch (error) {
      Toast.show({
        type: 'error',
        text1: 'Registration Error',
        text2: error.message || 'Something went wrong',
      });
      return { success: false, error: error.message };
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    try {
      await AsyncStorage.removeItem('userToken');
      await AsyncStorage.removeItem('userData');
      setUser(null);
      
      Toast.show({
        type: 'info',
        text1: 'Logged Out',
        text2: 'You have been logged out successfully',
      });
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  const updateProfile = async (profileData) => {
    try {
      const updatedUser = { ...user, ...profileData };
      await AsyncStorage.setItem('userData', JSON.stringify(updatedUser));
      setUser(updatedUser);
      
      Toast.show({
        type: 'success',
        text1: 'Profile Updated',
        text2: 'Your profile has been updated successfully',
      });
      
      return { success: true };
    } catch (error) {
      Toast.show({
        type: 'error',
        text1: 'Update Failed',
        text2: error.message || 'Failed to update profile',
      });
      return { success: false, error: error.message };
    }
  };

  const value = {
    user,
    loading,
    login,
    register,
    logout,
    updateProfile,
    checkAuthStatus
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};