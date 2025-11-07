import { Platform } from 'react-native';

// Android emülatörü için özel IP adresi, diğer platformlar için localhost
const API_BASE_URL = Platform.OS === 'android' ? 'http://10.0.2.2:3001' : 'http://localhost:3001';

// NOT: Fiziksel bir cihazda test yaparken, 'localhost' veya '10.0.2.2' yerine
// geliştirme bilgisayarınızın yerel ağdaki IP adresini kullanmanız gerekir.
// Örneğin: 'http://192.168.1.10:3001'

const API_URL = `${API_BASE_URL}/api`;

export default API_URL;
