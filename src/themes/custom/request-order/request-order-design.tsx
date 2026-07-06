"use client";

import {
	RequestOrderFormData,
	RequestOrderFormErrors,
} from "../../imports";

export interface RequestOrderDesignProps {
    formData: RequestOrderFormData;
    errors: RequestOrderFormErrors;
    isSubmitting: boolean;
    submitStatus: "success" | "error" | null;
    onInputChange: (field: keyof RequestOrderFormData, value: string | number | File) => void;
    onSubmit: (e: React.FormEvent) => void;
    onReset: () => void;
}

export const RequestOrderDesign = ({
    formData,
    errors,
    isSubmitting,
    submitStatus,
    onInputChange,
    onSubmit,
    onReset,
}: RequestOrderDesignProps) => {
    return (
        <div className="min-h-screen bg-cream py-8">
            <div className="container mx-auto px-4 max-w-2xl">
                <div className="bg-white rounded-xl border-2 border-ink p-6 md:p-8">
                    <div className="mb-8 text-center">
                        <p className="kicker mb-2">Custom Order</p>
                        <h1 className="text-2xl md:text-3xl font-display text-ink mb-4">
                            Request Custom Order
                        </h1>
                        <p className="text-secondary-400">
                            Can't find what you're looking for? Let us know and we'll help you get it!
                        </p>
                    </div>

                    {submitStatus === "success" && (
                        <div className="mb-6 p-4 bg-green-50 border-2 border-green-500 rounded-xl">
                            <div className="flex items-center">
                                <div className="text-green-600">✓</div>
                                <div className="ml-3">
                                    <h3 className="text-green-800 font-medium">Request Submitted Successfully!</h3>
                                    <p className="text-green-700 text-sm">
                                        We'll get back to you within 24 hours with a quote.
                                    </p>
                                </div>
                            </div>
                        </div>
                    )}

                    {submitStatus === "error" && (
                        <div className="mb-6 p-4 bg-red-50 border-2 border-red-500 rounded-xl">
                            <div className="flex items-center">
                                <div className="text-red-600">✕</div>
                                <div className="ml-3">
                                    <h3 className="text-red-800 font-medium">Submission Failed</h3>
                                    <p className="text-red-700 text-sm">
                                        Please try again or contact us directly.
                                    </p>
                                </div>
                            </div>
                        </div>
                    )}

                    <form onSubmit={onSubmit} className="space-y-6">
                        {/* Product Information */}
                        <div className="space-y-4">
                            <h2 className="text-lg font-display text-ink border-b-2 border-ink pb-2">
                                Product Information
                            </h2>
                            
                            <div>
                                <label className="block text-sm font-semibold text-ink mb-2">
                                    Product Name *
                                </label>
                                <input
                                    type="text"
                                    value={formData.productName}
                                    onChange={(e) => onInputChange("productName", e.target.value)}
                                    className={`w-full px-4 py-3 border-2 rounded-full bg-white text-ink focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-magenta ${
                                        errors.productName ? "border-red-500" : "border-ink"
                                    }`}
                                    placeholder="Enter the product you're looking for"
                                />
                                {errors.productName && (
                                    <p className="mt-1 text-sm text-red-600">{errors.productName}</p>
                                )}
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-ink mb-2">
                                    Product Image (Optional)
                                </label>
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={(e) => {
                                        const file = e.target.files?.[0];
                                        if (file) onInputChange("productImage", file);
                                    }}
                                    className="w-full px-4 py-3 border-2 border-ink rounded-full bg-white text-ink focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-magenta"
                                />
                                <p className="mt-1 text-sm text-secondary-400">
                                    Upload an image to help us understand what you need
                                </p>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-semibold text-ink mb-2">
                                        Quantity *
                                    </label>
                                    <input
                                        type="number"
                                        min="1"
                                        value={formData.quantity}
                                        onChange={(e) => onInputChange("quantity", parseInt(e.target.value) || 1)}
                                        className={`w-full px-4 py-3 border-2 rounded-full bg-white text-ink focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-magenta ${
                                            errors.quantity ? "border-red-500" : "border-ink"
                                        }`}
                                    />
                                    {errors.quantity && (
                                        <p className="mt-1 text-sm text-red-600">{errors.quantity}</p>
                                    )}
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-ink mb-2">
                                        Target Price (Optional)
                                    </label>
                                    <input
                                        type="number"
                                        step="0.01"
                                        min="0"
                                        value={formData.targetPrice || ""}
                                        onChange={(e) => onInputChange("targetPrice", parseFloat(e.target.value) || 0)}
                                        className="w-full px-4 py-3 border-2 border-ink rounded-full bg-white text-ink focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-magenta"
                                        placeholder="$0.00"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Customer Information */}
                        <div className="space-y-4">
                            <h2 className="text-lg font-display text-ink border-b-2 border-ink pb-2">
                                Your Information
                            </h2>

                            <div>
                                <label className="block text-sm font-semibold text-ink mb-2">
                                    Full Name *
                                </label>
                                <input
                                    type="text"
                                    value={formData.customerName}
                                    onChange={(e) => onInputChange("customerName", e.target.value)}
                                    className={`w-full px-4 py-3 border-2 rounded-full bg-white text-ink focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-magenta ${
                                        errors.customerName ? "border-red-500" : "border-ink"
                                    }`}
                                    placeholder="Enter your full name"
                                />
                                {errors.customerName && (
                                    <p className="mt-1 text-sm text-red-600">{errors.customerName}</p>
                                )}
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-semibold text-ink mb-2">
                                        Email *
                                    </label>
                                    <input
                                        type="email"
                                        value={formData.email}
                                        onChange={(e) => onInputChange("email", e.target.value)}
                                        className={`w-full px-4 py-3 border-2 rounded-full bg-white text-ink focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-magenta ${
                                            errors.email ? "border-red-500" : "border-ink"
                                        }`}
                                        placeholder="your.email@example.com"
                                    />
                                    {errors.email && (
                                        <p className="mt-1 text-sm text-red-600">{errors.email}</p>
                                    )}
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-ink mb-2">
                                        Phone Number *
                                    </label>
                                    <input
                                        type="tel"
                                        value={formData.phone}
                                        onChange={(e) => onInputChange("phone", e.target.value)}
                                        className={`w-full px-4 py-3 border-2 rounded-full bg-white text-ink focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-magenta ${
                                            errors.phone ? "border-red-500" : "border-ink"
                                        }`}
                                        placeholder="+1 (555) 123-4567"
                                    />
                                    {errors.phone && (
                                        <p className="mt-1 text-sm text-red-600">{errors.phone}</p>
                                    )}
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-ink mb-2">
                                    Address *
                                </label>
                                <textarea
                                    rows={3}
                                    value={formData.address}
                                    onChange={(e) => onInputChange("address", e.target.value)}
                                    className={`w-full px-4 py-3 border-2 rounded-2xl bg-white text-ink focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-magenta resize-none ${
                                        errors.address ? "border-red-500" : "border-ink"
                                    }`}
                                    placeholder="Enter your full address"
                                />
                                {errors.address && (
                                    <p className="mt-1 text-sm text-red-600">{errors.address}</p>
                                )}
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-ink mb-2">
                                    Additional Message (Optional)
                                </label>
                                <textarea
                                    rows={4}
                                    value={formData.message}
                                    onChange={(e) => onInputChange("message", e.target.value)}
                                    className="w-full px-4 py-3 border-2 border-ink rounded-2xl bg-white text-ink focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-magenta resize-none"
                                    placeholder="Any additional details, specifications, or special requirements..."
                                />
                            </div>
                        </div>

                        {/* Form Actions */}
                        <div className="flex flex-col sm:flex-row gap-4 pt-6 border-t-2 border-ink">
                            <button
                                type="button"
                                onClick={onReset}
                                className="px-6 py-3 border-2 border-ink text-ink font-bold rounded-full hover:bg-ink hover:text-white transition-colors"
                                disabled={isSubmitting}
                            >
                                Reset Form
                            </button>
                            <button
                                type="submit"
                                className="flex-1 px-6 py-3 bg-magenta text-white font-bold rounded-full hover:bg-primary-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                disabled={isSubmitting}
                            >
                                {isSubmitting ? "Submitting..." : "Submit Request"}
                            </button>
                        </div>
                    </form>

                    <div className="mt-8 p-4 bg-cream border-2 border-ink rounded-xl">
                        <h3 className="text-ink font-bold mb-2">What happens next?</h3>
                        <ul className="text-secondary-400 text-sm space-y-1">
                            <li>• We'll review your request within 24 hours</li>
                            <li>• You'll receive a quote via email or phone</li>
                            <li>• Upon approval, we'll source and deliver your product</li>
                            <li>• Payment is only required after you approve the quote</li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
};