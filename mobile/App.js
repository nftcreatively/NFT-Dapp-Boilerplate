import React, { useEffect, useRef } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import * as Notifications from 'expo-notifications';

// Helper fonksiyonumuzu import edelim
import { registerForPushNotificationsAsync } from './src/utils/notifications';

// Ekranlarımızı import edelim
import LoginScreen from './src/screens/LoginScreen';
import DashboardScreen from './src/screens/DashboardScreen';
import ApplicationDetailScreen from './src/screens/ApplicationDetailScreen';

const Stack = createNativeStackNavigator();

function App() {
  const notificationListener = useRef();
  const responseListener = useRef();

  useEffect(() => {
    // Uygulama açıldığında bildirim izni iste
    registerForPushNotificationsAsync();

    // Bildirim dinleyicilerini ayarla
    notificationListener.current = Notifications.addNotificationReceivedListener(notification => {
      console.log('Bildirim alındı:', notification);
    });

    responseListener.current = Notifications.addNotificationResponseReceivedListener(response => {
      console.log('Bildirime tıklandı:', response);
      // Burada bildirime tıklandığında yapılacak işlemi yönetebiliriz.
      // Örneğin: ilgili başvuru detayına yönlendirme
    });

    // Component kaldırıldığında (unmount) dinleyicileri temizle
    return () => {
      Notifications.removeNotificationSubscription(notificationListener.current);
      Notifications.removeNotificationSubscription(responseListener.current);
    };
  }, []);

  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login">
        <Stack.Screen
          name="Login"
          component={LoginScreen}
          options={{ title: 'Giriş Yap' }}
        />
        <Stack.Screen
          name="Dashboard"
          component={DashboardScreen}
          options={{ title: 'Ana Panel' }}
        />
        <Stack.Screen
          name="ApplicationDetail"
          component={ApplicationDetailScreen}
          options={{ title: 'Başvuru Detayı' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default App;
