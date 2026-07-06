"use client";

import {
	Store,
} from "../../imports";

export interface StoreDetailDesignProps {
    store: Store;
    selectedImageIndex: number;
    showImageModal: boolean;
    onGetDirections: () => void;
    onCallStore: () => void;
    onEmailStore: () => void;
    onShareStore: () => void;
    onImageClick: (index: number) => void;
    onCloseImageModal: () => void;
    onBackToList: () => void;
}

export const StoreDetailDesign = ({
    store,
    selectedImageIndex,
    showImageModal,
    onGetDirections,
    onCallStore,
    onEmailStore,
    onShareStore,
    onImageClick,
    onCloseImageModal,
    onBackToList,
}: StoreDetailDesignProps) => {
    return (
        <div className="min-h-screen bg-cream">
            <div className="container mx-auto px-4 py-8">
                {/* Header */}
                <div className="mb-8">
                    <button
                        onClick={onBackToList}
                        className="mb-4 px-6 py-2.5 border-2 border-ink text-ink font-bold rounded-full hover:bg-ink hover:text-white transition-colors"
                    >
                        ← Back to Store List
                    </button>
                    <h1 className="text-3xl font-display text-ink mb-2">{store.name}</h1>
                    <p className="text-secondary-400">{store.address}</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Store Information */}
                    <div className="space-y-6">
                        {/* Contact Info */}
                        <div className="bg-white rounded-xl border-2 border-ink p-6">
                            <h2 className="text-xl font-display text-ink mb-4">Contact Information</h2>
                            <div className="space-y-3">
                                <p className="text-secondary-400">
                                    <span className="font-bold text-ink">📍 Address:</span> {store.address}
                                </p>
                                <p className="text-secondary-400">
                                    <span className="font-bold text-ink">📞 Phone:</span> {store.phone}
                                </p>
                                {store.email && (
                                    <p className="text-gray-600">
                                        <span className="font-medium">✉️ Email:</span> {store.email}
                                    </p>
                                )}
                                {store.openTime && (
                                    <p className="text-gray-600">
                                        <span className="font-medium">🕒 Hours:</span> {store.openTime}
                                    </p>
                                )}
                            </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="bg-white rounded-xl border-2 border-ink p-6">
                            <h2 className="text-xl font-display text-ink mb-4">Quick Actions</h2>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <button
                                    onClick={onGetDirections}
                                    className="px-4 py-3 bg-magenta text-white font-bold rounded-full hover:bg-primary-600 transition-colors text-center"
                                >
                                    🗺️ Get Directions
                                </button>
                                <button
                                    onClick={onCallStore}
                                    className="px-4 py-3 bg-ink text-white font-bold rounded-full hover:bg-secondary-700 transition-colors text-center"
                                >
                                    📞 Call Store
                                </button>
                                {store.email && (
                                    <button
                                        onClick={onEmailStore}
                                        className="px-4 py-3 border-2 border-ink text-ink font-bold rounded-full hover:bg-ink hover:text-white transition-colors text-center"
                                    >
                                        ✉️ Email Store
                                    </button>
                                )}
                                <button
                                    onClick={onShareStore}
                                    className="px-4 py-3 border-2 border-ink text-ink font-bold rounded-full hover:bg-ink hover:text-white transition-colors text-center"
                                >
                                    📤 Share Store
                                </button>
                            </div>
                        </div>

                        {/* Description */}
                        {store.description && (
                            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                                <h2 className="text-xl font-bold text-gray-900 mb-4">About This Store</h2>
                                <p className="text-secondary-400 leading-relaxed">{store.description}</p>
                            </div>
                        )}

                        {/* Store Images */}
                        {store.images && store.images.length > 0 && (
                            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                                <h2 className="text-xl font-bold text-gray-900 mb-4">Store Photos</h2>
                                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                                    {store.images.map((image, index) => (
                                        <div
                                            key={index}
                                            className="relative aspect-square cursor-pointer overflow-hidden rounded-lg border-2 border-ink hover:opacity-90 transition-opacity"
                                            onClick={() => onImageClick(index)}
                                        >
                                            <img
                                                src={image}
                                                alt={`${store.name} - Image ${index + 1}`}
                                                className="w-full h-full object-cover"
                                            />
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Map */}
                    <div className="lg:sticky lg:top-8">
                        <div className="bg-white rounded-xl border-2 border-ink p-4">
                            <h2 className="text-xl font-bold text-gray-900 mb-4">Location</h2>
                            <div className="h-96">
                                <iframe
                                    src={`https://maps.google.com/maps?q=${store.lat},${store.lng}&hl=en&z=16&output=embed`}
                                    width="100%"
                                    height="100%"
                                    style={{ border: 0, borderRadius: "8px" }}
                                    allowFullScreen
                                    loading="lazy"
                                    referrerPolicy="no-referrer-when-downgrade"
                                    title={`Map showing ${store.name} location`}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Image Modal */}
            {showImageModal && store.images && store.images.length > 0 && (
                <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
                    <div className="relative max-w-4xl max-h-full">
                        <button
                            onClick={onCloseImageModal}
                            className="absolute top-4 right-4 text-white text-2xl font-bold bg-black bg-opacity-50 rounded-full w-10 h-10 flex items-center justify-center hover:bg-opacity-75 transition-all z-10"
                        >
                            ×
                        </button>
                        <img
                            src={store.images[selectedImageIndex]}
                            alt={`${store.name} - Image ${selectedImageIndex + 1}`}
                            className="max-w-full max-h-full rounded-lg"
                        />
                        
                        {/* Image navigation */}
                        {store.images.length > 1 && (
                            <>
                                <button
                                    onClick={() => onImageClick(selectedImageIndex === 0 ? store.images!.length - 1 : selectedImageIndex - 1)}
                                    className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white text-2xl font-bold bg-black bg-opacity-50 rounded-full w-10 h-10 flex items-center justify-center hover:bg-opacity-75 transition-all"
                                >
                                    ‹
                                </button>
                                <button
                                    onClick={() => onImageClick(selectedImageIndex === store.images!.length - 1 ? 0 : selectedImageIndex + 1)}
                                    className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white text-2xl font-bold bg-black bg-opacity-50 rounded-full w-10 h-10 flex items-center justify-center hover:bg-opacity-75 transition-all"
                                >
                                    ›
                                </button>
                                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 text-white text-sm">
                                    {selectedImageIndex + 1} / {store.images.length}
                                </div>
                            </>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};