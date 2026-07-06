"use client";

import {
	useState,
	RegisterFormData,
} from "../../imports";

export interface RegisterDesignProps {
    isLoading: boolean;
    error: string | null;
    onSubmit: (formData: RegisterFormData) => void;
    onNavigateToLogin: () => void;
}

export const RegisterDesign = ({
    isLoading,
    error,
    onSubmit,
    onNavigateToLogin,
}: RegisterDesignProps) => {
    const [formData, setFormData] = useState<RegisterFormData>({
        firstName: "",
        lastName: "",
        phone: "",
        email: "",
        password: "",
        confirmPassword: "",
    });

    const handleInputChange = (field: keyof RegisterFormData, value: string) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSubmit(formData);
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-cream py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-md w-full space-y-8">
                <div className="text-center">
                    <p className="kicker mb-3">Join Rangeen</p>
                    <h2 className="text-center text-3xl font-display text-ink">
                        Create your account
                    </h2>
                </div>

                <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
                    <div className="rounded-xl border-2 border-ink bg-white p-6 space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label htmlFor="firstName" className="block text-sm font-semibold text-ink">
                                    First Name *
                                </label>
                                <input
                                    id="firstName"
                                    name="firstName"
                                    type="text"
                                    required
                                    className="mt-1 appearance-none relative block w-full px-4 py-3 border-2 border-ink placeholder-secondary-300 text-ink rounded-full bg-white focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-magenta sm:text-sm"
                                    placeholder="First name"
                                    value={formData.firstName}
                                    onChange={(e) => handleInputChange("firstName", e.target.value)}
                                />
                            </div>
                            <div>
                                <label htmlFor="lastName" className="block text-sm font-semibold text-ink">
                                    Last Name *
                                </label>
                                <input
                                    id="lastName"
                                    name="lastName"
                                    type="text"
                                    required
                                    className="mt-1 appearance-none relative block w-full px-4 py-3 border-2 border-ink placeholder-secondary-300 text-ink rounded-full bg-white focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-magenta sm:text-sm"
                                    placeholder="Last name"
                                    value={formData.lastName}
                                    onChange={(e) => handleInputChange("lastName", e.target.value)}
                                />
                            </div>
                        </div>

                        <div>
                            <label htmlFor="phone" className="block text-sm font-semibold text-ink">
                                Phone Number *
                            </label>
                            <input
                                id="phone"
                                name="phone"
                                type="tel"
                                required
                                className="mt-1 appearance-none relative block w-full px-4 py-3 border-2 border-ink placeholder-secondary-300 text-ink rounded-full bg-white focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-magenta sm:text-sm"
                                placeholder="Enter your phone number"
                                value={formData.phone}
                                onChange={(e) => handleInputChange("phone", e.target.value)}
                            />
                        </div>

                        <div>
                            <label htmlFor="email" className="block text-sm font-semibold text-ink">
                                Email Address *
                            </label>
                            <input
                                id="email"
                                name="email"
                                type="email"
                                required
                                className="mt-1 appearance-none relative block w-full px-4 py-3 border-2 border-ink placeholder-secondary-300 text-ink rounded-full bg-white focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-magenta sm:text-sm"
                                placeholder="Enter your email address"
                                value={formData.email}
                                onChange={(e) => handleInputChange("email", e.target.value)}
                            />
                        </div>

                        <div>
                            <label htmlFor="password" className="block text-sm font-semibold text-ink">
                                Password *
                            </label>
                            <input
                                id="password"
                                name="password"
                                type="password"
                                required
                                className="mt-1 appearance-none relative block w-full px-4 py-3 border-2 border-ink placeholder-secondary-300 text-ink rounded-full bg-white focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-magenta sm:text-sm"
                                placeholder="Create a password"
                                value={formData.password}
                                onChange={(e) => handleInputChange("password", e.target.value)}
                            />
                        </div>

                        <div>
                            <label htmlFor="confirmPassword" className="block text-sm font-semibold text-ink">
                                Confirm Password *
                            </label>
                            <input
                                id="confirmPassword"
                                name="confirmPassword"
                                type="password"
                                required
                                className="mt-1 appearance-none relative block w-full px-4 py-3 border-2 border-ink placeholder-secondary-300 text-ink rounded-full bg-white focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-magenta sm:text-sm"
                                placeholder="Confirm your password"
                                value={formData.confirmPassword}
                                onChange={(e) => handleInputChange("confirmPassword", e.target.value)}
                            />
                        </div>
                    </div>

                    {error && (
                        <div className="rounded-xl border-2 border-red-500 bg-red-50 p-4">
                            <p className="text-sm text-red-800">{error}</p>
                        </div>
                    )}

                    <div>
                        <button
                            type="submit"
                            disabled={isLoading}
                            className="group relative w-full flex justify-center py-3 px-4 text-sm font-bold rounded-full text-white bg-magenta hover:bg-primary-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-400 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {isLoading ? "Creating account..." : "Create Account"}
                        </button>
                    </div>

                    <div className="text-center">
                        <span className="text-sm text-secondary-400">
                            Already have an account?{" "}
                            <button
                                type="button"
                                onClick={onNavigateToLogin}
                                className="font-bold text-magenta hover:text-primary-600"
                            >
                                Sign in
                            </button>
                        </span>
                    </div>
                </form>
            </div>
        </div>
    );
};