import { useRouter } from "expo-router";
import { useState } from "react";
import { useApp } from "../context/AppContext";

export const useLogin = () => {
    const router = useRouter();
    const { loginWithEmail, loginWithGoogleMock, isLoading, errorMsg } = useApp();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);

    const onChangeEmail = (text: string) => {
        setEmail(text);
    };

    const onChangePassword = (text: string) => {
        setPassword(text);
    };

    const onTogglePassword = () => {
        setShowPassword((prev) => !prev);
    };

    const onSubmitLogin = async () => {
        const ok = await loginWithEmail(email, password);
        if (ok) {
            router.replace("/dashboard");
        }
    };

    const onSubmitGoogle = async () => {
        const ok = await loginWithGoogleMock();
        if (ok) {
            router.replace("/dashboard");
        }
    };

    const goRegister = () => {
        router.push("/register");
    };

    const goForgotPassword = () => {
        router.push("/forgot-password");
    };

    return {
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
    };
};