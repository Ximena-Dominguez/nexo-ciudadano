import BottomNavBar from "@/components/BottomNavBar";
import * as Clipboard from "expo-clipboard";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
    Alert,
    KeyboardAvoidingView,
    Modal,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useApp } from "../context/AppContext";
<BottomNavBar activeTab="campana" />
type CategoryItem = {
    id: string;
    label: string;
    icon: string;
};

const CATEGORIES: CategoryItem[] = [
    { id: "alumbrado", label: "Alumbrado público", icon: "💡" },
    { id: "baches", label: "Calles y baches", icon: "🛠️" },
    { id: "basura", label: "Basura acumulada", icon: "🗑️" },
    { id: "fugas", label: "Fugas y otros", icon: "💧" },
];

function generateFolio(): string {
    const randomPart = Math.floor(1000 + Math.random() * 9000);
    return `REP-2026-${randomPart}`;
}

export default function CrearReporteScreen() {
    const router = useRouter();
    const { user, addReport, setReports } = useApp() as any;

    const displayColony = user?.neighborhood ?? "Col. Centro";

    const [folioPreview, setFolioPreview] = useState<string>(() => generateFolio());
    const [selectedCategory, setSelectedCategory] = useState<string>(CATEGORIES[0].label);
    const [locationText, setLocationText] = useState<string>(
        `Av. 18 de Marzo #214, ${displayColony}`
    );
    const [description, setDescription] = useState<string>("");
    const [photoName, setPhotoName] = useState<string>("");
    const [isSchoolOrBusiness, setIsSchoolOrBusiness] = useState<boolean>(false);

    const [createdFolio, setCreatedFolio] = useState<string>("");
    const [createdTitle, setCreatedTitle] = useState<string>("");
    const [showSuccessModal, setShowSuccessModal] = useState<boolean>(false);
    const [copiedFolio, setCopiedFolio] = useState<boolean>(false);

    const handleUseCurrentGps = () => {
        setLocationText(`Av. 18 de Marzo #214, ${displayColony} (GPS)`);
        Alert.alert("Ubicación actualizada", `Se detectó tu ubicación en ${displayColony}.`);
    };

    const handleAttachPhoto = () => {
        const samplePhoto = `evidencia_${Date.now().toString().slice(-4)}.jpg`;
        setPhotoName(samplePhoto);
        Alert.alert("Evidencia adjunta", `Se adjuntó ${samplePhoto} al reporte.`);
    };

    const handleSubmitReport = () => {
        const cleanLocation = locationText.trim();
        const cleanDescription = description.trim();

        if (!cleanLocation && !cleanDescription) {
            Alert.alert(
                "Completa el reporte",
                "Indica la ubicación o una breve descripción de la falla."
            );
            return;
        }

        const reportTitle = cleanDescription
            ? `${selectedCategory}: ${cleanDescription.slice(0, 48)}`
            : `${selectedCategory} en ${cleanLocation || displayColony}`;

        let finalFolio = `#${folioPreview || generateFolio()}`;
        let finalTitle = reportTitle;

        if (typeof addReport === "function") {
            const createdItem = addReport(reportTitle, selectedCategory);
            if (createdItem?.folio) finalFolio = createdItem.folio;
            if (createdItem?.title) finalTitle = createdItem.title;
        } else if (typeof setReports === "function") {
            const fallbackItem = {
                id: String(Date.now()),
                folio: finalFolio,
                status: "Recibido",
                title: reportTitle,
                category: selectedCategory,
                meta: `${selectedCategory} · Justo ahora`,
                neighbors: 1,
            };
            setReports((prev: any[] = []) => [fallbackItem, ...prev]);
        }

        setCreatedFolio(finalFolio);
        setCreatedTitle(finalTitle);
        setCopiedFolio(false);
        setShowSuccessModal(true);
    };

    const handleCopyFolio = async () => {
        if (!createdFolio) return;

        try {
            await Clipboard.setStringAsync(createdFolio);
            setCopiedFolio(true);
            Alert.alert("Folio copiado", `Se copió ${createdFolio} al portapapeles.`);
        } catch {
            Alert.alert("Folio del reporte", createdFolio);
        }
    };

    const handleResetForm = () => {
        setFolioPreview(generateFolio());
        setSelectedCategory(CATEGORIES[0].label);
        setLocationText(`Av. 18 de Marzo #214, ${displayColony}`);
        setDescription("");
        setPhotoName("");
        setIsSchoolOrBusiness(false);
        setCopiedFolio(false);
        setShowSuccessModal(false);
    };

    const handleGoToReports = () => {
        handleResetForm();
        router.replace("/reportes");
    };

    return (
        <SafeAreaView style={styles.safeArea} edges={["top", "bottom"]}>
            <KeyboardAvoidingView
                style={styles.container}
                behavior={Platform.OS === "ios" ? "padding" : undefined}
            >
                <ScrollView
                    contentContainerStyle={styles.scrollContent}
                    showsVerticalScrollIndicator={false}
                    keyboardShouldPersistTaps="handled"
                >
                    {/* Barra superior: ← Nuevo reporte + #REP-... */}
                    <View style={styles.topBar}>
                        <TouchableOpacity
                            style={styles.backRow}
                            activeOpacity={0.75}
                            onPress={() => router.back()}
                        >
                            <Text style={styles.backArrow}>←</Text>
                            <Text style={styles.topTitle}>Nuevo reporte</Text>
                        </TouchableOpacity>

                        <View style={styles.folioPill}>
                            <Text style={styles.folioPillText}>#{folioPreview}</Text>
                        </View>
                    </View>

                    {/* Categoría de falla (cuadrícula 2x2) */}
                    <View style={styles.sectionBlock}>
                        <Text style={styles.sectionLabel}>CATEGORÍA DE FALLA</Text>
                        <View style={styles.categoryGrid}>
                            {CATEGORIES.map((item) => {
                                const isActive = selectedCategory === item.label;
                                return (
                                    <TouchableOpacity
                                        key={item.id}
                                        style={[
                                            styles.categoryCard,
                                            isActive && styles.categoryCardActive,
                                        ]}
                                        activeOpacity={0.85}
                                        onPress={() => setSelectedCategory(item.label)}
                                    >
                                        <Text style={styles.categoryIcon}>{item.icon}</Text>
                                        <Text
                                            style={[
                                                styles.categoryTitle,
                                                isActive && styles.categoryTitleActive,
                                            ]}
                                        >
                                            {item.label}
                                        </Text>
                                    </TouchableOpacity>
                                );
                            })}
                        </View>
                    </View>

                    {/* Ubicación + Usar GPS actual */}
                    <View style={styles.sectionBlock}>
                        <View style={styles.labelHeaderRow}>
                            <Text style={styles.sectionLabel}>UBICACIÓN</Text>
                            <TouchableOpacity
                                activeOpacity={0.75}
                                onPress={handleUseCurrentGps}
                            >
                                <Text style={styles.gpsLink}>◎ Usar GPS actual</Text>
                            </TouchableOpacity>
                        </View>

                        <View style={styles.locationInputBox}>
                            <Text style={styles.pinIcon}>◎</Text>
                            <TextInput
                                style={styles.locationInput}
                                value={locationText}
                                onChangeText={setLocationText}
                                placeholder="Calle, número y colonia"
                                placeholderTextColor="#7B8E9E"
                            />
                        </View>
                    </View>

                    {/* Descripción breve */}
                    <View style={styles.sectionBlock}>
                        <Text style={styles.sectionLabel}>DESCRIPCIÓN BREVE</Text>
                        <TextInput
                            style={styles.descriptionInput}
                            value={description}
                            onChangeText={setDescription}
                            placeholder="Describe el problema y alguna referencia cercana (ej. frente al parque o escuela)..."
                            placeholderTextColor="#7B8E9E"
                            multiline
                            numberOfLines={3}
                            textAlignVertical="top"
                        />
                    </View>

                    {/* Evidencia fotográfica (antes) */}
                    <View style={styles.sectionBlock}>
                        <Text style={styles.sectionLabel}>EVIDENCIA FOTOGRÁFICA (ANTES)</Text>
                        <TouchableOpacity
                            style={styles.photoDropzone}
                            activeOpacity={0.8}
                            onPress={handleAttachPhoto}
                        >
                            <View style={styles.cameraCircle}>
                                <Text style={styles.cameraIcon}>📷</Text>
                            </View>
                            <Text style={styles.photoMainText}>
                                {photoName ? `Foto adjunta: ${photoName}` : "Adjuntar fotografía"}
                            </Text>
                            <Text style={styles.photoSubText}>
                                {photoName
                                    ? "Toca nuevamente para cambiar la imagen"
                                    : "Toma una foto o selecciona de tu galería"}
                            </Text>
                        </TouchableOpacity>
                    </View>

                    {/* Entorno escolar o comercio local */}
                    <TouchableOpacity
                        style={[
                            styles.flagCard,
                            isSchoolOrBusiness && styles.flagCardActive,
                        ]}
                        activeOpacity={0.85}
                        onPress={() => setIsSchoolOrBusiness((prev) => !prev)}
                    >
                        <View
                            style={[
                                styles.radioCircle,
                                isSchoolOrBusiness && styles.radioCircleActive,
                            ]}
                        >
                            {isSchoolOrBusiness && (
                                <View style={styles.radioDot} />
                            )}
                        </View>
                        <View style={styles.flagTextGroup}>
                            <Text style={styles.flagTitle}>
                                Entorno escolar o comercio local
                            </Text>
                            <Text style={styles.flagDesc}>
                                Marca esta casilla si afecta directamente a una escuela o negocio.
                            </Text>
                        </View>
                    </TouchableOpacity>

                    {/* Botón Enviar reporte */}
                    <TouchableOpacity
                        style={styles.submitBtn}
                        activeOpacity={0.85}
                        onPress={handleSubmitReport}
                    >
                        <Text style={styles.submitBtnText}>Enviar reporte</Text>
                    </TouchableOpacity>
                </ScrollView>

                {/* Modal de confirmación con folio y botón copiar */}
                <Modal
                    visible={showSuccessModal}
                    transparent
                    animationType="fade"
                    onRequestClose={handleResetForm}
                >
                    <View style={styles.modalBackdrop}>
                        <View style={styles.modalCard}>
                            <View style={styles.successBadge}>
                                <Text style={styles.successIcon}>✓</Text>
                            </View>

                            <Text style={styles.modalTitle}>
                                Reporte enviado exitosamente
                            </Text>
                            <Text style={styles.modalSubtitle} numberOfLines={2}>
                                {createdTitle || "Tu reporte ya fue registrado en la colonia."}
                            </Text>

                            <View style={styles.folioBox}>
                                <Text style={styles.folioBoxLabel}>FOLIO DE SEGUIMIENTO</Text>
                                <Text style={styles.folioBoxValue}>{createdFolio}</Text>

                                <TouchableOpacity
                                    style={[
                                        styles.copyBtn,
                                        copiedFolio && styles.copyBtnCopied,
                                    ]}
                                    activeOpacity={0.8}
                                    onPress={handleCopyFolio}
                                >
                                    <Text style={styles.copyBtnText}>
                                        {copiedFolio ? "✓ Folio copiado" : "📋 Copiar folio"}
                                    </Text>
                                </TouchableOpacity>
                            </View>

                            <TouchableOpacity
                                style={styles.modalPrimaryBtn}
                                activeOpacity={0.85}
                                onPress={handleGoToReports}
                            >
                                <Text style={styles.modalPrimaryBtnText}>
                                    Ver en Reportes
                                </Text>
                            </TouchableOpacity>

                            <TouchableOpacity
                                style={styles.modalSecondaryBtn}
                                activeOpacity={0.8}
                                onPress={handleResetForm}
                            >
                                <Text style={styles.modalSecondaryBtnText}>
                                    Crear otro reporte
                                </Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </Modal>
            </KeyboardAvoidingView>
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
        paddingHorizontal: 18,
        paddingTop: 16,
        paddingBottom: 32,
        gap: 18,
    },
    topBar: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
    },
    backRow: {
        flexDirection: "row",
        alignItems: "center",
        gap: 10,
    },
    backArrow: {
        fontSize: 20,
        fontWeight: "700",
        color: "#102A43",
    },
    topTitle: {
        fontSize: 18,
        fontWeight: "800",
        color: "#102A43",
    },
    folioPill: {
        backgroundColor: "#D5ECE6",
        paddingHorizontal: 10,
        paddingVertical: 5,
        borderRadius: 6,
    },
    folioPillText: {
        fontSize: 11.5,
        fontWeight: "700",
        color: "#1B7A6E",
    },
    sectionBlock: {
        gap: 8,
    },
    labelHeaderRow: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
    },
    sectionLabel: {
        fontSize: 11.5,
        fontWeight: "800",
        letterSpacing: 0.5,
        color: "#1B7A6E",
    },
    gpsLink: {
        fontSize: 12,
        fontWeight: "700",
        color: "#102A43",
    },
    categoryGrid: {
        flexDirection: "row",
        flexWrap: "wrap",
        justifyContent: "space-between",
        rowGap: 12,
    },
    categoryCard: {
        width: "48.3%",
        backgroundColor: "#FFFFFF",
        borderRadius: 14,
        borderWidth: 1,
        borderColor: "#DCE6E3",
        paddingVertical: 16,
        paddingHorizontal: 14,
        alignItems: "flex-start",
        gap: 8,
    },
    categoryCardActive: {
        backgroundColor: "#1B7A6E",
        borderColor: "#1B7A6E",
    },
    categoryIcon: {
        fontSize: 20,
    },
    categoryTitle: {
        fontSize: 13.5,
        fontWeight: "700",
        color: "#102A43",
    },
    categoryTitleActive: {
        color: "#FFFFFF",
    },
    locationInputBox: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#FFFFFF",
        borderRadius: 12,
        borderWidth: 1,
        borderColor: "#DCE6E3",
        paddingHorizontal: 12,
        gap: 8,
    },
    pinIcon: {
        fontSize: 15,
        color: "#1B7A6E",
        fontWeight: "700",
    },
    locationInput: {
        flex: 1,
        paddingVertical: 12,
        fontSize: 13.5,
        color: "#102A43",
        fontWeight: "500",
    },
    descriptionInput: {
        backgroundColor: "#FFFFFF",
        borderRadius: 12,
        borderWidth: 1,
        borderColor: "#DCE6E3",
        padding: 13,
        minHeight: 86,
        fontSize: 13.5,
        color: "#102A43",
        lineHeight: 19,
    },
    photoDropzone: {
        backgroundColor: "#FFFFFF",
        borderRadius: 14,
        borderWidth: 1.4,
        borderStyle: "dashed",
        borderColor: "#A9CFC5",
        paddingVertical: 20,
        paddingHorizontal: 14,
        alignItems: "center",
        gap: 6,
    },
    cameraCircle: {
        width: 42,
        height: 42,
        borderRadius: 21,
        backgroundColor: "#E6F4F0",
        alignItems: "center",
        justifyContent: "center",
        marginBottom: 2,
    },
    cameraIcon: {
        fontSize: 18,
    },
    photoMainText: {
        fontSize: 14,
        fontWeight: "800",
        color: "#102A43",
    },
    photoSubText: {
        fontSize: 12,
        color: "#5C6F82",
        textAlign: "center",
    },
    flagCard: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#FFFFFF",
        borderRadius: 14,
        borderWidth: 1,
        borderColor: "#DCE6E3",
        padding: 14,
        gap: 12,
    },
    flagCardActive: {
        borderColor: "#1B7A6E",
        backgroundColor: "#F5FBF9",
    },
    radioCircle: {
        width: 20,
        height: 20,
        borderRadius: 10,
        borderWidth: 1.6,
        borderColor: "#8FA3B0",
        alignItems: "center",
        justifyContent: "center",
    },
    radioCircleActive: {
        borderColor: "#1B7A6E",
    },
    radioDot: {
        width: 10,
        height: 10,
        borderRadius: 5,
        backgroundColor: "#1B7A6E",
    },
    flagTextGroup: {
        flex: 1,
        gap: 2,
    },
    flagTitle: {
        fontSize: 13.5,
        fontWeight: "700",
        color: "#102A43",
    },
    flagDesc: {
        fontSize: 11.5,
        color: "#5C6F82",
        lineHeight: 16,
    },
    submitBtn: {
        backgroundColor: "#E5B53B",
        borderRadius: 12,
        paddingVertical: 14,
        alignItems: "center",
        justifyContent: "center",
        marginTop: 2,
    },
    submitBtnText: {
        fontSize: 15,
        fontWeight: "800",
        color: "#102A43",
    },
    modalBackdrop: {
        flex: 1,
        backgroundColor: "rgba(16, 42, 67, 0.45)",
        justifyContent: "center",
        padding: 20,
    },
    modalCard: {
        backgroundColor: "#FFFFFF",
        borderRadius: 20,
        padding: 20,
        borderWidth: 1,
        borderColor: "#DCE6E3",
        alignItems: "center",
        gap: 10,
    },
    successBadge: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: "#D8F2EC",
        alignItems: "center",
        justifyContent: "center",
    },
    successIcon: {
        fontSize: 22,
        fontWeight: "800",
        color: "#1B7A6E",
    },
    modalTitle: {
        fontSize: 18,
        fontWeight: "800",
        color: "#102A43",
        textAlign: "center",
    },
    modalSubtitle: {
        fontSize: 13,
        color: "#5C6F82",
        textAlign: "center",
    },
    folioBox: {
        width: "100%",
        backgroundColor: "#F4F8F7",
        borderRadius: 14,
        borderWidth: 1,
        borderColor: "#DCE6E3",
        padding: 14,
        alignItems: "center",
        gap: 8,
        marginVertical: 4,
    },
    folioBoxLabel: {
        fontSize: 10.5,
        fontWeight: "800",
        letterSpacing: 0.7,
        color: "#1B7A6E",
    },
    folioBoxValue: {
        fontSize: 20,
        fontWeight: "800",
        color: "#102A43",
        letterSpacing: 0.5,
    },
    copyBtn: {
        backgroundColor: "#FFFFFF",
        borderWidth: 1,
        borderColor: "#1B7A6E",
        borderRadius: 10,
        paddingHorizontal: 14,
        paddingVertical: 8,
    },
    copyBtnCopied: {
        backgroundColor: "#E6F4F1",
    },
    copyBtnText: {
        fontSize: 12.5,
        fontWeight: "700",
        color: "#1B7A6E",
    },
    modalPrimaryBtn: {
        width: "100%",
        backgroundColor: "#E5B53B",
        borderRadius: 12,
        paddingVertical: 12,
        alignItems: "center",
    },
    modalPrimaryBtnText: {
        fontSize: 14,
        fontWeight: "800",
        color: "#102A43",
    },
    modalSecondaryBtn: {
        width: "100%",
        paddingVertical: 8,
        alignItems: "center",
    },
    modalSecondaryBtnText: {
        fontSize: 13,
        fontWeight: "600",
        color: "#5C6F82",
    },
});