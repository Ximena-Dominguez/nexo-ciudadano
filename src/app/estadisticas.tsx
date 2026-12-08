import BottomNavBar from "@/components/BottomNavBar";
import { useRouter } from "expo-router";
import { useState } from "react";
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

interface IncidentTypeStat {
    id: string;
    label: string;
    percent: number;
    color: string;
}

interface ColonyStat {
    id: string;
    colony: string;
    reportsCount: number;
    ratePercent: number;
    highlightYellow?: boolean;
}

interface CitizenProposal {
    id: string;
    title: string;
    detail: string;
    votes: number;
}

const INCIDENT_TYPES: IncidentTypeStat[] = [
    { id: "1", label: "Alumbrado público", percent: 42, color: "#1B7A6E" },
    { id: "2", label: "Calles y baches", percent: 31, color: "#E5B53B" },
    { id: "3", label: "Acumulación de basura", percent: 19, color: "#1B7A6E" },
    { id: "4", label: "Fugas y otros", percent: 8, color: "#64748B" },
];

const COLONY_STATS: ColonyStat[] = [
    {
        id: "c1",
        colony: "Col. Centro",
        reportsCount: 48,
        ratePercent: 90,
    },
    {
        id: "c2",
        colony: "Col. Guadalupe Tepeyac",
        reportsCount: 37,
        ratePercent: 81,
    },
    {
        id: "c3",
        colony: "Col. San Miguel",
        reportsCount: 29,
        ratePercent: 79,
        highlightYellow: true,
    },
];

const INITIAL_PROPOSALS: CitizenProposal[] = [
    {
        id: "p1",
        title: "Iluminación LED en sendero escolar",
        detail: "Priorizar postes en acceso a escuela y parque vecinal",
        votes: 34,
    },
    {
        id: "p2",
        title: "Punto verde de reciclaje en fin de semana",
        detail: "Habilitar módulo de separación de residuos los sábados",
        votes: 27,
    },
];

export default function EstadisticasScreen() {
    const router = useRouter();
    const { user, logout, reports } = useApp();

    const [showProfileCard, setShowProfileCard] = useState<boolean>(false);
    const [proposals, setProposals] = useState<CitizenProposal[]>(INITIAL_PROPOSALS);
    const [votedIds, setVotedIds] = useState<Record<string, boolean>>({});

    const displayName = user?.name ?? "Abril";
    const displayColony = user?.neighborhood ?? "Col. Centro · Nanchital";
    const displayInitials = user?.initials ?? "AD";
    const displayEmail = user?.email ?? "abril@nexociudadano.mx";
    const displayRoute = user?.route ?? "Ruta 04";
    const displaySchedule = user?.schedule ?? "07:30 - 09:00 a.m.";

    const totalIncidents = 162 + Math.max(0, reports.length - 3);

    const handleVoteProposal = (id: string) => {
        const alreadyVoted = !!votedIds[id];
        setVotedIds((prev) => ({ ...prev, [id]: !alreadyVoted }));
        setProposals((prev) =>
            prev.map((item) =>
                item.id === id
                    ? { ...item, votes: item.votes + (alreadyVoted ? -1 : 1) }
                    : item
            )
        );
    };

    const handleAddProposal = () => {
        const nextNum = proposals.length + 1;
        const created: CitizenProposal = {
            id: `p-${Date.now()}`,
            title: `Mejora vecinal #${nextNum} · ${displayColony}`,
            detail: "Propuesta ciudadana enviada para consulta de la colonia",
            votes: 1,
        };
        setProposals((prev) => [created, ...prev]);
        setVotedIds((prev) => ({ ...prev, [created.id]: true }));
        Alert.alert(
            "Participación ciudadana",
            "Se agregó una nueva propuesta vecinal y se registró tu voto."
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
                                <Text style={styles.headerTitle}>Estadísticas</Text>
                                <Text style={styles.headerSubtitle}>
                                    Nanchital · Diciembre 2026
                                </Text>
                            </View>
                        </View>

                        <View style={styles.headerRight}>
                            <TouchableOpacity
                                style={styles.iconCircleBtn}
                                activeOpacity={0.75}
                                onPress={() =>
                                    Alert.alert(
                                        "Estadísticas",
                                        "Resolución mensual del 84% con 18 h de respuesta promedio."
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

                    {/* Dos tarjetas superiores: RESOLUCIÓN y RESPUESTA */}
                    <View style={styles.topMetricsRow}>
                        <View style={styles.resolutionCard}>
                            <Text style={styles.resolutionKicker}>RESOLUCIÓN</Text>
                            <Text style={styles.resolutionValue}>84%</Text>
                            <Text style={styles.resolutionSub}>+6% este mes</Text>
                        </View>

                        <View style={styles.responseCard}>
                            <Text style={styles.responseKicker}>RESPUESTA</Text>
                            <Text style={styles.responseValue}>18 h</Text>
                            <Text style={styles.responseSub}>Tiempo promedio</Text>
                        </View>
                    </View>

                    {/* Incidencias por tipo */}
                    <View style={styles.card}>
                        <View style={styles.cardTitleRow}>
                            <Text style={styles.cardHeading}>Incidencias por tipo</Text>
                            <Text style={styles.cardMutedRight}>{totalIncidents} total</Text>
                        </View>

                        {INCIDENT_TYPES.map((item) => (
                            <View key={item.id} style={styles.incidentRow}>
                                <View style={styles.incidentLabelRow}>
                                    <Text style={styles.incidentLabel}>{item.label}</Text>
                                    <Text style={styles.incidentPercent}>{item.percent}%</Text>
                                </View>
                                <View style={styles.progressTrack}>
                                    <View
                                        style={[
                                            styles.progressFill,
                                            {
                                                width: `${item.percent}%`,
                                                backgroundColor: item.color,
                                            },
                                        ]}
                                    />
                                </View>
                            </View>
                        ))}
                    </View>

                    {/* Por colonia */}
                    <View style={styles.sectionHeader}>
                        <Text style={styles.sectionTitle}>Por colonia</Text>
                        <Text style={styles.sectionNote}>Tasa de cierre</Text>
                    </View>

                    {COLONY_STATS.map((col) => (
                        <View key={col.id} style={styles.colonyCard}>
                            <View>
                                <Text style={styles.colonyTitle}>{col.colony}</Text>
                                <Text style={styles.colonySub}>
                                    {col.reportsCount} reportes registrados
                                </Text>
                            </View>

                            <View
                                style={[
                                    styles.ratePill,
                                    col.highlightYellow ? styles.ratePillYellow : styles.ratePillGreen,
                                ]}
                            >
                                <Text
                                    style={[
                                        styles.ratePillText,
                                        col.highlightYellow
                                            ? styles.ratePillTextYellow
                                            : styles.ratePillTextGreen,
                                    ]}
                                >
                                    {col.ratePercent}%
                                </Text>
                            </View>
                        </View>
                    ))}

                    {/* Participación ciudadana */}
                    <View style={styles.sectionHeader}>
                        <Text style={styles.sectionTitle}>Participación ciudadana</Text>
                        <TouchableOpacity activeOpacity={0.75} onPress={handleAddProposal}>
                            <Text style={styles.addProposalLink}>+ Proponer</Text>
                        </TouchableOpacity>
                    </View>

                    <View style={styles.card}>
                        <Text style={styles.participationIntro}>
                            Vota las mejoras prioritarias para tu colonia o suma una propuesta
                            vecinal.
                        </Text>

                        {proposals.map((prop) => {
                            const isVoted = !!votedIds[prop.id];
                            return (
                                <View key={prop.id} style={styles.proposalItem}>
                                    <View style={styles.proposalInfo}>
                                        <Text style={styles.proposalTitle}>{prop.title}</Text>
                                        <Text style={styles.proposalDetail}>{prop.detail}</Text>
                                    </View>

                                    <TouchableOpacity
                                        style={[
                                            styles.voteBtn,
                                            isVoted && styles.voteBtnActive,
                                        ]}
                                        activeOpacity={0.8}
                                        onPress={() => handleVoteProposal(prop.id)}
                                    >
                                        <Text
                                            style={[
                                                styles.voteBtnText,
                                                isVoted && styles.voteBtnTextActive,
                                            ]}
                                        >
                                            {isVoted ? "✓" : "▲"} {prop.votes}
                                        </Text>
                                    </TouchableOpacity>
                                </View>
                            );
                        })}

                        <TouchableOpacity
                            style={styles.participationBtn}
                            activeOpacity={0.85}
                            onPress={handleAddProposal}
                        >
                            <Text style={styles.participationBtnText}>
                                🗳️  Nueva propuesta ciudadana
                            </Text>
                        </TouchableOpacity>
                    </View>
                </ScrollView>

                {/* Barra inferior */}
                <BottomNavBar
                    activeTab="estadisticas"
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
    topMetricsRow: {
        flexDirection: "row",
        gap: 10,
    },
    resolutionCard: {
        flex: 1,
        backgroundColor: "#1B7A6E",
        borderRadius: 16,
        padding: 15,
        justifyContent: "space-between",
        gap: 4,
    },
    resolutionKicker: {
        fontSize: 10.5,
        fontWeight: "800",
        letterSpacing: 0.7,
        color: "#CBECE5",
    },
    resolutionValue: {
        fontSize: 28,
        fontWeight: "800",
        color: "#FFFFFF",
    },
    resolutionSub: {
        fontSize: 11.5,
        color: "#DDF4EE",
    },
    responseCard: {
        flex: 1,
        backgroundColor: "#FFFFFF",
        borderRadius: 16,
        padding: 15,
        borderWidth: 1,
        borderColor: "#DCE6E3",
        justifyContent: "space-between",
        gap: 4,
    },
    responseKicker: {
        fontSize: 10.5,
        fontWeight: "800",
        letterSpacing: 0.7,
        color: "#5C6F82",
    },
    responseValue: {
        fontSize: 28,
        fontWeight: "800",
        color: "#102A43",
    },
    responseSub: {
        fontSize: 11.5,
        color: "#5C6F82",
    },
    card: {
        backgroundColor: "#FFFFFF",
        borderRadius: 16,
        padding: 14,
        borderWidth: 1,
        borderColor: "#DCE6E3",
        gap: 12,
    },
    cardTitleRow: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
    },
    cardHeading: {
        fontSize: 15,
        fontWeight: "800",
        color: "#102A43",
    },
    cardMutedRight: {
        fontSize: 11.5,
        color: "#5C6F82",
    },
    incidentRow: {
        gap: 5,
    },
    incidentLabelRow: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
    },
    incidentLabel: {
        fontSize: 13,
        fontWeight: "700",
        color: "#102A43",
    },
    incidentPercent: {
        fontSize: 12.5,
        fontWeight: "800",
        color: "#102A43",
    },
    progressTrack: {
        height: 6,
        backgroundColor: "#E8EFED",
        borderRadius: 999,
        overflow: "hidden",
    },
    progressFill: {
        height: "100%",
        borderRadius: 999,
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
    addProposalLink: {
        fontSize: 12.5,
        fontWeight: "700",
        color: "#1B7A6E",
    },
    colonyCard: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        backgroundColor: "#FFFFFF",
        borderRadius: 14,
        borderWidth: 1,
        borderColor: "#DCE6E3",
        padding: 13,
    },
    colonyTitle: {
        fontSize: 14,
        fontWeight: "700",
        color: "#102A43",
    },
    colonySub: {
        fontSize: 12,
        color: "#5C6F82",
        marginTop: 2,
    },
    ratePill: {
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 8,
    },
    ratePillGreen: {
        backgroundColor: "#D8F2EC",
    },
    ratePillYellow: {
        backgroundColor: "#FFF0C2",
    },
    ratePillText: {
        fontSize: 12,
        fontWeight: "800",
    },
    ratePillTextGreen: {
        color: "#145A50",
    },
    ratePillTextYellow: {
        color: "#8A6100",
    },
    participationIntro: {
        fontSize: 12.5,
        color: "#5C6F82",
        lineHeight: 17,
    },
    proposalItem: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        backgroundColor: "#F8FBFA",
        borderRadius: 12,
        borderWidth: 1,
        borderColor: "#E2ECE9",
        padding: 11,
        gap: 10,
    },
    proposalInfo: {
        flex: 1,
        gap: 2,
    },
    proposalTitle: {
        fontSize: 13,
        fontWeight: "700",
        color: "#102A43",
    },
    proposalDetail: {
        fontSize: 11.5,
        color: "#5C6F82",
    },
    voteBtn: {
        backgroundColor: "#FFFFFF",
        borderWidth: 1,
        borderColor: "#DCE6E3",
        borderRadius: 10,
        paddingHorizontal: 10,
        paddingVertical: 6,
    },
    voteBtnActive: {
        backgroundColor: "#E6F4F1",
        borderColor: "#1B7A6E",
    },
    voteBtnText: {
        fontSize: 12,
        fontWeight: "800",
        color: "#102A43",
    },
    voteBtnTextActive: {
        color: "#1B7A6E",
    },
    participationBtn: {
        backgroundColor: "#E5B53B",
        borderRadius: 12,
        paddingVertical: 12,
        alignItems: "center",
        justifyContent: "center",
    },
    participationBtnText: {
        color: "#102A43",
        fontSize: 13.5,
        fontWeight: "800",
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