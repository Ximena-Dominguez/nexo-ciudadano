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

type AccountProfileType = 'ciudadano' | 'institucional';

const RegisterScreen = () => {
    const router = useRouter();
    const { registerUser, loginWithGoogleMock, isLoading, errorMsg } = useApp() as any;

    const [fullName, setFullName] = useState('');
    const [email, setEmail] = useState('');
    const [phoneNumber, setPhoneNumber] = useState('');
    const [profileType, setProfileType] = useState<AccountProfileType>('ciudadano');
    const [institutionName, setInstitutionName] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [localError, setLocalError] = useState<string | null>(null);

    const toggleShowPassword = () => {
        setShowPassword((prev) => !prev);
    };

    const toggleShowConfirmPassword = () => {
        setShowConfirmPassword((prev) => !prev);
    };

    const handleRegister = async () => {
        console.log('[RegisterScreen] Presionó Registrarse:', {
            fullName,
            email,
            phoneNumber,
            profileType,
            institutionName,
            hasPassword: Boolean(password),
        });

        setLocalError(null);

        if (!fullName.trim() || !email.trim() || !password) {
            setLocalError('Completa tu nombre, correo y contraseña.');
            return;
        }

        if (profileType === 'institucional' && !institutionName.trim()) {
            setLocalError('Indica el nombre de tu escuela, comercio o institución.');
            return;
        }

        if (password !== confirmPassword) {
            setLocalError('Las contraseñas no coinciden.');
            return;
        }

        const ok = await registerUser(fullName.trim(), email.trim(), password, {
            role: profileType,
            profileType,
            phone: phoneNumber.trim(),
            institutionName:
                profileType === 'institucional' ? institutionName.trim() : '',
        });
        console.log('[RegisterScreen] Resultado registerUser:', ok, 'errorMsg:', errorMsg);

        if (ok) {
            router.replace('/dashboard');
        }
    };

    const handleGoogleRegister = async () => {
        setLocalError(null);
        const ok = await loginWithGoogleMock();
        if (ok) {
            router.replace('/dashboard');
        }
    };

    const handleGoToLogin = () => {
        router.back();
    };

    const displayError = localError || errorMsg;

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
                        {/* Botón atrás */}
                        <View style={styles.topBar}>
                            <Pressable
                                style={styles.backButton}
                                onPress={handleGoToLogin}
                                hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
                            >
                                <Ionicons
                                    name="chevron-back"
                                    size={28}
                                    color={Colors.azulInstitucional}
                                />
                            </Pressable>
                        </View>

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

                        {/* Formulario de registro */}
                        <View style={styles.form}>
                            <ThemeText variant="subtitle" style={{ marginBottom: 6 }}>
                                Crea tu cuenta
                            </ThemeText>
                            <ThemeText variant="muted" style={{ fontSize: 14, marginBottom: 20 }}>
                                Completa tus datos para unirte a Nexo Ciudadano
                            </ThemeText>

                            {displayError ? (
                                <ThemeText variant="muted" style={styles.errorText}>
                                    {displayError}
                                </ThemeText>
                            ) : null}

                            {/* Selección: Ciudadano o Perfil Institucional */}
                            <ThemeText variant="muted" style={styles.profileSectionLabel}>
                                Tipo de cuenta
                            </ThemeText>
                            <View style={styles.profileTypeRow}>
                                <Pressable
                                    style={[
                                        styles.profileTypeCard,
                                        profileType === 'ciudadano' && styles.profileTypeCardActive,
                                    ]}
                                    onPress={() => {
                                        setLocalError(null);
                                        setProfileType('ciudadano');
                                        setInstitutionName('');
                                    }}
                                >
                                    <Ionicons
                                        name="person-outline"
                                        size={20}
                                        color={
                                            profileType === 'ciudadano'
                                                ? Colors.verdeEsmeralda
                                                : Colors.textoSecundario
                                        }
                                    />
                                    <ThemeText
                                        style={[
                                            styles.profileTypeTitle,
                                            profileType === 'ciudadano' &&
                                            styles.profileTypeTitleActive,
                                        ]}
                                    >
                                        Ciudadano
                                    </ThemeText>
                                    <ThemeText variant="muted" style={styles.profileTypeSub}>
                                        Cuenta vecinal
                                    </ThemeText>
                                </Pressable>

                                <Pressable
                                    style={[
                                        styles.profileTypeCard,
                                        profileType === 'institucional' &&
                                        styles.profileTypeCardActive,
                                    ]}
                                    onPress={() => {
                                        setLocalError(null);
                                        setProfileType('institucional');
                                    }}
                                >
                                    <Ionicons
                                        name="school-outline"
                                        size={20}
                                        color={
                                            profileType === 'institucional'
                                                ? Colors.verdeEsmeralda
                                                : Colors.textoSecundario
                                        }
                                    />
                                    <ThemeText
                                        style={[
                                            styles.profileTypeTitle,
                                            profileType === 'institucional' &&
                                            styles.profileTypeTitleActive,
                                        ]}
                                    >
                                        Perfil Institucional
                                    </ThemeText>
                                    <ThemeText variant="muted" style={styles.profileTypeSub}>
                                        Escuela o comercio
                                    </ThemeText>
                                </Pressable>
                            </View>

                            {/* Nombre de institución si elige Perfil Institucional */}
                            {profileType === 'institucional' && (
                                <View style={globalStyles.inputContainer}>
                                    <Ionicons
                                        name="business-outline"
                                        size={20}
                                        color={Colors.textoSecundario}
                                        style={globalStyles.inputIcon}
                                    />
                                    <TextInput
                                        style={globalStyles.input}
                                        placeholder="Nombre de la escuela, comercio o institución"
                                        placeholderTextColor={Colors.textoSecundario}
                                        value={institutionName}
                                        onChangeText={(text) => {
                                            setLocalError(null);
                                            setInstitutionName(text);
                                        }}
                                    />
                                </View>
                            )}

                            {/* Campo Nombre */}
                            <View style={globalStyles.inputContainer}>
                                <Ionicons
                                    name="person-outline"
                                    size={20}
                                    color={Colors.textoSecundario}
                                    style={globalStyles.inputIcon}
                                />
                                <TextInput
                                    style={globalStyles.input}
                                    placeholder="Nombre completo"
                                    placeholderTextColor={Colors.textoSecundario}
                                    autoCapitalize="words"
                                    value={fullName}
                                    onChangeText={(text) => {
                                        setLocalError(null);
                                        setFullName(text);
                                    }}
                                />
                            </View>

                            {/* Campo Correo */}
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
                                        setLocalError(null);
                                        setEmail(text);
                                    }}
                                />
                            </View>

                            {/* Campo Teléfono Opcional */}
                            <View style={globalStyles.inputContainer}>
                                <Ionicons
                                    name="call-outline"
                                    size={20}
                                    color={Colors.textoSecundario}
                                    style={globalStyles.inputIcon}
                                />
                                <TextInput
                                    style={globalStyles.input}
                                    placeholder="Número de teléfono (opcional)"
                                    placeholderTextColor={Colors.textoSecundario}
                                    keyboardType="phone-pad"
                                    value={phoneNumber}
                                    onChangeText={setPhoneNumber}
                                />
                            </View>

                            {/* Campo Contraseña */}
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
                                    onChangeText={(text) => {
                                        setLocalError(null);
                                        setPassword(text);
                                    }}
                                />
                                <Pressable
                                    onPress={toggleShowPassword}
                                    hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                                >
                                    <Ionicons
                                        name={showPassword ? 'eye-off-outline' : 'eye-outline'}
                                        size={20}
                                        color={Colors.textoSecundario}
                                    />
                                </Pressable>
                            </View>

                            {/* Campo Confirmar Contraseña */}
                            <View style={globalStyles.inputContainer}>
                                <Ionicons
                                    name="shield-checkmark-outline"
                                    size={20}
                                    color={Colors.textoSecundario}
                                    style={globalStyles.inputIcon}
                                />
                                <TextInput
                                    style={globalStyles.input}
                                    placeholder="Confirmar contraseña"
                                    placeholderTextColor={Colors.textoSecundario}
                                    secureTextEntry={!showConfirmPassword}
                                    value={confirmPassword}
                                    onChangeText={(text) => {
                                        setLocalError(null);
                                        setConfirmPassword(text);
                                    }}
                                />
                                <Pressable
                                    onPress={toggleShowConfirmPassword}
                                    hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                                >
                                    <Ionicons
                                        name={showConfirmPassword ? 'eye-off-outline' : 'eye-outline'}
                                        size={20}
                                        color={Colors.textoSecundario}
                                    />
                                </Pressable>
                            </View>

                            <View style={{ marginTop: 6 }}>
                                {isLoading ? (
                                    <ActivityIndicator
                                        size="small"
                                        color={Colors.verdeEsmeralda}
                                        style={{ marginVertical: 10 }}
                                    />
                                ) : (
                                    <AuthButton label="Registrarse" onPress={handleRegister} />
                                )}
                            </View>

                            <View style={styles.divider}>
                                <View style={styles.dividerLine} />
                                <ThemeText variant="muted" style={{ marginHorizontal: 12 }}>
                                    O regístrate con
                                </ThemeText>
                                <View style={styles.dividerLine} />
                            </View>

                            <AuthButton
                                label="Continuar con Google"
                                variant="google"
                                onPress={handleGoogleRegister}
                            />

                            <View style={styles.loginContainer}>
                                <ThemeText variant="muted" style={{ fontSize: 14 }}>
                                    ¿Ya tienes cuenta?{' '}
                                </ThemeText>
                                <Pressable onPress={handleGoToLogin}>
                                    <ThemeText
                                        style={{
                                            fontSize: 14,
                                            fontWeight: '700',
                                            color: Colors.verdeEsmeralda,
                                        }}
                                    >
                                        Inicia sesión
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

export default RegisterScreen;

const styles = StyleSheet.create({
    topBar: {
        width: '100%',
        position: 'relative',
        minHeight: 36,
        zIndex: 2,
    },
    backButton: {
        position: 'absolute',
        top: 6,
        left: 0,
        paddingVertical: 4,
        paddingRight: 8,
    },
    header: {
        alignItems: 'center',
        marginBottom: 20,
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
    profileSectionLabel: {
        fontSize: 13,
        fontWeight: '700',
        color: Colors.azulInstitucional,
        marginBottom: 8,
    },
    profileTypeRow: {
        flexDirection: 'row',
        gap: 10,
        marginBottom: 14,
    },
    profileTypeCard: {
        flex: 1,
        backgroundColor: Colors.blanco,
        borderRadius: 14,
        paddingVertical: 12,
        paddingHorizontal: 10,
        borderWidth: 1.5,
        borderColor: Colors.separador,
        alignItems: 'center',
        gap: 3,
    },
    profileTypeCardActive: {
        borderColor: Colors.verdeEsmeralda,
        backgroundColor: '#ECF8F4',
    },
    profileTypeTitle: {
        fontSize: 13.5,
        fontWeight: '700',
        color: Colors.azulInstitucional,
        textAlign: 'center',
    },
    profileTypeTitleActive: {
        color: Colors.verdeEsmeralda,
    },
    profileTypeSub: {
        fontSize: 11.5,
        textAlign: 'center',
    },
    errorText: {
        color: '#B42318',
        backgroundColor: '#FEF3F2',
        padding: 10,
        borderRadius: 10,
        marginBottom: 14,
        fontWeight: '600',
    },
    divider: {
        flexDirection: 'row',
        alignItems: 'center',
        marginVertical: 20,
    },
    dividerLine: {
        flex: 1,
        height: 1,
        backgroundColor: Colors.separador,
    },
    loginContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        marginTop: 22,
    },
    civicaLogo: {
        width: 190,
        height: 56,
    },
});