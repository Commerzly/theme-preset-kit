"use client";

import {
	useState,
	LoginFormData,
} from "../../imports";

export interface LoginDesignProps {
    isLoading: boolean;
    error: string | null;
    loginType: "password" | "otp";
    setLoginType: (type: "password" | "otp") => void;
    otpSent: boolean;
    onSubmit: (formData: LoginFormData) => void;
    onSendOtp: (phone: string) => void;
    onNavigateToRegister: () => void;
}

export const LoginDesign = ({
    isLoading,
    error,
    loginType,
    setLoginType,
    otpSent,
    onSubmit,
    onSendOtp,
    onNavigateToRegister,
}: LoginDesignProps) => {
    const [formData, setFormData] = useState<LoginFormData>({
        phone: "",
        password: "",
        otp: "",
    });

    const handleInputChange = (field: keyof LoginFormData, value: string) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSubmit(formData);
    };

    const handleSendOtp = () => {
        if (formData.phone) {
            onSendOtp(formData.phone);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-md w-full space-y-8">
                <div>
                    <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
                        Sign in to your account
                    </h2>
                    <div className="mt-4 flex justify-center">
                        <div className="flex bg-gray-200 rounded-lg p-1">
                            <button
                                type="button"
                                onClick={() => setLoginType("password")}
                                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                                    loginType === "password"
                                        ? "bg-white text-gray-900 shadow"
                                        : "text-gray-500 hover:text-gray-700"
                                }`}
                            >
                                Password Login
                            </button>
                            <button
                                type="button"
                                onClick={() => setLoginType("otp")}
                                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                                    loginType === "otp"
                                        ? "bg-white text-gray-900 shadow"
                                        : "text-gray-500 hover:text-gray-700"
                                }`}
                            >
                                OTP Login
                            </button>
                        </div>
                    </div>
                </div>

                <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
                    <div className="rounded-md shadow-sm -space-y-px">
                        <div>
                            <label htmlFor="phone" className="sr-only">
                                Phone number
                            </label>
                            <input
                                id="phone"
                                name="phone"
                                type="tel"
                                required
                                className="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-t-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 focus:z-10 sm:text-sm"
                                placeholder="Phone number"
                                value={formData.phone}
                                onChange={(e) => handleInputChange("phone", e.target.value)}
                            />
                        </div>

                        {loginType === "password" ? (
                            <div>
                                <label htmlFor="password" className="sr-only">
                                    Password
                                </label>
                                <input
                                    id="password"
                                    name="password"
                                    type="password"
                                    required
                                    className="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-b-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 focus:z-10 sm:text-sm"
                                    placeholder="Password"
                                    value={formData.password}
                                    onChange={(e) => handleInputChange("password", e.target.value)}
                                />
                            </div>
                        ) : (
                            <div className="space-y-3">
                                {!otpSent ? (
                                    <button
                                        type="button"
                                        onClick={handleSendOtp}
                                        disabled={isLoading || !formData.phone}
                                        className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-b-md text-indigo-600 bg-indigo-50 hover:bg-indigo-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed"
                                    >
                                        {isLoading ? "Sending..." : "Send OTP"}
                                    </button>
                                ) : (
                                    <div>
                                        <label htmlFor="otp" className="sr-only">
                                            OTP
                                        </label>
                                        <input
                                            id="otp"
                                            name="otp"
                                            type="text"
                                            maxLength={6}
                                            required
                                            className="appearance-none rounded-b-md relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 focus:z-10 sm:text-sm"
                                            placeholder="Enter OTP"
                                            value={formData.otp}
                                            onChange={(e) => handleInputChange("otp", e.target.value)}
                                        />
                                    </div>
                                )}
                            </div>
                        )}
                    </div>

                    {error && (
                        <div className="rounded-md bg-red-50 p-4">
                            <p className="text-sm text-red-800">{error}</p>
                        </div>
                    )}

                    <div>
                        <button
                            type="submit"
                            disabled={isLoading || (loginType === "otp" && !otpSent)}
                            className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {isLoading ? "Signing in..." : "Sign in"}
                        </button>
                    </div>

                    <div className="text-center">
                        <span className="text-sm text-gray-600">
                            Don't have an account?{" "}
                            <button
                                type="button"
                                onClick={onNavigateToRegister}
                                className="font-medium text-indigo-600 hover:text-indigo-500"
                            >
                                Sign up
                            </button>
                        </span>
                    </div>
                </form>
            </div>
        </div>
    );
};