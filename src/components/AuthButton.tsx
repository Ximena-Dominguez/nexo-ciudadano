import { Ionicons } from '@expo/vector-icons';
import { Pressable, Text } from 'react-native';
import { Colors } from '../constants/Colors';
import { globalStyles } from '../styles/global-styles';

interface Props {
    label: string;
    variant?: 'primary' | 'google';
    onPress: () => void;
}

const AuthButton = ({ label, variant = 'primary', onPress }: Props) => {
    const isGoogle = variant === 'google';

    return (
        <Pressable
            style={({ pressed }) => [
                isGoogle ? globalStyles.secondaryButton : globalStyles.primaryButton,
                { opacity: pressed ? 0.85 : 1 },
            ]}
            onPress={onPress}
        >
            {isGoogle && (
                <Ionicons
                    name="logo-google"
                    size={20}
                    color={Colors.googleRojo}
                    style={{ marginRight: 10 }}
                />
            )}
            <Text
                style={
                    isGoogle
                        ? globalStyles.secondaryButtonText
                        : globalStyles.primaryButtonText
                }
            >
                {label}
            </Text>
        </Pressable>
    );
};

export default AuthButton;