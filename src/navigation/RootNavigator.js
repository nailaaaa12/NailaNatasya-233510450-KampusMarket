import React from 'react';
import { useAuth } from '../context/AuthContext';
import AuthStack from './AuthStack';
import MainTabs from './MainTabs';

export default function RootNavigator() {
  const { isLoggedIn } = useAuth();
  return isLoggedIn ? <MainTabs /> : <AuthStack />;
}
