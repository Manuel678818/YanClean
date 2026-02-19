import { View, Text } from 'react-native';
import { Link } from 'expo-router';

export default function LoginScreen() {
  return (
    <View className="flex-1 items-center justify-center bg-background">
      <Text className="text-2xl font-bold text-primary">CleanCity CM</Text>
      <Text className="text-textSecondary mt-2">Connectez-vous pour continuer</Text>
      <Link href="/(citizen)" className="mt-4 p-4 bg-primary rounded-xl">
        <Text className="text-white font-bold">Se connecter (Simulé)</Text>
      </Link>
    </View>
  );
}
