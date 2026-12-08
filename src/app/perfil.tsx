import { useRouter } from "expo-router";
import { useState } from "react";
import {
    Alert,
    ScrollView,
    StyleSheet,
    Switch,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useApp } from "../context/AppContext";

export default function PerfilScreen() {
    const router = useRouter();
    const { user, reports, chimeActive, toggleChime, logout } = useApp() as any;

    const fullName =
        user?.name === "Abril" ? "Abril Dominguez" : user?.name || "Abril Dominguez";
    const initials = user?.initials || "AD";
    const email = user?.email || "abril@gmail.com";
    const neighborhood = user?.neighborhood || "Col. Centro · Nanchital";
    const route = user?.route || "Ruta 04";
    const totalReports = Array.isArray(reports) ? reports.length : 3;

    const [folioAlerts, setFolioAlerts] = useState<boolean>(true);
    const [anonymousMode, setAnonymousMode] = useState<boolean>(false);

    const handleLogout = () => {
        Alert.alert(
            "Cerrar sesión",
            "¿Seguro que deseas cerrar tu sesión en Nexo Ciudadano?",
            [
                { text: "Cancelar", style: "cancel" },
                {
                    text: "Cerrar sesión",
                    style: "destructive",
                    onPress: () => {
                        if (typeof logout === "function") {
                            logout();
                        }
                        router.replace("/");
                    },
                },
            ]
        );
    };

    return (
        <SafeAreaView style={styles.safeArea} edges={["top", "bottom"]}>
            {/* Encabezado superior */}
            <View style={styles.headerBar}>
                <TouchableOpacity
                    style={styles.backButton}
                    activeOpacity={0.75}
                    onPress={() => router.back()}
                >
                    <Text style={styles.backArrow}>←</Text>
                    <Text style={styles.headerTitle}>Perfil y configuración</Text>
                </TouchableOpacity>
            </View>

            <ScrollView
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
            >
                {/* Tarjeta de perfil */}
                <View style={styles.profileCard}>
                    <View style={styles.avatarCircle}>
                        <Text style={styles.avatarText}>{initials}</Text>
                    </View>

                    <View style={styles.profileInfo}>
                        <View style={styles.nameRow}>
                            <Text style={styles.userName} numberOfLines={1}>
                                {fullName}
                            </Text>
                            <View style={styles.roleBadge}>
                                <Text style={styles.roleBadgeText}>Ciudadano</Text>
                            </View>
                        </View>

                        <Text style={styles.userEmail} numberOfLines={1}>
                            {email}
                        </Text>
                        <Text style={styles.userStats} numberOfLines={1}>
                            {neighborhood.split("·")[0].trim()} · {totalReports} reportes enviados
                        </Text>
                    </View>
                </View>

                {/* Sección: Mi comunidad */}
                <View style={styles.sectionBlock}>
                    <Text style={styles.sectionLabel}>MI COMUNIDAD</Text>
                    <View style={styles.groupCard}>
                        <TouchableOpacity
                            style={styles.rowItem}
                            activeOpacity={0.75}
                            onPress={() =>
                                Alert.alert(
                                    "Colonia registrada",
                                    `${neighborhood} · ${route}`
                                )
                            }
                        >
                            <Text style={styles.rowIcon}>📍</Text>
                            <View style={styles.rowTextGroup}>
                                <Text style={styles.rowTitle}>Colonia registrada</Text>
                                <Text style={styles.rowSubtitle}>
                                    {neighborhood.split("·")[0].trim()} · {route}
                                </Text>
                            </View>
                            <Text style={styles.chevron}>›</Text>
                        </TouchableOpacity>

                        <View style={styles.divider} />

                        <TouchableOpacity
                            style={styles.rowItem}
                            activeOpacity={0.75}
                            onPress={() =>
                                Alert.alert(
                                    "Perfil Institucional",
                                    "Acceso prioritario para escuelas y comercios locales registrados."
                                )
                            }
                        >
                            <Text style={styles.rowIcon}>🎓</Text>
                            <View style={styles.rowTextGroup}>
                                <Text style={styles.rowTitle}>Perfil Institucional</Text>
                                <Text style={styles.rowSubtitle} numberOfLines={1}>
                                    Acceso prioritario para escuelas y com...
                                </Text>
                            </View>
                            <Text style={styles.chevron}>›</Text>
                        </TouchableOpacity>
                    </View>
                </View>

                {/* Sección: Preferencias */}
                <View style={styles.sectionBlock}>
                    <Text style={styles.sectionLabel}>PREFERENCIAS</Text>
                    <View style={styles.groupCard}>
                        <View style={styles.rowItem}>
                            <Text style={styles.rowIcon}>🔔</Text>
                            <View style={styles.rowTextGroup}>
                                <Text style={styles.rowTitle}>Alertas de recolección</Text>
                                <Text style={styles.rowSubtitle}>
                                    Avisos push de Campana Digital
                                </Text>
                            </View>
                            <Switch
                                value={!!chimeActive}
                                onValueChange={() => {
                                    if (typeof toggleChime === "function") toggleChime();
                                }}
                                trackColor={{ false: "#DCE3DF", true: "#1B7A6E" }}
                                thumbColor="#FFFFFF"
                            />
                        </View>

                        <View style={styles.divider} />

                        <View style={styles.rowItem}>
                            <Text style={styles.rowIcon}>📋</Text>
                            <View style={styles.rowTextGroup}>
                                <Text style={styles.rowTitle}>Estatus de folios</Text>
                                <Text style={styles.rowSubtitle}>
                                    Notificar cambios del semáforo SLA
                                </Text>
                            </View>
                            <Switch
                                value={folioAlerts}
                                onValueChange={setFolioAlerts}
                                trackColor={{ false: "#DCE3DF", true: "#1B7A6E" }}
                                thumbColor="#FFFFFF"
                            />
                        </View>

                        <View style={styles.divider} />

                        <View style={styles.rowItem}>
                            <Text style={styles.rowIcon}>🙈</Text>
                            <View style={styles.rowTextGroup}>
                                <Text style={styles.rowTitle}>Reportar como anónimo</Text>
                                <Text style={styles.rowSubtitle}>
                                    Ocultar tu nombre en reportes públicos
                                </Text>
                            </View>
                            <Switch
                                value={anonymousMode}
                                onValueChange={setAnonymousMode}
                                trackColor={{ false: "#DCE3DF", true: "#1B7A6E" }}
                                thumbColor="#FFFFFF"
                            />
                        </View>
                    </View>
                </View>

                {/* Sección: Soporte y legal */}
                <View style={styles.sectionBlock}>
                    <Text style={styles.sectionLabel}>SOPORTE Y LEGAL</Text>
                    <View style={styles.groupCard}>
                        <TouchableOpacity
                            style={styles.rowItem}
                            activeOpacity={0.75}
                            onPress={() =>
                                Alert.alert(
                                    "Ayuda y preguntas frecuentes",
                                    "Consulta cómo dar seguimiento a tu folio #REP-2026-XXXX y los tiempos de atención."
                                )
                            }
                        >
                            <Text style={styles.rowIcon}>❓</Text>
                            <View style={styles.rowTextGroup}>
                                <Text style={styles.rowTitle}>
                                    Ayuda y preguntas frecuentes
                                </Text>
                            </View>
                            <Text style={styles.chevron}>›</Text>
                        </TouchableOpacity>

                        <View style={styles.divider} />

                        <TouchableOpacity
                            style={styles.rowItem}
                            activeOpacity={0.75}
                            onPress={() =>
                                Alert.alert(
                                    "Aviso de privacidad",
                                    "Tus datos se utilizan únicamente para seguimiento de reportes ciudadanos."
                                )
                            }
                        >
                            <Text style={styles.rowIcon}>🛡️</Text>
                            <View style={styles.rowTextGroup}>
                                <Text style={styles.rowTitle}>Aviso de privacidad</Text>
                            </View>
                            <Text style={styles.chevron}>›</Text>
                        </TouchableOpacity>
                    </View>
                </View>

                {/* Botón Cerrar sesión */}
                <TouchableOpacity
                    style={styles.logoutButton}
                    activeOpacity={0.8}
                    onPress={handleLogout}
                >
                    <Text style={styles.logoutIcon}>↪</Text>
                    <Text style={styles.logoutText}>Cerrar sesión</Text>
                </TouchableOpacity>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: "#EEF5F0",
    },
    headerBar: {
        backgroundColor: "#FFFFFF",
        paddingHorizontal: 18,
        paddingVertical: 14,
        borderBottomWidth: 1,
        borderBottomColor: "#E4ECE7",
    },
    backButton: {
        flexDirection: "row",
        alignItems: "center",
        gap: 12,
    },
    backArrow: {
        fontSize: 20,
        fontWeight: "700",
        color: "#14261D",
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: "700",
        color: "#14261D",
    },
    scrollContent: {
        padding: 16,
        paddingBottom: 32,
        gap: 18,
    },
    profileCard: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#FFFFFF",
        borderRadius: 16,
        padding: 16,
        borderWidth: 1,
        borderColor: "#E3ECE6",
        gap: 14,
    },
    avatarCircle: {
        width: 54,
        height: 54,
        borderRadius: 27,
        backgroundColor: "#0B3B24",
        alignItems: "center",
        justifyContent: "center",
    },
    avatarText: {
        color: "#FFFFFF",
        fontSize: 18,
        fontWeight: "800",
    },
    profileInfo: {
        flex: 1,
        gap: 2,
    },
    nameRow: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 8,
    },
    userName: {
        fontSize: 16,
        fontWeight: "800",
        color: "#14261D",
        flexShrink: 1,
    },
    roleBadge: {
        backgroundColor: "#E3F2E8",
        paddingHorizontal: 9,
        paddingVertical: 3,
        borderRadius: 999,
    },
    roleBadgeText: {
        fontSize: 11,
        fontWeight: "700",
        color: "#1B7A6E",
    },
    userEmail: {
        fontSize: 13,
        color: "#55685E",
    },
    userStats: {
        fontSize: 12,
        color: "#6A7D73",
        marginTop: 1,
    },
    sectionBlock: {
        gap: 8,
    },
    sectionLabel: {
        fontSize: 11.5,
        fontWeight: "700",
        letterSpacing: 0.6,
        color: "#5E7267",
        paddingHorizontal: 2,
    },
    groupCard: {
        backgroundColor: "#FFFFFF",
        borderRadius: 16,
        borderWidth: 1,
        borderColor: "#E3ECE6",
        overflow: "hidden",
    },
    rowItem: {
        flexDirection: "row",
        alignItems: "center",
        paddingHorizontal: 14,
        paddingVertical: 14,
        gap: 12,
    },
    rowIcon: {
        fontSize: 17,
        width: 22,
        textAlign: "center",
    },
    rowTextGroup: {
        flex: 1,
        gap: 2,
    },
    rowTitle: {
        fontSize: 14.5,
        fontWeight: "700",
        color: "#14261D",
    },
    rowSubtitle: {
        fontSize: 12.5,
        color: "#607369",
    },
    chevron: {
        fontSize: 20,
        color: "#8B9E94",
        fontWeight: "600",
    },
    divider: {
        height: 1,
        backgroundColor: "#EEF3F0",
        marginLeft: 48,
    },
    logoutButton: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#FFFFFF",
        borderRadius: 14,
        borderWidth: 1,
        borderColor: "#F2D4D4",
        paddingVertical: 14,
        gap: 8,
        marginTop: 4,
    },
    logoutIcon: {
        fontSize: 16,
        fontWeight: "700",
        color: "#C62828",
    },
    logoutText: {
        fontSize: 14.5,
        fontWeight: "700",
        color: "#C62828",
    },
});
