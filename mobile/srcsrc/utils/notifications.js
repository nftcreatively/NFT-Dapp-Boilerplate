import * as Device from 'expo-device';
import * as Notifications from 'expo-notifications';
import { Platform, Alert } from 'react-native';

// Bildirimlerin nasıl davranacağını ayarlar (uygulama açıkken bildirim göster gibi)
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: false,
    shouldSetBadge: false,
  }),
});

export async function registerForPushNotificationsAsync() {
  let token;

  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync('default', {
      name: 'default',
      importance: Notifications.AndroidImportance.MAX,
      vibrationPattern: [0, 250, 250, 250],
      lightColor: '#FF231F7C',
    });
  }

  if (Device.isDevice) {
    const { status: existingStatus } = await Notifications.getPermissionsAsync();
    let finalStatus = existingStatus;
    if (existingStatus !== 'granted') {
      const { status } = await Notifications.requestPermissionsAsync();
      finalStatus = status;
    }
    if (finalStatus !== 'granted') {
      Alert.alert('İzin Reddedildi', 'Anlık bildirim almak için izin vermeniz gerekmektedir.');
      return;
    }

    // ÖNEMLİ: Expo Push Token alabilmek için, projenizin app.json dosyasında
    // Eas projectId'nizin olması gerekmektedir. Bu ID, EAS'e (Expo Application Services)
    // projenizi tanıttığınızda (örn: `eas project:init`) otomatik olarak eklenir.
    // Projenizi EAS'e kaydettikten sonra aşağıdaki satırı aktive edebilirsiniz.
    //
    // token = (await Notifications.getExpoPushTokenAsync({ projectId: 'your-eas-project-id' })).data;
    // console.log('Expo Push Token:', token);

  } else {
    console.log('Push notification için fiziksel bir cihaz kullanılmalıdır.');
  }

  return token;
}
