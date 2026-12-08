import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { View } from 'react-native';
import { AppProvider } from '../context/AppContext';
import { globalStyles } from '../styles/global-styles';

const RootLayout = () => {
  return (
    <AppProvider>
      <View style={globalStyles.background}>
        <StatusBar style="dark" />
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="index" />
          <Stack.Screen name="login" />
          <Stack.Screen name="register" />
          <Stack.Screen name="forgot-password" />
          <Stack.Screen name="dashboard" />
          <Stack.Screen name="crear-reporte" />
        </Stack>
      </View>
    </AppProvider>
  );
};

export default RootLayout;