import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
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
import { useLogin } from '../hooks/useLogin';
import { globalStyles } from '../styles/global-styles';

const LoginScreen = () => {
    const {
        email,
        password,
        showPassword,
        isLoading,
        errorMsg,
        onChangeEmail,
        onChangePassword,
        onTogglePassword,
        onSubmitLogin,
        onSubmitGoogle,
        goRegister,
        goForgotPassword,
    } = useLogin();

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
                                    SOFTWARE QUE CONECTA COMUNIDADES
                                </ThemeText>
                            </View>
                        </View>

                        {/* Formulario */}
                        <View style={styles.form}>
                            <ThemeText variant="subtitle" style={{ marginBottom: 20 }}>
                                Bienvenido
                            </ThemeText>

                            {errorMsg ? (
                                <ThemeText variant="muted" style={styles.errorText}>
                                    {errorMsg}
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
                                    onChangeText={onChangeEmail}
                                />
                            </View>

                            <View style={globalStyles.inputContainer}>
                                <Ionicons
                                    name="lock-closed-outline"
                                    size={20}
                                    color={Colors.textoSecundario}
                                    style={globalStyles.inputIcon}
                                />
                                <TextInput
                                    style={globalStyles.input}
                                    placeholder="Contraseña"
                                    placeholderTextColor={Colors.textoSecundario}
                                    secureTextEntry={!showPassword}
                                    value={password}
                                    onChangeText={onChangePassword}
                                />
                                <Pressable
                                    onPress={onTogglePassword}
                                    hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                                >
                                    <Ionicons
                                        name={showPassword ? 'eye-off-outline' : 'eye-outline'}
                                        size={20}
                                        color={Colors.textoSecundario}
                                    />
                                </Pressable>
                            </View>

                            <Pressable
                                style={styles.forgotContainer}
                                onPress={goForgotPassword}
                            >
                                <ThemeText
                                    variant="muted"
                                    style={{ fontWeight: '600', color: Colors.azulInstitucional }}
                                >
                                    ¿Olvidaste tu contraseña?
                                </ThemeText>
                            </Pressable>

                            {isLoading ? (
                                <ActivityIndicator
                                    size="small"
                                    color={Colors.verdeEsmeralda}
                                    style={{ marginVertical: 10 }}
                                />
                            ) : (
                                <AuthButton label="Iniciar Sesión" onPress={onSubmitLogin} />
                            )}

                            <View style={styles.divider}>
                                <View style={styles.dividerLine} />
                                <ThemeText variant="muted" style={{ marginHorizontal: 12 }}>
                                    O continúa con
                                </ThemeText>
                                <View style={styles.dividerLine} />
                            </View>

                            <AuthButton
                                label="Continuar con Google"
                                variant="google"
                                onPress={onSubmitGoogle}
                            />

                            <View style={styles.registerContainer}>
                                <ThemeText variant="muted" style={{ fontSize: 14 }}>
                                    ¿No tienes cuenta?{' '}
                                </ThemeText>
                                <Pressable onPress={goRegister}>
                                    <ThemeText
                                        style={{
                                            fontSize: 14,
                                            fontWeight: '700',
                                            color: Colors.verdeEsmeralda,
                                        }}
                                    >
                                        Regístrate
                                    </ThemeText>
                                </Pressable>
                            </View>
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

export default LoginScreen;

const styles = StyleSheet.create({
    header: {
        alignItems: 'center',
        marginBottom: 22,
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
    forgotContainer: {
        alignSelf: 'flex-end',
        marginBottom: 22,
    },
    divider: {
        flexDirection: 'row',
        alignItems: 'center',
        marginVertical: 22,
    },
    dividerLine: {
        flex: 1,
        height: 1,
        backgroundColor: Colors.separador,
    },
    registerContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        marginTop: 22,
    },
    civicaLogo: {
        width: 190,
        height: 56,
    },
});