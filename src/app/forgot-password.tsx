import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
    ActivityIndicator,
    Image,
    KeyboardAvoidingView,
    Platform,
    Pressable,
    ScrollView,
    StyleSheet,
    TextInput,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AuthButton from '../components/AuthButton';
import ThemeText from '../components/ThemeText';
import { Colors } from '../constants/Colors';
import { useApp } from '../context/AppContext';
import { globalStyles } from '../styles/global-styles';

const ForgotPasswordScreen = () => {
    const router = useRouter();
    const { requestPasswordReset, isLoading, errorMsg } = useApp();

    const [email, setEmail] = useState('');
    const [sentSuccess, setSentSuccess] = useState(false);

    const handleSendInstructions = async () => {
        setSentSuccess(false);
        const ok = await requestPasswordReset(email);
        if (ok) {
            setSentSuccess(true);
        }
    };

    const handleBackToLogin = () => {
        router.back();
    };

    return (
        <LinearGradient
            colors={Colors.degradado}
            locations={[0, 0.22, 0.45, 0.68, 1]}
            start={{ x: 0, y: 0 }}
            end={{ x: 0.2, y: 1 }}
            style={globalStyles.background}
        >
            <SafeAreaView style={globalStyles.background}>
                <KeyboardAvoidingView
                    behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                    style={globalStyles.background}
                >
                    <ScrollView
                        contentContainerStyle={globalStyles.scrollContainer}
                        keyboardShouldPersistTaps="handled"
                        showsVerticalScrollIndicator={false}
                    >
                        {/* Encabezado */}
                        <View style={styles.header}>
                            <View style={styles.nexoCard}>
                                <Image
                                    source={require('../../assets/images/logo-nexo.png')}
                                    style={styles.nexoLogo}
                                    resizeMode="contain"
                                />
                            </View>
                            <View style={globalStyles.badgePill}>
                                <ThemeText variant="badge">
                                    Software que conecta comunidades
                                </ThemeText>
                            </View>
                        </View>

                        {/* Formulario de recuperación */}
                        <View style={styles.form}>
                            <ThemeText
                                variant="subtitle"
                                style={{ marginBottom: 8, textAlign: 'center' }}
                            >
                                Recupera tu contraseña
                            </ThemeText>
                            <ThemeText
                                variant="muted"
                                style={{
                                    fontSize: 14,
                                    marginBottom: 22,
                                    textAlign: 'center',
                                    lineHeight: 20,
                                }}
                            >
                                Ingresa tu correo electrónico y te enviaremos instrucciones para
                                restablecerla
                            </ThemeText>

                            {errorMsg ? (
                                <ThemeText variant="muted" style={styles.errorText}>
                                    {errorMsg}
                                </ThemeText>
                            ) : null}

                            {sentSuccess ? (
                                <ThemeText variant="muted" style={styles.successText}>
                                    Listo, enviamos las instrucciones de recuperación a {email.trim()}.
                                </ThemeText>
                            ) : null}

                            <View style={globalStyles.inputContainer}>
                                <Ionicons
                                    name="mail-outline"
                                    size={20}
                                    color={Colors.textoSecundario}
                                    style={globalStyles.inputIcon}
                                />
                                <TextInput
                                    style={globalStyles.input}
                                    placeholder="Correo electrónico"
                                    placeholderTextColor={Colors.textoSecundario}
                                    keyboardType="email-address"
                                    autoCapitalize="none"
                                    autoCorrect={false}
                                    value={email}
                                    onChangeText={(text) => {
                                        setSentSuccess(false);
                                        setEmail(text);
                                    }}
                                />
                            </View>

                            <View style={{ marginTop: 6 }}>
                                {isLoading ? (
                                    <ActivityIndicator
                                        size="small"
                                        color={Colors.verdeEsmeralda}
                                        style={{ marginVertical: 10 }}
                                    />
                                ) : (
                                    <AuthButton
                                        label="Enviar instrucciones"
                                        onPress={handleSendInstructions}
                                    />
                                )}
                            </View>

                            <Pressable
                                style={styles.backToLoginContainer}
                                onPress={handleBackToLogin}
                            >
                                <ThemeText
                                    style={{
                                        fontSize: 14,
                                        fontWeight: '700',
                                        color: Colors.verdeEsmeralda,
                                        textDecorationLine: 'underline',
                                    }}
                                >
                                    Volver a Iniciar sesión
                                </ThemeText>
                            </Pressable>
                        </View>

                        {/* Pie de página sin tarjeta */}
                        <View style={globalStyles.footer}>
                            <Image
                                source={require('../../assets/images/logo-empresa.png')}
                                style={styles.civicaLogo}
                                resizeMode="contain"
                            />
                        </View>
                    </ScrollView>
                </KeyboardAvoidingView>
            </SafeAreaView>
        </LinearGradient>
    );
};

export default ForgotPasswordScreen;

const styles = StyleSheet.create({
    header: {
        alignItems: 'center',
        marginBottom: 24,
    },
    nexoCard: {
        width: 175,
        height: 185,
        marginTop: -32,
        backgroundColor: Colors.blanco,
        borderBottomLeftRadius: 24,
        borderBottomRightRadius: 24,
        borderTopLeftRadius: 8,
        borderTopRightRadius: 8,
        paddingHorizontal: 14,
        paddingTop: 20,
        paddingBottom: 14,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 16,
        shadowColor: Colors.azulInstitucional,
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.12,
        shadowRadius: 10,
        elevation: 4,
    },
    nexoLogo: {
        width: '100%',
        height: '100%',
    },
    form: {
        width: '100%',
    },
    errorText: {
        color: '#B42318',
        backgroundColor: '#FEF3F2',
        padding: 10,
        borderRadius: 10,
        marginBottom: 14,
        fontWeight: '600',
    },
    successText: {
        color: '#065F46',
        backgroundColor: '#ECFDF5',
        padding: 10,
        borderRadius: 10,
        marginBottom: 14,
        fontWeight: '600',
    },
    backToLoginContainer: {
        alignItems: 'center',
        marginTop: 22,
    },
    civicaLogo: {
        width: 190,
        height: 56,
    },
});