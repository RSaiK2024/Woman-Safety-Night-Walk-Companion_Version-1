import React, { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import { HomeScreen } from './src/screens/HomeScreen';
import { SOSScreen } from './src/screens/SOSScreen';
import { AlertSentScreen } from './src/screens/AlertSentScreen';
import { ContactsScreen } from './src/screens/ContactsScreen';
import { SettingsScreen } from './src/screens/SettingsScreen';
import { PermissionsScreen } from './src/components/PermissionsScreen';
import { storageGet, storageSet, STORAGE_KEYS } from './src/services/storageService';
import { AppSettings } from './src/types';
import { RootStackParamList } from './src/navigation/types';

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  const [showPermissions, setShowPermissions] = useState<boolean | null>(null);

  useEffect(() => {
    // Check first-launch state
    storageGet<AppSettings>(STORAGE_KEYS.SETTINGS).then((s) => {
      setShowPermissions(!s?.firstLaunchDone);
    });
  }, []);

  const handlePermissionsDone = async () => {
    const current = await storageGet<AppSettings>(STORAGE_KEYS.SETTINGS);
    await storageSet(STORAGE_KEYS.SETTINGS, {
      audioMonitoringEnabled: false,
      locationMonitoringEnabled: false,
      audioSensitivity: 'medium',
      emergencyNumber: '112',
      language: 'en',
      ...current,
      firstLaunchDone: true,
    });
    setShowPermissions(false);
  };

  // Wait until we know launch state
  if (showPermissions === null) return null;

  if (showPermissions) {
    return (
      <>
        <StatusBar style="light" />
        <PermissionsScreen onComplete={handlePermissionsDone} />
      </>
    );
  }

  return (
    <>
      <StatusBar style="light" />
      <NavigationContainer>
        <Stack.Navigator
          initialRouteName="Home"
          screenOptions={{
            headerShown: false,
            contentStyle: { backgroundColor: '#0A0B10' },
            animation: 'slide_from_right',
          }}
        >
          <Stack.Screen name="Home" component={HomeScreen} />
          <Stack.Screen
            name="SOS"
            component={SOSScreen}
            options={{ animation: 'fade', gestureEnabled: false }}
          />
          <Stack.Screen
            name="AlertSent"
            component={AlertSentScreen}
            options={{ animation: 'fade', gestureEnabled: false }}
          />
          <Stack.Screen name="Contacts" component={ContactsScreen} />
          <Stack.Screen name="Settings" component={SettingsScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </>
  );
}
