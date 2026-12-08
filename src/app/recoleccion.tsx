import BottomNavBar from "@/components/BottomNavBar";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
    Alert,
    Image,
    ScrollView,
    StyleSheet,
    Switch,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useApp } from "../context/AppContext";
<BottomNavBar activeTab="campana" />

type DayKey = "Lun" | "Mar" | "Mié" | "Jue" | "Vie" | "Sáb" | "Dom";

interface ColonyRouteItem {
    id: string;
    colony: string;
    isCurrentColony?: boolean;
    scheduleText: string;
    status: "En ruta" | "Retraso" | "Programada";
}

interface CalendarRouteEntry {
    id: string;
    routeName: string;
    colony: string;
    timeWindow: string;
    days: DayKey[];
    status: "En ruta" | "Retraso" | "Programada";
}

const DAYS_OF_WEEK: DayKey[] = ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"];

const INITIAL_ROUTES: ColonyRouteItem[] = [
    {
        id: "1",
        colony: "Col. Centro",
        isCurrentColony: true,
        scheduleText: "Ruta 04 · Mar, Jue, Sáb · 07:30 a.m.",
        status: "En ruta",
    },
    {
        id: "2",
        colony: "Col. Guadalupe Tepeyac",
        scheduleText: "Ruta 02 · Lun, Mié, Vie · 08:00 a.m.",
        status: "Retraso",
    },
    {
        id: "3",
        colony: "Col. San Miguel Arcángel",
        scheduleText: "Ruta 07 · Mar, Jue, Sáb · 09:30 a.m.",
        status: "Programada",
    },
];

const CALENDAR_ROUTES: CalendarRouteEntry[] = [
    {
        id: "cal-1",
        routeName: "Ruta 02",
        colony: "Col. Guadalupe Tepeyac",
        timeWindow: "08:00 - 09:30 a.m.",
        days: ["Lun", "Mié", "Vie"],
        status: "Retraso",
    },
    {
        id: "cal-2",
        routeName: "Ruta 04",
        colony: "Col. Centro",
        timeWindow: "07:30 - 09:00 a.m.",
        days: ["Mar", "Jue", "Sáb"],
        status: "En ruta",
    },
    {
        id: "cal-3",
        routeName: "Ruta 07",
        colony: "Col. San Miguel Arcángel",
        timeWindow: "09:30 - 11:00 a.m.",
        days: ["Mar", "Jue", "Sáb"],
        status: "Programada",
    },
    {
        id: "cal-4",
        routeName: "Ruta 09",
        colony: "Zona Comercial y Mercados",
        timeWindow: "06:30 - 08:00 a.m.",
        days: ["Lun", "Mié", "Vie", "Dom"],
        status: "Programada",
    },
];

export default function RecoleccionScreen() {
    const router = useRouter();
    const { user, logout } = useApp();

    const [lastNoticeText, setLastNoticeText] = useState<string>(
        "Hace 8 min · Calle Hidalgo"
    );
    const [proximityAlerts, setProximityAlerts] = useState<boolean>(true);
    const [showProfileCard, setShowProfileCard] = useState<boolean>(false);
    const [selectedDay, setSelectedDay] = useState<DayKey>("Mar");

    const displayName = user?.name ?? "Abril";
    const displayColony = user?.neighborhood ?? "Col. Centro · Nanchital";
    const displayInitials = user?.initials ?? "AD";
    const displayEmail = user?.email ?? "abril@nexociudadano.mx";
    const displayRoute = user?.route ?? "Ruta 04";
    const displaySchedule = user?.schedule ?? "07:30 - 09:00 a.m.";

    const routesForSelectedDay = CALENDAR_ROUTES.filter((item) =>
        item.days.includes(selectedDay)
    );

    const handleRingBell = () => {
        const currentStreet = displayColony.includes("Centro")
            ? "Av. 18 de Marzo"
            : "Calle Principal";
        setLastNoticeText(`Justo ahora · ${currentStreet}`);
        Alert.alert(
            "Campana Digital activada",
            `Se notificó a los vecinos en ${currentStreet} (${displayColony}).`
        );
    };

    const handleToggleAlerts = (value: boolean) => {
        setProximityAlerts(value);
        Alert.alert(
            "Alertas por cercanía",
            value
                ? "Recibirás aviso push cuando el camión se acerque."
                : "Alertas por cercanía desactivadas."
        );
    };

    const handleLogout = () => {
        logout();
        setShowProfileCard(false);
        router.replace("/");
    };

    return (
        <SafeAreaView style={styles.safeArea} edges={["top", "bottom"]}>
            <View style={styles.container}>
                <ScrollView
                    contentContainerStyle={styles.scrollContent}
                    showsVerticalScrollIndicator={false}
                >
                    {/* Encabezado superior */}
                    <View style={styles.header}>
                        <View style={styles.headerLeft}>
                            <View style={styles.logoBox}>
                                <Image
                                    source={require("../../assets/images/logo-nexo.png")}
                                    style={styles.logoImage}
                                    resizeMode="contain"
                                />
                            </View>
                            <View>
                                <Text style={styles.headerTitle}>Recolección de residuos</Text>
                                <Text style={styles.headerSubtitle}>{displayColony}</Text>
                            </View>
                        </View>

                        <View style={styles.headerRight}>
                            <TouchableOpacity
                                style={styles.iconCircleBtn}
                                activeOpacity={0.75}
                                onPress={() =>
                                    Alert.alert(
                                        "Avisos de recolección",
                                        `Último registro: ${lastNoticeText}`
                                    )
                                }
                            >
                                <Text style={styles.iconCircleText}>🔔</Text>
                            </TouchableOpacity>

                            <TouchableOpacity
                                style={styles.avatarCircle}
                                activeOpacity={0.75}
                                onPress={() => setShowProfileCard((prev) => !prev)}
                            >
                                <Text style={styles.avatarText}>{displayInitials}</Text>
                            </TouchableOpacity>
                        </View>
                    </View>

                    {/* Tarjeta desplegable de Perfil semitransparente */}
                    {showProfileCard && (
                        <View style={styles.profileCard}>
                            <View style={styles.profileTop}>
                                <View style={styles.profileAvatarLg}>
                                    <Text style={styles.profileAvatarLgText}>
                                        {displayInitials}
                                    </Text>
                                </View>
                                <View style={styles.profileInfo}>
                                    <Text style={styles.profileName}>{displayName}</Text>
                                    <Text style={styles.profileEmail}>{displayEmail}</Text>
                                </View>
                                <TouchableOpacity onPress={() => setShowProfileCard(false)}>
                                    <Text style={styles.closeProfileText}>✕</Text>
                                </TouchableOpacity>
                            </View>

                            <View style={styles.profileMetaBox}>
                                <Text style={styles.profileDetail}>📍 {displayColony}</Text>
                                <Text style={styles.profileDetail}>
                                    🚛 {displayRoute} · {displaySchedule}
                                </Text>
                            </View>

                            <View style={styles.profileActions}>
                                <TouchableOpacity
                                    style={styles.secondaryBtn}
                                    onPress={() => setShowProfileCard(false)}
                                >
                                    <Text style={styles.secondaryBtnText}>Ocultar perfil</Text>
                                </TouchableOpacity>
                                <TouchableOpacity
                                    style={styles.logoutBtn}
                                    onPress={handleLogout}
                                >
                                    <Text style={styles.logoutBtnText}>Cerrar sesión</Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                    )}

                    {/* Tarjeta clara con acento verde esmeralda: Campana Digital */}
                    <View style={styles.chimeHeroCard}>
                        <View style={styles.chimeTopRow}>
                            <Text style={styles.chimeKicker}>CAMPANA DIGITAL</Text>
                            <View style={styles.chimeBellCircle}>
                                <Text style={styles.chimeBellIcon}>🔔</Text>
                            </View>
                        </View>

                        <Text style={styles.chimeHeading}>¿Ya pasó el camión?</Text>
                        <Text style={styles.chimeDescription}>
                            Marca el paso del recolector en tu calle para avisar a tus vecinos en
                            tiempo real.
                        </Text>

                        <TouchableOpacity
                            style={styles.chimeActionBtn}
                            activeOpacity={0.85}
                            onPress={handleRingBell}
                        >
                            <Text style={styles.chimeActionText}>📣  Tocar Campana Digital</Text>
                        </TouchableOpacity>

                        <View style={styles.chimeFooter}>
                            <Text style={styles.chimeFooterLabel}>Último aviso vecinal</Text>
                            <Text style={styles.chimeFooterValue}>{lastNoticeText}</Text>
                        </View>
                    </View>

                    {/* Banner amarillo de aviso operativo */}
                    <View style={styles.warningBanner}>
                        <Text style={styles.warningIcon}>⚠️</Text>
                        <View style={styles.warningTextGroup}>
                            <Text style={styles.warningTitle}>Aviso operativo · Ruta 02</Text>
                            <Text style={styles.warningDesc}>
                                Retraso estimado de 25 min en Col. Guadalupe Tepeyac por desvío
                                vial en Av. Juárez.
                            </Text>
                        </View>
                    </View>

                    {/* Switch de Alertas por cercanía */}
                    <View style={styles.switchCard}>
                        <View style={styles.switchLeft}>
                            <View style={styles.switchIconBox}>
                                <Text style={styles.switchIcon}>➤</Text>
                            </View>
                            <View style={styles.switchTextGroup}>
                                <Text style={styles.switchTitle}>Alertas por cercanía</Text>
                                <Text style={styles.switchDesc}>
                                    Recibe aviso push al acercarse el camión
                                </Text>
                            </View>
                        </View>

                        <Switch
                            value={proximityAlerts}
                            onValueChange={handleToggleAlerts}
                            trackColor={{ false: "#CBD5E1", true: "#1B7A6E" }}
                            thumbColor="#FFFFFF"
                        />
                    </View>

                    {/* Rutas por colonia */}
                    <View style={styles.sectionHeader}>
                        <Text style={styles.sectionTitle}>Rutas por colonia</Text>
                        <Text style={styles.sectionNote}>Horarios estimados</Text>
                    </View>

                    {INITIAL_ROUTES.map((routeItem) => {
                        const isEnRuta = routeItem.status === "En ruta";
                        const isRetraso = routeItem.status === "Retraso";

                        return (
                            <View key={routeItem.id} style={styles.routeCard}>
                                <View style={styles.routeLeft}>
                                    <View style={styles.colonyTitleRow}>
                                        <Text style={styles.colonyName}>{routeItem.colony}</Text>
                                        {routeItem.isCurrentColony && (
                                            <View style={styles.currentColonyChip}>
                                                <Text style={styles.currentColonyText}>
                                                    Tu colonia
                                                </Text>
                                            </View>
                                        )}
                                    </View>
                                    <Text style={styles.routeSchedule}>{routeItem.scheduleText}</Text>
                                </View>

                                <View
                                    style={[
                                        styles.routeStatusChip,
                                        isEnRuta && styles.chipEnRuta,
                                        isRetraso && styles.chipRetraso,
                                        !isEnRuta && !isRetraso && styles.chipProgramada,
                                    ]}
                                >
                                    <Text
                                        style={[
                                            styles.routeStatusText,
                                            isEnRuta && styles.chipEnRutaText,
                                            isRetraso && styles.chipRetrasoText,
                                            !isEnRuta && !isRetraso && styles.chipProgramadaText,
                                        ]}
                                    >
                                        {routeItem.status}
                                    </Text>
                                </View>
                            </View>
                        );
                    })}

                    {/* Calendario semanal de rutas */}
                    <View style={styles.sectionHeader}>
                        <Text style={styles.sectionTitle}>Calendario de rutas</Text>
                        <Text style={styles.sectionNote}>Día: {selectedDay}</Text>
                    </View>

                    <View style={styles.calendarCard}>
                        <View style={styles.daysRow}>
                            {DAYS_OF_WEEK.map((day) => {
                                const isSelected = day === selectedDay;
                                const hasRoutes = CALENDAR_ROUTES.some((r) =>
                                    r.days.includes(day)
                                );
                                return (
                                    <TouchableOpacity
                                        key={day}
                                        style={[
                                            styles.dayPill,
                                            isSelected && styles.dayPillActive,
                                        ]}
                                        activeOpacity={0.8}
                                        onPress={() => setSelectedDay(day)}
                                    >
                                        <Text
                                            style={[
                                                styles.dayPillText,
                                                isSelected && styles.dayPillTextActive,
                                            ]}
                                        >
                                            {day}
                                        </Text>
                                        <View
                                            style={[
                                                styles.dayDot,
                                                hasRoutes ? styles.dayDotActive : styles.dayDotInactive,
                                                isSelected && styles.dayDotSelected,
                                            ]}
                                        />
                                    </TouchableOpacity>
                                );
                            })}
                        </View>

                        {routesForSelectedDay.length === 0 ? (
                            <Text style={styles.emptyCalendarText}>
                                Sin rutas programadas para {selectedDay}.
                            </Text>
                        ) : (
                            <View style={styles.calendarRoutesList}>
                                {routesForSelectedDay.map((entry) => (
                                    <View key={entry.id} style={styles.calendarRouteRow}>
                                        <View style={styles.calendarRouteInfo}>
                                            <Text style={styles.calendarRouteTitle}>
                                                {entry.routeName} · {entry.colony}
                                            </Text>
                                            <Text style={styles.calendarRouteTime}>
                                                {entry.timeWindow} · {entry.days.join(", ")}
                                            </Text>
                                        </View>
                                        <View style={styles.calendarBadge}>
                                            <Text style={styles.calendarBadgeText}>
                                                {entry.status}
                                            </Text>
                                        </View>
                                    </View>
                                ))}
                            </View>
                        )}
                    </View>
                </ScrollView>

                {/* Barra inferior */}
                <View style={styles.bottomNav}>
                    <TouchableOpacity
                        style={styles.navItem}
                        activeOpacity={0.75}
                        onPress={() => {
                            setShowProfileCard(false);
                            router.replace("/dashboard");
                        }}
                    >
                        <Text style={styles.navIcon}>🏠</Text>
                        <Text style={styles.navLabel}>Inicio</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={styles.navItem}
                        activeOpacity={0.75}
                        onPress={() => {
                            setShowProfileCard(false);
                            router.replace("/dashboard");
                        }}
                    >
                        <Text style={styles.navIcon}>📋</Text>
                        <Text style={styles.navLabel}>Reportes</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={styles.navItem}
                        activeOpacity={0.75}
                        onPress={() =>
                            Alert.alert("Estadísticas", "Consulta el resumen desde Inicio.")
                        }
                    >
                        <Text style={styles.navIcon}>📊</Text>
                        <Text style={styles.navLabel}>Estadísticas</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={styles.navItem}
                        activeOpacity={0.75}
                        onPress={() => setShowProfileCard(false)}
                    >
                        <Text style={[styles.navIcon, styles.navIconActive]}>🚛</Text>
                        <Text style={[styles.navLabel, styles.navLabelActive]}>
                            Recolección
                        </Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={styles.navItem}
                        activeOpacity={0.75}
                        onPress={() => setShowProfileCard((prev) => !prev)}
                    >
                        <Text
                            style={[
                                styles.navIcon,
                                showProfileCard && styles.navIconActive,
                            ]}
                        >
                            👤
                        </Text>
                        <Text
                            style={[
                                styles.navLabel,
                                showProfileCard && styles.navLabelActive,
                            ]}
                        >
                            Perfil
                        </Text>
                    </TouchableOpacity>
                </View>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: "#E6F4F0",
    },
    container: {
        flex: 1,
    },
    scrollContent: {
        paddingHorizontal: 16,
        paddingTop: 14,
        paddingBottom: 92,
        gap: 14,
    },
    header: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        paddingBottom: 6,
    },
    headerLeft: {
        flexDirection: "row",
        alignItems: "center",
        gap: 10,
    },
    logoBox: {
        width: 42,
        height: 42,
        borderRadius: 11,
        backgroundColor: "#FFFFFF",
        borderWidth: 1,
        borderColor: "#D2E6E0",
        alignItems: "center",
        justifyContent: "center",
        padding: 4,
    },
    logoImage: {
        width: "100%",
        height: "100%",
    },
    headerTitle: {
        fontSize: 16,
        fontWeight: "800",
        color: "#102A43",
    },
    headerSubtitle: {
        fontSize: 11.5,
        color: "#5C6F82",
    },
    headerRight: {
        flexDirection: "row",
        alignItems: "center",
        gap: 8,
    },
    iconCircleBtn: {
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: "#FFFFFF",
        borderWidth: 1,
        borderColor: "#DCE6E3",
        alignItems: "center",
        justifyContent: "center",
    },
    iconCircleText: {
        fontSize: 13,
    },
    avatarCircle: {
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: "#1B7A6E",
        alignItems: "center",
        justifyContent: "center",
    },
    avatarText: {
        color: "#FFFFFF",
        fontWeight: "700",
        fontSize: 11.5,
    },
    profileCard: {
        backgroundColor: "rgba(255, 255, 255, 0.86)",
        borderRadius: 16,
        padding: 14,
        borderWidth: 1,
        borderColor: "rgba(27, 122, 110, 0.35)",
        gap: 10,
    },
    profileTop: {
        flexDirection: "row",
        alignItems: "center",
        gap: 10,
    },
    profileAvatarLg: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: "#1B7A6E",
        alignItems: "center",
        justifyContent: "center",
    },
    profileAvatarLgText: {
        color: "#FFFFFF",
        fontWeight: "700",
        fontSize: 15,
    },
    profileInfo: {
        flex: 1,
    },
    profileName: {
        fontSize: 15,
        fontWeight: "700",
        color: "#102A43",
    },
    profileEmail: {
        fontSize: 12,
        color: "#5C6F82",
    },
    closeProfileText: {
        fontSize: 15,
        fontWeight: "700",
        color: "#5C6F82",
        paddingHorizontal: 4,
    },
    profileMetaBox: {
        backgroundColor: "rgba(244, 248, 247, 0.78)",
        borderRadius: 10,
        padding: 10,
        gap: 4,
    },
    profileDetail: {
        fontSize: 12,
        color: "#243B53",
        fontWeight: "500",
    },
    profileActions: {
        flexDirection: "row",
        gap: 8,
    },
    secondaryBtn: {
        flex: 1,
        backgroundColor: "rgba(244, 247, 246, 0.88)",
        borderWidth: 1,
        borderColor: "#DCE6E3",
        borderRadius: 10,
        paddingVertical: 9,
        alignItems: "center",
    },
    secondaryBtnText: {
        fontSize: 12.5,
        fontWeight: "600",
        color: "#102A43",
    },
    logoutBtn: {
        flex: 1,
        backgroundColor: "rgba(253, 232, 232, 0.9)",
        borderWidth: 1,
        borderColor: "#F8B4B4",
        borderRadius: 10,
        paddingVertical: 9,
        alignItems: "center",
    },
    logoutBtnText: {
        fontSize: 12.5,
        fontWeight: "700",
        color: "#9B1C1C",
    },
    chimeHeroCard: {
        backgroundColor: "#FFFFFF",
        borderRadius: 18,
        padding: 16,
        borderWidth: 1,
        borderColor: "#DCE6E3",
        borderLeftWidth: 5,
        borderLeftColor: "#1B7A6E",
        gap: 8,
    },
    chimeTopRow: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
    },
    chimeKicker: {
        fontSize: 10.5,
        fontWeight: "800",
        letterSpacing: 0.7,
        color: "#1B7A6E",
    },
    chimeBellCircle: {
        width: 34,
        height: 34,
        borderRadius: 17,
        backgroundColor: "#E6F4F1",
        alignItems: "center",
        justifyContent: "center",
    },
    chimeBellIcon: {
        fontSize: 15,
    },
    chimeHeading: {
        fontSize: 21,
        fontWeight: "800",
        color: "#102A43",
    },
    chimeDescription: {
        fontSize: 13,
        color: "#243B53",
        lineHeight: 18,
        marginBottom: 4,
    },
    chimeActionBtn: {
        backgroundColor: "#E5B53B",
        borderRadius: 12,
        paddingVertical: 13,
        alignItems: "center",
        justifyContent: "center",
        marginVertical: 2,
    },
    chimeActionText: {
        color: "#102A43",
        fontSize: 14,
        fontWeight: "800",
    },
    chimeFooter: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        borderTopWidth: 1,
        borderTopColor: "#E6EFEA",
        paddingTop: 10,
        marginTop: 4,
    },
    chimeFooterLabel: {
        fontSize: 11.5,
        color: "#5C6F82",
    },
    chimeFooterValue: {
        fontSize: 11.5,
        fontWeight: "700",
        color: "#102A43",
    },
    warningBanner: {
        flexDirection: "row",
        alignItems: "flex-start",
        backgroundColor: "#FFF3CD",
        borderRadius: 14,
        borderWidth: 1,
        borderColor: "#F3D37A",
        padding: 12,
        gap: 10,
    },
    warningIcon: {
        fontSize: 15,
        marginTop: 1,
    },
    warningTextGroup: {
        flex: 1,
        gap: 2,
    },
    warningTitle: {
        fontSize: 12.5,
        fontWeight: "800",
        color: "#6E4C00",
    },
    warningDesc: {
        fontSize: 12,
        color: "#7C5806",
        lineHeight: 17,
    },
    switchCard: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        backgroundColor: "#FFFFFF",
        borderRadius: 14,
        borderWidth: 1,
        borderColor: "#DCE6E3",
        padding: 12,
        gap: 10,
    },
    switchLeft: {
        flexDirection: "row",
        alignItems: "center",
        flex: 1,
        gap: 10,
    },
    switchIconBox: {
        width: 34,
        height: 34,
        borderRadius: 9,
        backgroundColor: "#F4F7F6",
        borderWidth: 1,
        borderColor: "#DCE6E3",
        alignItems: "center",
        justifyContent: "center",
    },
    switchIcon: {
        fontSize: 13,
        color: "#1B7A6E",
        fontWeight: "700",
    },
    switchTextGroup: {
        flex: 1,
        gap: 1,
    },
    switchTitle: {
        fontSize: 13.5,
        fontWeight: "700",
        color: "#102A43",
    },
    switchDesc: {
        fontSize: 11.5,
        color: "#5C6F82",
    },
    sectionHeader: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        marginTop: 2,
    },
    sectionTitle: {
        fontSize: 15,
        fontWeight: "800",
        color: "#102A43",
    },
    sectionNote: {
        fontSize: 11.5,
        color: "#5C6F82",
    },
    routeCard: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        backgroundColor: "#FFFFFF",
        borderRadius: 14,
        borderWidth: 1,
        borderColor: "#DCE6E3",
        padding: 13,
        gap: 8,
    },
    routeLeft: {
        flex: 1,
        gap: 3,
    },
    colonyTitleRow: {
        flexDirection: "row",
        alignItems: "center",
        flexWrap: "wrap",
        gap: 6,
    },
    colonyName: {
        fontSize: 14,
        fontWeight: "700",
        color: "#102A43",
    },
    currentColonyChip: {
        backgroundColor: "#E6F4F1",
        paddingHorizontal: 7,
        paddingVertical: 2,
        borderRadius: 6,
    },
    currentColonyText: {
        fontSize: 10,
        fontWeight: "700",
        color: "#1B7A6E",
    },
    routeSchedule: {
        fontSize: 11.5,
        color: "#5C6F82",
    },
    routeStatusChip: {
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 999,
    },
    chipEnRuta: {
        backgroundColor: "#D8F2EC",
    },
    chipRetraso: {
        backgroundColor: "#FFF0C2",
    },
    chipProgramada: {
        backgroundColor: "#EDF2F7",
    },
    routeStatusText: {
        fontSize: 11,
        fontWeight: "700",
    },
    chipEnRutaText: {
        color: "#145A50",
    },
    chipRetrasoText: {
        color: "#8A6100",
    },
    chipProgramadaText: {
        color: "#475569",
    },
    calendarCard: {
        backgroundColor: "#FFFFFF",
        borderRadius: 16,
        borderWidth: 1,
        borderColor: "#DCE6E3",
        padding: 13,
        gap: 12,
    },
    daysRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        gap: 4,
    },
    dayPill: {
        flex: 1,
        alignItems: "center",
        paddingVertical: 8,
        borderRadius: 10,
        backgroundColor: "#F4F7F6",
        borderWidth: 1,
        borderColor: "#DCE6E3",
        gap: 4,
    },
    dayPillActive: {
        backgroundColor: "#1B7A6E",
        borderColor: "#1B7A6E",
    },
    dayPillText: {
        fontSize: 11.5,
        fontWeight: "700",
        color: "#102A43",
    },
    dayPillTextActive: {
        color: "#FFFFFF",
    },
    dayDot: {
        width: 5,
        height: 5,
        borderRadius: 2.5,
    },
    dayDotActive: {
        backgroundColor: "#E5B53B",
    },
    dayDotInactive: {
        backgroundColor: "transparent",
    },
    dayDotSelected: {
        backgroundColor: "#FFFFFF",
    },
    calendarRoutesList: {
        gap: 8,
    },
    calendarRouteRow: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        backgroundColor: "#F8FBFA",
        borderRadius: 11,
        borderWidth: 1,
        borderColor: "#E2ECE9",
        padding: 10,
        gap: 8,
    },
    calendarRouteInfo: {
        flex: 1,
        gap: 2,
    },
    calendarRouteTitle: {
        fontSize: 13,
        fontWeight: "700",
        color: "#102A43",
    },
    calendarRouteTime: {
        fontSize: 11.5,
        color: "#5C6F82",
    },
    calendarBadge: {
        backgroundColor: "#E6F4F1",
        paddingHorizontal: 8,
        paddingVertical: 3,
        borderRadius: 999,
    },
    calendarBadgeText: {
        fontSize: 10.5,
        fontWeight: "700",
        color: "#1B7A6E",
    },
    emptyCalendarText: {
        fontSize: 12.5,
        color: "#5C6F82",
        textAlign: "center",
        paddingVertical: 8,
    },
    bottomNav: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-around",
        backgroundColor: "#FFFFFF",
        borderTopWidth: 1,
        borderTopColor: "#DCE6E3",
        paddingVertical: 8,
        paddingHorizontal: 4,
    },
    navItem: {
        alignItems: "center",
        justifyContent: "center",
        paddingVertical: 2,
        paddingHorizontal: 6,
        gap: 2,
    },
    navIcon: {
        fontSize: 17,
        opacity: 0.65,
    },
    navIconActive: {
        opacity: 1,
    },
    navLabel: {
        fontSize: 10.5,
        fontWeight: "600",
        color: "#5C6F82",
    },
    navLabelActive: {
        color: "#1B7A6E",
        fontWeight: "700",
    },
});