"use client";

import {
	PreOrderProduct,
	PreOrderFormData,
	PreOrderFormErrors,
} from "../../imports";

export interface PreOrderDesignProps {
    product: PreOrderProduct;
    formData: PreOrderFormData;
    errors: PreOrderFormErrors;
    selectedImageIndex: number;
    showImageModal: boolean;
    isSubmitting: boolean;
    submitStatus: "success" | "error" | null;
    totalPrice: number;
    onInputChange: (field: keyof PreOrderFormData, value: string | number | boolean) => void;
    onImageClick: (index: number) => void;
    onCloseImageModal: () => void;
    onSubmitPreOrder: (e: React.FormEvent) => void;
    onBackToProducts: () => void;
    onShareProduct: () => void;
}

export const PreOrderDesign = ({
    product,
    formData,
    errors,
    selectedImageIndex,
    showImageModal,
    isSubmitting,
    submitStatus,
    totalPrice,
    onInputChange,
    onImageClick,
    onCloseImageModal,
    onSubmitPreOrder,
    onBackToProducts,
    onShareProduct,
}: PreOrderDesignProps) => {
    return (
        <div className="min-h-screen bg-cream py-8">
            <div className="container mx-auto px-4">
                {/* Header */}
                <div className="mb-8">
                    <button
                        onClick={onBackToProducts}
                        className="mb-4 px-6 py-2.5 border-2 border-ink text-ink font-bold rounded-full hover:bg-ink hover:text-white transition-colors"
                    >
                        ← Back to Products
                    </button>
                </div>

                {submitStatus === "success" && (
                    <div className="mb-8 p-6 bg-green-50 border-2 border-green-500 rounded-xl max-w-4xl mx-auto">
                        <div className="text-center">
                            <div className="text-green-600 text-5xl mb-4">✓</div>
                            <h2 className="text-2xl font-display text-green-800 mb-2">Pre-Order Confirmed!</h2>
                            <p className="text-green-700">
                                Thank you for your pre-order. We'll contact you when the product becomes available.
                            </p>
                        </div>
                    </div>
                )}

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
                    {/* Product Information */}
                    <div className="space-y-6">
                        {/* Product Images */}
                        <div className="bg-white rounded-xl border-2 border-ink p-6">
                            <div className="aspect-square mb-4 overflow-hidden rounded-xl rangeen-weave">
                                <img
                                    src={product.images[selectedImageIndex]}
                                    alt={product.name}
                                    className="w-full h-full object-cover cursor-pointer"
                                    onClick={() => onImageClick(selectedImageIndex)}
                                />
                            </div>
                            
                            {product.images.length > 1 && (
                                <div className="flex gap-2 overflow-x-auto">
                                    {product.images.map((image, index) => (
                                        <button
                                            key={index}
                                            onClick={() => onImageClick(index)}
                                            className={`flex-shrink-0 w-16 h-16 rounded-lg overflow-hidden border-2 transition-colors ${
                                                index === selectedImageIndex ? "border-magenta" : "border-ink"
                                            }`}
                                        >
                                            <img
                                                src={image}
                                                alt={`${product.name} - ${index + 1}`}
                                                className="w-full h-full object-cover"
                                            />
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Product Details */}
                        <div className="bg-white rounded-xl border-2 border-ink p-6">
                            <div className="flex justify-between items-start mb-4">
                                <h1 className="text-2xl md:text-3xl font-display text-ink">{product.name}</h1>
                                <button
                                    onClick={onShareProduct}
                                    className="p-2 text-ink hover:text-magenta transition-colors"
                                    title="Share product"
                                >
                                    📤
                                </button>
                            </div>
                            
                            <div className="mb-6">
                                <div className="flex items-center gap-2 mb-2">
                                    <span className="px-3 py-1 bg-magenta text-white text-sm font-bold uppercase tracking-wide rounded-full">
                                        Pre-Order
                                    </span>
                                    {product.availableDate && (
                                        <span className="text-sm text-secondary-400">
                                            Available: {product.availableDate}
                                        </span>
                                    )}
                                </div>
                                
                                <div className="text-2xl font-display text-ink mb-2">
                                    ${product.estimatedPrice?.toFixed(2) || product.basePrice.toFixed(2)}
                                    {product.estimatedPrice && (
                                        <span className="text-sm text-secondary-400 ml-2">(Estimated)</span>
                                    )}
                                </div>

                                <p className="text-secondary-400 leading-relaxed">{product.description}</p>
                            </div>

                            {/* Features */}
                            {product.features.length > 0 && (
                                <div className="mb-6">
                                    <h3 className="font-display text-ink mb-3">Key Features</h3>
                                    <ul className="space-y-2">
                                        {product.features.map((feature, index) => (
                                            <li key={index} className="flex items-start">
                                                <span className="text-magenta mr-2 mt-1">✓</span>
                                                <span className="text-ink">{feature}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}

                            {/* Specifications */}
                            {Object.keys(product.specifications).length > 0 && (
                                <div>
                                    <h3 className="font-display text-ink mb-3">Specifications</h3>
                                    <dl className="grid grid-cols-1 gap-2">
                                        {Object.entries(product.specifications).map(([key, value]) => (
                                            <div key={key} className="flex">
                                                <dt className="font-bold text-ink w-1/3">{key}:</dt>
                                                <dd className="text-secondary-400 w-2/3">{value}</dd>
                                            </div>
                                        ))}
                                    </dl>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Pre-Order Form */}
                    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                        <h2 className="text-xl font-display text-ink mb-6">Place Pre-Order</h2>

                        {submitStatus === "error" && (
                            <div className="mb-6 p-4 bg-red-50 border-2 border-red-500 rounded-xl">
                                <p className="text-red-800">Failed to submit pre-order. Please try again.</p>
                            </div>
                        )}

                        <form onSubmit={onSubmitPreOrder} className="space-y-4">
                            {/* Quantity */}
                            <div>
                                <label className="block text-sm font-semibold text-ink mb-2">
                                    Quantity *
                                </label>
                                <input
                                    type="number"
                                    min={product.minQuantity}
                                    max={product.maxQuantity}
                                    value={formData.quantity}
                                    onChange={(e) => onInputChange("quantity", parseInt(e.target.value) || product.minQuantity)}
                                    className={`w-full px-4 py-3 border-2 rounded-full bg-white text-ink focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-magenta ${
                                        errors.quantity ? "border-red-500" : "border-ink"
                                    }`}
                                />
                                <p className="mt-1 text-sm text-secondary-400">
                                    Min: {product.minQuantity}{product.maxQuantity ? `, Max: ${product.maxQuantity}` : ""}
                                </p>
                                {errors.quantity && (
                                    <p className="mt-1 text-sm text-red-600">{errors.quantity}</p>
                                )}
                            </div>

                            {/* Customer Information */}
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
                                    Additional Notes
                                </label>
                                <textarea
                                    rows={3}
                                    value={formData.notes}
                                    onChange={(e) => onInputChange("notes", e.target.value)}
                                    className="w-full px-4 py-3 border-2 border-ink rounded-2xl bg-white text-ink focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-magenta resize-none"
                                    placeholder="Any special requests or notes..."
                                />
                            </div>

                            {/* Total */}
                            <div className="border-t-2 border-ink pt-4">
                                <div className="flex justify-between items-center text-lg font-display text-ink">
                                    <span>Total:</span>
                                    <span>${totalPrice.toFixed(2)}</span>
                                </div>
                            </div>

                            {/* Terms */}
                            <div className="flex items-start">
                                <input
                                    type="checkbox"
                                    id="agreeToTerms"
                                    checked={formData.agreeToTerms}
                                    onChange={(e) => onInputChange("agreeToTerms", e.target.checked)}
                                    className="mt-1 mr-3 accent-magenta"
                                />
                                <label htmlFor="agreeToTerms" className="text-sm text-ink">
                                    I agree to the{" "}
                                    <a href="/terms" className="text-magenta hover:text-primary-600 underline">
                                        terms and conditions
                                    </a>{" "}
                                    and understand this is a pre-order that will be charged when the product becomes available.
                                </label>
                            </div>
                            {errors.agreeToTerms && (
                                <p className="text-sm text-red-600">{errors.agreeToTerms}</p>
                            )}

                            <button
                                type="submit"
                                disabled={isSubmitting || !product.isActive}
                                className="w-full px-6 py-3 bg-magenta text-white font-bold rounded-full hover:bg-primary-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {isSubmitting ? "Placing Pre-Order..." : "Place Pre-Order"}
                            </button>
                        </form>

                        <div className="mt-6 p-4 bg-cream border-2 border-ink rounded-xl">
                            <h3 className="text-ink font-bold mb-2">Pre-Order Information</h3>
                            <ul className="text-secondary-400 text-sm space-y-1">
                                <li>• No payment required now</li>
                                <li>• You'll be charged only when item ships</li>
                                <li>• Cancel anytime before shipping</li>
                                <li>• Priority access when available</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>

            {/* Image Modal */}
            {showImageModal && (
                <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
                    <div className="relative max-w-4xl max-h-full">
                        <button
                            onClick={onCloseImageModal}
                            className="absolute top-4 right-4 text-white text-2xl font-bold bg-black bg-opacity-50 rounded-full w-10 h-10 flex items-center justify-center hover:bg-opacity-75 transition-all z-10"
                        >
                            ×
                        </button>
                        <img
                            src={product.images[selectedImageIndex]}
                            alt={`${product.name} - Image ${selectedImageIndex + 1}`}
                            className="max-w-full max-h-full rounded-lg"
                        />
                        
                        {product.images.length > 1 && (
                            <>
                                <button
                                    onClick={() => onImageClick(selectedImageIndex === 0 ? product.images.length - 1 : selectedImageIndex - 1)}
                                    className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white text-2xl font-bold bg-black bg-opacity-50 rounded-full w-10 h-10 flex items-center justify-center hover:bg-opacity-75 transition-all"
                                >
                                    ‹
                                </button>
                                <button
                                    onClick={() => onImageClick(selectedImageIndex === product.images.length - 1 ? 0 : selectedImageIndex + 1)}
                                    className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white text-2xl font-bold bg-black bg-opacity-50 rounded-full w-10 h-10 flex items-center justify-center hover:bg-opacity-75 transition-all"
                                >
                                    ›
                                </button>
                                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 text-white text-sm">
                                    {selectedImageIndex + 1} / {product.images.length}
                                </div>
                            </>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};