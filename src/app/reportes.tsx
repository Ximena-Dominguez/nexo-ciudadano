import BottomNavBar from "@/components/BottomNavBar";
import { useRouter } from "expo-router";
import { useMemo, useState } from "react";
import {
    Alert,
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useApp } from "../context/AppContext";
<BottomNavBar activeTab="campana" />

type StatusFilter = "Todos" | "En revisión" | "Recibido";

const FILTERS: StatusFilter[] = ["Todos", "En revisión", "Recibido"];

export default function ReportesScreen() {
    const router = useRouter();
    const { user, logout, reports, affectedIds, toggleAffectReport } = useApp();

    const [selectedFilter, setSelectedFilter] = useState<StatusFilter>("Todos");
    const [showProfileCard, setShowProfileCard] = useState<boolean>(false);

    const displayName = user?.name ?? "Abril";
    const displayColony = user?.neighborhood ?? "Col. Centro · Nanchital";
    const displayInitials = user?.initials ?? "AD";
    const displayEmail = user?.email ?? "abril@nexociudadano.mx";
    const displayRoute = user?.route ?? "Ruta 04";
    const displaySchedule = user?.schedule ?? "07:30 - 09:00 a.m.";

    const myHistoryReports = useMemo(() => {
        const taggedMine = reports.filter((item: any) => {
            const author = String(item?.author ?? item?.createdBy ?? "").toLowerCase();
            const myName = displayName.toLowerCase();
            return (
                item?.isMine === true ||
                (myName && author.includes(myName)) ||
                !!affectedIds[item.id]
            );
        });

        // Si aún no hay reportes marcados como propios, muestra el historial inicial disponible
        const baseList = taggedMine.length > 0 ? taggedMine : reports;

        if (selectedFilter === "Todos") return baseList;
        return baseList.filter((item) => item.status === selectedFilter);
    }, [reports, affectedIds, displayName, selectedFilter]);

    const handleOpenNewReport = () => {
        setShowProfileCard(false);
        router.push("/crear-reporte");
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
                                <Text style={styles.headerTitle}>Mis reportes</Text>
                                <Text style={styles.headerSubtitle}>{displayColony}</Text>
                            </View>
                        </View>

                        <View style={styles.headerRight}>
                            <TouchableOpacity
                                style={styles.iconCircleBtn}
                                activeOpacity={0.75}
                                onPress={() =>
                                    Alert.alert(
                                        "Historial de folios",
                                        `Tienes ${myHistoryReports.length} reportes visibles en este filtro.`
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

                    {/* Tarjeta superior: acceso directo a Nuevo reporte */}
                    <View style={styles.newReportHero}>
                        <View style={styles.heroTextGroup}>
                            <Text style={styles.kicker}>HISTORIAL Y SEGUIMIENTO</Text>
                            <Text style={styles.heroTitle}>Consulta tus folios activos</Text>
                            <Text style={styles.heroDesc}>
                                Revisa el estado de tus reportes o levanta uno nuevo al instante.
                            </Text>
                        </View>

                        <TouchableOpacity
                            style={styles.newReportBtn}
                            activeOpacity={0.85}
                            onPress={handleOpenNewReport}
                        >
                            <Text style={styles.newReportBtnText}>⊕  Nuevo reporte</Text>
                        </TouchableOpacity>
                    </View>

                    {/* Filtros rápidos de estado */}
                    <View style={styles.filtersRow}>
                        {FILTERS.map((filterItem) => {
                            const active = selectedFilter === filterItem;
                            return (
                                <TouchableOpacity
                                    key={filterItem}
                                    style={[
                                        styles.filterChip,
                                        active && styles.filterChipActive,
                                    ]}
                                    activeOpacity={0.8}
                                    onPress={() => setSelectedFilter(filterItem)}
                                >
                                    <Text
                                        style={[
                                            styles.filterChipText,
                                            active && styles.filterChipTextActive,
                                        ]}
                                    >
                                        {filterItem}
                                    </Text>
                                </TouchableOpacity>
                            );
                        })}
                    </View>

                    {/* Encabezado de historial */}
                    <View style={styles.sectionHeader}>
                        <Text style={styles.sectionTitle}>Historial de reportes</Text>
                        <Text style={styles.sectionNote}>
                            {myHistoryReports.length}{" "}
                            {myHistoryReports.length === 1 ? "registro" : "registros"}
                        </Text>
                    </View>

                    {myHistoryReports.length === 0 ? (
                        <View style={styles.emptyCard}>
                            <Text style={styles.emptyTitle}>
                                No hay reportes en este estado
                            </Text>
                            <Text style={styles.emptyDesc}>
                                Cambia el filtro o crea un nuevo reporte ciudadano.
                            </Text>
                            <TouchableOpacity
                                style={styles.emptyActionBtn}
                                activeOpacity={0.85}
                                onPress={handleOpenNewReport}
                            >
                                <Text style={styles.emptyActionText}>⊕  Nuevo reporte</Text>
                            </TouchableOpacity>
                        </View>
                    ) : (
                        myHistoryReports.map((report) => {
                            const active = !!affectedIds[report.id];
                            const neighborsCount =
                                report.neighbors + (active && report.neighbors === 0 ? 1 : 0);

                            return (
                                <View key={report.id} style={styles.card}>
                                    <View style={styles.reportTop}>
                                        <Text style={styles.folioText}>{report.folio}</Text>
                                        <View
                                            style={[
                                                styles.badge,
                                                report.status === "En revisión"
                                                    ? styles.badgeReview
                                                    : styles.badgeReceived,
                                            ]}
                                        >
                                            <Text
                                                style={[
                                                    styles.badgeText,
                                                    report.status === "En revisión"
                                                        ? styles.badgeReviewText
                                                        : styles.badgeReceivedText,
                                                ]}
                                            >
                                                {report.status}
                                            </Text>
                                        </View>
                                    </View>

                                    <Text style={styles.reportTitle}>{report.title}</Text>
                                    <Text style={styles.reportMeta}>{report.meta}</Text>

                                    <View style={styles.reportFooter}>
                                        <Text style={styles.neighborsText}>
                                            {neighborsCount} vecinos
                                        </Text>
                                        <TouchableOpacity
                                            style={[
                                                styles.affectBtn,
                                                active && styles.affectBtnActive,
                                            ]}
                                            onPress={() => toggleAffectReport(report.id)}
                                        >
                                            <Text
                                                style={[
                                                    styles.affectBtnText,
                                                    active && styles.affectBtnTextActive,
                                                ]}
                                            >
                                                👍  También me afecta
                                            </Text>
                                        </TouchableOpacity>
                                    </View>
                                </View>
                            );
                        })
                    )}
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
                        onPress={() => setShowProfileCard(false)}
                    >
                        <Text style={[styles.navIcon, styles.navIconActive]}>📋</Text>
                        <Text style={[styles.navLabel, styles.navLabelActive]}>
                            Reportes
                        </Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={styles.navItem}
                        activeOpacity={0.75}
                        onPress={() => {
                            setShowProfileCard(false);
                            router.push("/estadisticas");
                        }}
                    >
                        <Text style={styles.navIcon}>📊</Text>
                        <Text style={styles.navLabel}>Estadísticas</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={styles.navItem}
                        activeOpacity={0.75}
                        onPress={() => {
                            setShowProfileCard(false);
                            router.push("/recoleccion");
                        }}
                    >
                        <Text style={styles.navIcon}>🚛</Text>
                        <Text style={styles.navLabel}>Recolección</Text>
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
    newReportHero: {
        backgroundColor: "#FFFFFF",
        borderRadius: 18,
        padding: 16,
        borderWidth: 1,
        borderColor: "#DCE6E3",
        borderLeftWidth: 5,
        borderLeftColor: "#1B7A6E",
        gap: 10,
    },
    heroTextGroup: {
        gap: 3,
    },
    kicker: {
        fontSize: 10.5,
        fontWeight: "800",
        letterSpacing: 0.7,
        color: "#1B7A6E",
    },
    heroTitle: {
        fontSize: 19,
        fontWeight: "800",
        color: "#102A43",
    },
    heroDesc: {
        fontSize: 12.5,
        color: "#5C6F82",
        lineHeight: 18,
    },
    newReportBtn: {
        backgroundColor: "#E5B53B",
        borderRadius: 12,
        paddingVertical: 12,
        alignItems: "center",
        justifyContent: "center",
    },
    newReportBtnText: {
        color: "#102A43",
        fontSize: 14,
        fontWeight: "700",
    },
    filtersRow: {
        flexDirection: "row",
        gap: 8,
    },
    filterChip: {
        flex: 1,
        paddingVertical: 8,
        borderRadius: 999,
        backgroundColor: "#FFFFFF",
        borderWidth: 1,
        borderColor: "#DCE6E3",
        alignItems: "center",
    },
    filterChipActive: {
        backgroundColor: "#1B7A6E",
        borderColor: "#1B7A6E",
    },
    filterChipText: {
        fontSize: 12,
        fontWeight: "700",
        color: "#102A43",
    },
    filterChipTextActive: {
        color: "#FFFFFF",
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
    emptyCard: {
        backgroundColor: "#FFFFFF",
        borderRadius: 16,
        padding: 18,
        borderWidth: 1,
        borderColor: "#DCE6E3",
        alignItems: "center",
        gap: 8,
    },
    emptyTitle: {
        fontSize: 14.5,
        fontWeight: "700",
        color: "#102A43",
    },
    emptyDesc: {
        fontSize: 12.5,
        color: "#5C6F82",
        textAlign: "center",
    },
    emptyActionBtn: {
        marginTop: 4,
        backgroundColor: "#E5B53B",
        borderRadius: 10,
        paddingVertical: 10,
        paddingHorizontal: 16,
    },
    emptyActionText: {
        fontSize: 13,
        fontWeight: "700",
        color: "#102A43",
    },
    card: {
        backgroundColor: "#FFFFFF",
        borderRadius: 16,
        padding: 14,
        borderWidth: 1,
        borderColor: "#DCE6E3",
        gap: 8,
    },
    reportTop: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
    },
    folioText: {
        fontSize: 11.5,
        fontWeight: "600",
        color: "#5C6F82",
    },
    badge: {
        paddingHorizontal: 8,
        paddingVertical: 2,
        borderRadius: 999,
    },
    badgeReview: {
        backgroundColor: "#FFF4D6",
    },
    badgeReceived: {
        backgroundColor: "#FDE8E8",
    },
    badgeText: {
        fontSize: 11,
        fontWeight: "700",
    },
    badgeReviewText: {
        color: "#8A6100",
    },
    badgeReceivedText: {
        color: "#9B1C1C",
    },
    reportTitle: {
        fontSize: 14,
        fontWeight: "700",
        color: "#102A43",
    },
    reportMeta: {
        fontSize: 12,
        color: "#5C6F82",
    },
    reportFooter: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        marginTop: 4,
    },
    neighborsText: {
        fontSize: 12,
        fontWeight: "600",
        color: "#5C6F82",
    },
    affectBtn: {
        backgroundColor: "#FFFFFF",
        borderWidth: 1,
        borderColor: "#DCE6E3",
        borderRadius: 999,
        paddingHorizontal: 11,
        paddingVertical: 5,
    },
    affectBtnActive: {
        backgroundColor: "#E6F4F1",
        borderColor: "#1B7A6E",
    },
    affectBtnText: {
        fontSize: 11.5,
        fontWeight: "600",
        color: "#102A43",
    },
    affectBtnTextActive: {
        color: "#1B7A6E",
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