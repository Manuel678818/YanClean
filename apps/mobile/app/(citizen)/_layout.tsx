import React from 'react';
import { Tabs } from 'expo-router';
import { Home, Map, AlertCircle, Bell, User } from 'lucide-react-native';

export default function CitizenLayout() {
  return (
    <Tabs screenOptions={{
      tabBarActiveTintColor: '#1B5E20',
      tabBarStyle: { height: 60, paddingBottom: 10 },
    }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Accueil',
          tabBarIcon: ({ color }) => <Home size={24} color={color} />,
        }}
      />
      <Tabs.Screen
        name="map"
        options={{
          title: 'Carte',
          tabBarIcon: ({ color }) => <Map size={24} color={color} />,
        }}
      />
      <Tabs.Screen
        name="report"
        options={{
          title: 'Signaler',
          tabBarIcon: ({ color }) => <AlertCircle size={28} color={color} />,
        }}
      />
      <Tabs.Screen
        name="alerts"
        options={{
          title: 'Alertes',
          tabBarIcon: ({ color }) => <Bell size={24} color={color} />,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profil',
          tabBarIcon: ({ color }) => <User size={24} color={color} />,
        }}
      />
    </Tabs>
  );
}
