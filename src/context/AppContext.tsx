import React, { createContext, useContext, useState } from "react";

export interface ReportItem {
    id: string;
    folio: string;
    status: "En revisión" | "Recibido" | "Atendido";
    title: string;
    category: string;
    meta: string;
    neighbors: number;
}

interface UserProfile {
    name: string;
    initials: string;
    email: string;
    neighborhood: string;
    route: string;
    schedule: string;
}

interface AppContextType {
    user: UserProfile | null;
    isAuthenticated: boolean;
    isLoading: boolean;
    errorMsg: string | null;
    chimeActive: boolean;
    reports: ReportItem[];
    affectedIds: Record<string, boolean>;
    loginWithEmail: (email: string, password: string) => Promise<boolean>;
    loginWithGoogleMock: () => Promise<boolean>;
    registerUser: (
        name: string,
        email: string,
        password: string
    ) => Promise<boolean>;
    requestPasswordReset: (email: string) => Promise<boolean>;
    logout: () => void;
    toggleChime: () => void;
    toggleAffectReport: (reportId: string) => void;
    addReport: (title: string, category: string) => ReportItem;
}

const DEFAULT_USER: UserProfile = {
    name: "Abril",
    initials: "AD",
    email: "abril@nexociudadano.mx",
    neighborhood: "Col. Centro · Nanchital",
    route: "Ruta 04",
    schedule: "07:30 - 09:00 a.m.",
};

const INITIAL_REPORTS: ReportItem[] = [
    {
        id: "1",
        folio: "#REP-2026-4775",
        status: "En revisión",
        title: "Luminaria apagada en Av. 18 de Marzo",
        category: "Alumbrado público",
        meta: "Alumbrado público · Hace 2 h",
        neighbors: 14,
    },
    {
        id: "2",
        folio: "#REP-2026-4768",
        status: "Recibido",
        title: "Bache profundo frente a Esc. Primaria Juárez",
        category: "Vialidades",
        meta: "Vialidades · Prioridad escolar · Hace 5 h",
        neighbors: 23,
    },
];

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<UserProfile | null>(DEFAULT_USER);
    const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [errorMsg, setErrorMsg] = useState<string | null>(null);
    const [chimeActive, setChimeActive] = useState<boolean>(false);
    const [reports, setReports] = useState<ReportItem[]>(INITIAL_REPORTS);
    const [affectedIds, setAffectedIds] = useState<Record<string, boolean>>({});

    const loginWithEmail = async (
        email: string,
        password: string
    ): Promise<boolean> => {
        setErrorMsg(null);
        const trimmedEmail = email.trim().toLowerCase();

        if (!trimmedEmail || !trimmedEmail.includes("@")) {
            setErrorMsg("Ingresa un correo electrónico válido.");
            return false;
        }
        if (password.length < 6) {
            setErrorMsg("La contraseña debe tener al menos 6 caracteres.");
            return false;
        }

        setIsLoading(true);
        await new Promise((resolve) => setTimeout(resolve, 600));

        const derivedName = trimmedEmail.split("@")[0];
        const formattedName =
            derivedName.charAt(0).toUpperCase() + derivedName.slice(1);

        setUser({
            ...DEFAULT_USER,
            name: trimmedEmail === "abril@nexociudadano.mx" ? "Abril" : formattedName,
            initials: formattedName.slice(0, 2).toUpperCase(),
            email: trimmedEmail,
        });
        setIsAuthenticated(true);
        setIsLoading(false);
        return true;
    };

    const loginWithGoogleMock = async (): Promise<boolean> => {
        setErrorMsg(null);
        setIsLoading(true);
        await new Promise((resolve) => setTimeout(resolve, 500));
        setUser(DEFAULT_USER);
        setIsAuthenticated(true);
        setIsLoading(false);
        return true;
    };

    const registerUser = async (
        name: string,
        email: string,
        password: string
    ): Promise<boolean> => {
        setErrorMsg(null);
        if (!name.trim()) {
            setErrorMsg("Escribe tu nombre completo.");
            return false;
        }
        if (!email.includes("@")) {
            setErrorMsg("Ingresa un correo electrónico válido.");
            return false;
        }
        if (password.length < 6) {
            setErrorMsg("Crea una contraseña de al menos 6 caracteres.");
            return false;
        }

        setIsLoading(true);
        await new Promise((resolve) => setTimeout(resolve, 600));
        const cleanName = name.trim();
        setUser({
            ...DEFAULT_USER,
            name: cleanName.split(" ")[0],
            initials: cleanName.slice(0, 2).toUpperCase(),
            email: email.trim().toLowerCase(),
        });
        setIsAuthenticated(true);
        setIsLoading(false);
        return true;
    };

    const requestPasswordReset = async (email: string): Promise<boolean> => {
        setErrorMsg(null);
        if (!email.includes("@")) {
            setErrorMsg("Escribe el correo con el que registraste tu cuenta.");
            return false;
        }
        setIsLoading(true);
        await new Promise((resolve) => setTimeout(resolve, 500));
        setIsLoading(false);
        return true;
    };

    const logout = () => {
        setIsAuthenticated(false);
        setErrorMsg(null);
    };

    const toggleChime = () => {
        setChimeActive((prev) => !prev);
    };

    const toggleAffectReport = (reportId: string) => {
        const alreadyAffected = !!affectedIds[reportId];
        setAffectedIds((prev) => ({ ...prev, [reportId]: !alreadyAffected }));
        setReports((prev) =>
            prev.map((item) =>
                item.id === reportId
                    ? {
                        ...item,
                        neighbors: alreadyAffected
                            ? Math.max(0, item.neighbors - 1)
                            : item.neighbors + 1,
                    }
                    : item
            )
        );
    };

    const addReport = (title: string, category: string): ReportItem => {
        const randomSuffix = Math.floor(4800 + Math.random() * 5100);
        const newItem: ReportItem = {
            id: String(Date.now()),
            folio: `#REP-2026-${randomSuffix}`,
            status: "Recibido",
            title: title.trim(),
            category: category.trim() || "Servicio comunitario",
            meta: `${category.trim() || "Servicio comunitario"} · Justo ahora`,
            neighbors: 1,
        };
        setReports((prev) => [newItem, ...prev]);
        setAffectedIds((prev) => ({ ...prev, [newItem.id]: true }));
        return newItem;
    };

    return (
        <AppContext.Provider
            value={{
                user,
                isAuthenticated,
                isLoading,
                errorMsg,
                chimeActive,
                reports,
                affectedIds,
                loginWithEmail,
                loginWithGoogleMock,
                registerUser,
                requestPasswordReset,
                logout,
                toggleChime,
                toggleAffectReport,
                addReport,
            }}
        >
            {children}
        </AppContext.Provider>
    );
}

export function useApp() {
    const ctx = useContext(AppContext);
    if (!ctx) {
        throw new Error("useApp debe usarse dentro de AppProvider");
    }
    return ctx;
}