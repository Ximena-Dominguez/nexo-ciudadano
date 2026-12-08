import { useRouter } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export type BottomTab = "inicio" | "reportes" | "estadisticas" | "campana" | "perfil";

interface BottomNavBarProps {
    activeTab: BottomTab;
    onSelectTab?: (tab: BottomTab) => void;
}

export default function BottomNavBar({ activeTab, onSelectTab }: BottomNavBarProps) {
    const router = useRouter();

    const goTo = (tab: BottomTab, route: string) => {
        onSelectTab?.(tab);
        router.push(route as any);
    };

    return (
        <View style={styles.bottomNav}>
            <TouchableOpacity
                style={styles.navItem}
                activeOpacity={0.75}
                onPress={() => goTo("inicio", "/dashboard")}
            >
                <Text style={[styles.navIcon, activeTab === "inicio" && styles.navIconActive]}>
                    🏠
                </Text>
                <Text style={[styles.navLabel, activeTab === "inicio" && styles.navLabelActive]}>
                    Inicio
                </Text>
            </TouchableOpacity>

            <TouchableOpacity
                style={styles.navItem}
                activeOpacity={0.75}
                onPress={() => goTo("reportes", "/reportes")}
            >
                <Text style={[styles.navIcon, activeTab === "reportes" && styles.navIconActive]}>
                    📋
                </Text>
                <Text style={[styles.navLabel, activeTab === "reportes" && styles.navLabelActive]}>
                    Reportes
                </Text>
            </TouchableOpacity>

            <TouchableOpacity
                style={styles.navItem}
                activeOpacity={0.75}
                onPress={() => goTo("estadisticas", "/estadisticas")}
            >
                <Text style={[styles.navIcon, activeTab === "estadisticas" && styles.navIconActive]}>
                    📊
                </Text>
                <Text style={[styles.navLabel, activeTab === "estadisticas" && styles.navLabelActive]}>
                    Estadísticas
                </Text>
            </TouchableOpacity>

            <TouchableOpacity
                style={styles.navItem}
                activeOpacity={0.75}
                onPress={() => goTo("campana", "/recoleccion")}
            >
                <Text style={[styles.navIcon, activeTab === "campana" && styles.navIconActive]}>
                    🚛
                </Text>
                <Text style={[styles.navLabel, activeTab === "campana" && styles.navLabelActive]}>
                    Recolección
                </Text>
            </TouchableOpacity>

            <TouchableOpacity
                style={styles.navItem}
                activeOpacity={0.75}
                onPress={() => goTo("perfil", "/perfil")}
            >
                <Text style={[styles.navIcon, activeTab === "perfil" && styles.navIconActive]}>
                    👤
                </Text>
                <Text style={[styles.navLabel, activeTab === "perfil" && styles.navLabelActive]}>
                    Perfil
                </Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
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
        fontSize: 18,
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