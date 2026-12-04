import { Tabs } from 'expo-router';
import {
  Home,
  LayoutGrid,
  RefreshCw,
  ShieldCheck,
} from 'lucide-react-native';

import { ColoresInstitucionales } from '@/shared/theme/colores';

/**
 * Navegación principal por pestañas inferiores.
 * Diseñada con etiquetas claras en español para usuarios sin conocimientos técnicos.
 */
export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: ColoresInstitucionales.azulProfundo,
        tabBarInactiveTintColor: ColoresInstitucionales.grisTextoSuave,
        tabBarStyle: {
          backgroundColor: ColoresInstitucionales.blanco,
          borderTopColor: ColoresInstitucionales.grisBorde,
          borderTopWidth: 1,
          height: 62,
          paddingBottom: 8,
          paddingTop: 6,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '600',
        },
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Inicio',
          tabBarIcon: ({ color, size }) => <Home size={size} color={color} />,
        }}
      />
      <Tabs.Screen
        name="modulos"
        options={{
          title: 'Módulos',
          tabBarIcon: ({ color, size }) => (
            <LayoutGrid size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="sincronizacion"
        options={{
          title: 'Sincronización',
          tabBarIcon: ({ color, size }) => (
            <RefreshCw size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="cuenta"
        options={{
          title: 'Acceso',
          tabBarIcon: ({ color, size }) => (
            <ShieldCheck size={size} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
