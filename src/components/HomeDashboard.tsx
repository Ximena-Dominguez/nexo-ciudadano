import BottomNavBar from "@/components/BottomNavBar";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
    Alert,
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useApp } from "../context/AppContext";

export default function HomeDashboardScreen() {
    const router = useRouter();
    const {
        user,
        logout,
        reports,
        affectedIds,
        toggleAffectReport,
    } = useApp();

    const [showProfileCard, setShowProfileCard] = useState<boolean>(false);
    const [folioQuery, setFolioQuery] = useState<string>("");

    const displayName = user?.name ?? "Abril";
    const displayNeighborhood = user?.neighborhood ?? "Col. Centro · Nanchital";
    const displayInitials = user?.initials ?? "AD";
    const displayEmail = user?.email ?? "abril@nexociudadano.mx";
    const displayRoute = user?.route ?? "Ruta 04";
    const displaySchedule = user?.schedule ?? "07:30 - 09:00 a.m.";

    const normalizedFolio = folioQuery.trim().toLowerCase();
    const visibleReports = normalizedFolio
        ? reports.filter((report) =>
            String(report.folio ?? "")
                .toLowerCase()
                .includes(normalizedFolio)
        )
        : reports;

    const toggleMiniMenu = () => {
        setShowProfileCard((prev) => !prev);
    };

    const handleLogout = () => {
        logout();
        setShowProfileCard(false);
        router.replace("/");
    };

    const handleOpenNewReport = () => {
        setShowProfileCard(false);
        router.push("/crear-reporte");
    };

    const handleLookupFolio = () => {
        const query = folioQuery.trim();
        if (!query) {
            Alert.alert("Consultar folio", "Escribe un número de folio para buscarlo.");
            return;
        }

        const exactOrMatch = reports.find((report) =>
            String(report.folio ?? "")
                .toLowerCase()
                .includes(query.toLowerCase())
        );

        if (!exactOrMatch) {
            Alert.alert(
                "Folio no encontrado",
                `No se encontró ningún reporte con el folio "${query}".`
            );
            return;
        }

        Alert.alert(
            `Folio ${exactOrMatch.folio}`,
            `${exactOrMatch.title}\nEstado: ${exactOrMatch.status}\n${exactOrMatch.meta}`
        );
    };

    return (
        <SafeAreaView style={styles.safeArea} edges={["top", "bottom"]}>
            <View style={styles.container}>
                <ScrollView
                    contentContainerStyle={styles.scrollContent}
                    showsVerticalScrollIndicator={false}
                >
                    {/* Encabezado */}
                    <View style={styles.header}>
                        <View style={styles.userRow}>
                            <View style={styles.logoBox}>
                                <Image
                                    source={require("../../assets/images/logo-nexo.png")}
                                    style={styles.logoImage}
                                    resizeMode="contain"
                                />
                            </View>
                            <View>
                                <Text style={styles.greeting}>Hola, {displayName}</Text>
                                <Text style={styles.location}>{displayNeighborhood}</Text>
                            </View>
                        </View>

                        <View style={styles.headerRight}>
                            <TouchableOpacity
                                style={styles.bellIconBtn}
                                onPress={() => Alert.alert("Avisos", "Sin notificaciones nuevas")}
                            >
                                <Text style={styles.bellIconText}>🔔</Text>
                            </TouchableOpacity>
                            <TouchableOpacity
                                style={styles.avatar}
                                activeOpacity={0.75}
                                onPress={toggleMiniMenu}
                                hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                            >
                                <Text style={styles.avatarText}>{displayInitials}</Text>
                            </TouchableOpacity>
                        </View>
                    </View>

                    {/* Tarjeta desplegable del botón de iniciales (AB / AD) */}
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
                                <TouchableOpacity
                                    onPress={() => {
                                        setShowProfileCard(false);
                                    }}
                                >
                                    <Text style={styles.closeProfileText}>✕</Text>
                                </TouchableOpacity>
                            </View>

                            <View style={styles.profileMetaBox}>
                                <Text style={styles.profileDetail}>📍 {displayNeighborhood}</Text>
                                <Text style={styles.profileDetail}>
                                    🚛 {displayRoute} · {displaySchedule}
                                </Text>
                            </View>

                            <View style={styles.profileActions}>
                                <TouchableOpacity
                                    style={styles.secondaryBtn}
                                    onPress={() => {
                                        setShowProfileCard(false);
                                        router.push("/perfil");
                                    }}
                                >
                                    <Text style={styles.secondaryBtnText}>Ir a perfil</Text>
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

                    {/* Panel claro con acento verde esmeralda */}
                    <View style={styles.helpDeskCard}>
                        <Text style={styles.kicker}>MESA DE AYUDA CIUDADANA</Text>
                        <Text style={styles.helpTitle}>Reporta una falla</Text>
                        <Text style={styles.helpDesc}>
                            Alumbrado, baches o basura con foto y folio único de seguimiento
                        </Text>
                        <TouchableOpacity
                            style={styles.newReportBtn}
                            activeOpacity={0.85}
                            onPress={handleOpenNewReport}
                        >
                            <Text style={styles.newReportBtnText}>⊕  Nuevo reporte</Text>
                        </TouchableOpacity>
                    </View>

                    {/* Recolección hoy */}
                    <View style={styles.card}>
                        <View style={styles.collectionTop}>
                            <View style={styles.collectionLeft}>
                                <View style={styles.truckBadge}>
                                    <Text style={styles.truckIcon}>🚛</Text>
                                </View>
                                <View>
                                    <Text style={styles.cardTitle}>Recolección hoy</Text>
                                    <Text style={styles.cardSubtitle}>
                                        {displayRoute} · {displaySchedule}
                                    </Text>
                                </View>
                            </View>
                            <View style={styles.statusChip}>
                                <Text style={styles.statusChipText}>En ruta</Text>
                            </View>
                        </View>

                        <TouchableOpacity
                            style={styles.chimeBtn}
                            onPress={() => router.push("/recoleccion")}
                        >
                            <Text style={styles.chimeBtnText}>
                                🔔  Campana Digital: avisar paso del camión
                            </Text>
                        </TouchableOpacity>
                    </View>

                    {/* Consultar folio de reporte */}
                    <View style={styles.folioLookupCard}>
                        <Text style={styles.folioLookupTitle}>Consultar folio</Text>
                        <View style={styles.folioLookupRow}>
                            <TextInput
                                value={folioQuery}
                                onChangeText={setFolioQuery}
                                placeholder="Buscar folio (ej. REP-2026-001)"
                                placeholderTextColor="#7B8E9E"
                                autoCapitalize="characters"
                                onSubmitEditing={handleLookupFolio}
                                style={styles.folioInput}
                            />
                            <TouchableOpacity
                                style={styles.lookupBtn}
                                activeOpacity={0.8}
                                onPress={handleLookupFolio}
                            >
                                <Text style={styles.lookupBtnText}>Buscar</Text>
                            </TouchableOpacity>
                            {folioQuery.length > 0 && (
                                <TouchableOpacity
                                    style={styles.clearFolioBtn}
                                    activeOpacity={0.8}
                                    onPress={() => setFolioQuery("")}
                                >
                                    <Text style={styles.clearFolioText}>✕</Text>
                                </TouchableOpacity>
                            )}
                        </View>
                    </View>

                    {/* Reportes en tu colonia */}
                    <View style={styles.sectionHeader}>
                        <Text style={styles.sectionTitle}>Reportes en tu colonia</Text>
                        <TouchableOpacity onPress={() => router.push("/reportes")}>
                            <Text style={styles.seeAllText}>Ver todos</Text>
                        </TouchableOpacity>
                    </View>

                    {visibleReports.length === 0 ? (
                        <View style={styles.card}>
                            <Text style={styles.reportMeta}>
                                No hay reportes que coincidan con "{folioQuery.trim()}".
                            </Text>
                        </View>
                    ) : (
                        visibleReports.map((report) => {
                            const active = !!affectedIds[report.id];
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
                                            {report.neighbors} vecinos
                                        </Text>
                                        <TouchableOpacity
                                            style={[styles.affectBtn, active && styles.affectBtnActive]}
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

                {/* Barra inferior compartida */}
                <BottomNavBar
                    activeTab="inicio"
                    onSelectTab={() => setShowProfileCard(false)}
                />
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
        paddingTop: 22,
        paddingBottom: 92,
        gap: 14,
    },
    header: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        marginTop: 4,
    },
    userRow: {
        flexDirection: "row",
        alignItems: "center",
        gap: 10,
    },
    logoBox: {
        width: 46,
        height: 46,
        borderRadius: 12,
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
    greeting: {
        fontSize: 17,
        fontWeight: "700",
        color: "#102A43",
    },
    location: {
        fontSize: 12,
        color: "#5C6F82",
    },
    headerRight: {
        flexDirection: "row",
        alignItems: "center",
        gap: 8,
    },
    bellIconBtn: {
        width: 34,
        height: 34,
        borderRadius: 17,
        backgroundColor: "#FFFFFF",
        borderWidth: 1,
        borderColor: "#D2E6E0",
        alignItems: "center",
        justifyContent: "center",
    },
    bellIconText: {
        fontSize: 14,
    },
    avatar: {
        width: 34,
        height: 34,
        borderRadius: 17,
        backgroundColor: "#1B7A6E",
        alignItems: "center",
        justifyContent: "center",
    },
    avatarText: {
        color: "#FFFFFF",
        fontWeight: "700",
        fontSize: 12,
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
    helpDeskCard: {
        backgroundColor: "#ECF8F4",
        borderRadius: 18,
        padding: 16,
        borderWidth: 1,
        borderColor: "#B7DFD4",
        borderLeftWidth: 5,
        borderLeftColor: "#1B7A6E",
    },
    kicker: {
        fontSize: 10.5,
        fontWeight: "800",
        letterSpacing: 0.7,
        color: "#1B7A6E",
        marginBottom: 4,
    },
    helpTitle: {
        fontSize: 21,
        fontWeight: "800",
        color: "#102A43",
        marginBottom: 4,
    },
    helpDesc: {
        fontSize: 13,
        color: "#243B53",
        lineHeight: 18,
        marginBottom: 14,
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
    card: {
        backgroundColor: "#FFFFFF",
        borderRadius: 16,
        padding: 14,
        borderWidth: 1,
        borderColor: "#DCE6E3",
        gap: 8,
    },
    collectionTop: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
    },
    collectionLeft: {
        flexDirection: "row",
        alignItems: "center",
        gap: 10,
    },
    truckBadge: {
        width: 38,
        height: 38,
        borderRadius: 10,
        backgroundColor: "#E6F4F1",
        alignItems: "center",
        justifyContent: "center",
    },
    truckIcon: {
        fontSize: 18,
    },
    cardTitle: {
        fontSize: 14,
        fontWeight: "700",
        color: "#102A43",
    },
    cardSubtitle: {
        fontSize: 12,
        color: "#5C6F82",
    },
    statusChip: {
        backgroundColor: "#E6F4F1",
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 999,
    },
    statusChipText: {
        color: "#1B7A6E",
        fontSize: 11,
        fontWeight: "700",
    },
    chimeBtn: {
        backgroundColor: "#F4F7F6",
        borderRadius: 10,
        paddingVertical: 9,
        paddingHorizontal: 12,
        borderWidth: 1,
        borderColor: "#DCE6E3",
        alignItems: "center",
    },
    chimeBtnText: {
        fontSize: 12.5,
        fontWeight: "600",
        color: "#102A43",
    },
    folioLookupCard: {
        backgroundColor: "#FFFFFF",
        borderRadius: 16,
        padding: 12,
        borderWidth: 1,
        borderColor: "#DCE6E3",
        gap: 8,
    },
    folioLookupTitle: {
        fontSize: 13,
        fontWeight: "700",
        color: "#102A43",
    },
    folioLookupRow: {
        flexDirection: "row",
        alignItems: "center",
        gap: 8,
    },
    folioInput: {
        flex: 1,
        backgroundColor: "#F4F7F6",
        borderWidth: 1,
        borderColor: "#DCE6E3",
        borderRadius: 10,
        paddingHorizontal: 12,
        paddingVertical: 8,
        fontSize: 13,
        color: "#102A43",
    },
    lookupBtn: {
        backgroundColor: "#1B7A6E",
        borderRadius: 10,
        paddingHorizontal: 12,
        paddingVertical: 9,
    },
    lookupBtnText: {
        color: "#FFFFFF",
        fontSize: 12,
        fontWeight: "700",
    },
    clearFolioBtn: {
        backgroundColor: "#E6F4F1",
        borderRadius: 10,
        paddingHorizontal: 10,
        paddingVertical: 9,
    },
    clearFolioText: {
        color: "#1B7A6E",
        fontSize: 12,
        fontWeight: "700",
    },
    sectionHeader: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        marginTop: 2,
    },
    sectionTitle: {
        fontSize: 15,
        fontWeight: "700",
        color: "#102A43",
    },
    seeAllText: {
        fontSize: 12,
        fontWeight: "600",
        color: "#1B7A6E",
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
});