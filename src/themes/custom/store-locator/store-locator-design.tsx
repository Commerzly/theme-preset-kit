"use client";

import {
	Store,
} from "../../imports";

export interface StoreLocatorDesignProps {
    stores: Store[];
    selectedStore: Store | null;
    searchQuery: string;
    mapCenter: { lat: number; lng: number };
    onStoreSelect: (storeId: number) => void;
    onSearch: (query: string) => void;
    onGetDirections: (store: Store) => void;
    onCallStore: (phone: string) => void;
    onShareStore: (store: Store) => void;
}

export const StoreLocatorDesign = ({
    stores,
    selectedStore,
    searchQuery,
    mapCenter,
    onStoreSelect,
    onSearch,
    onGetDirections,
    onCallStore,
    onShareStore,
}: StoreLocatorDesignProps) => {
    return (
        <div className="min-h-screen bg-cream">
            <div className="container mx-auto px-4 py-8">
                {/* Header */}
                <div className="mb-8">
                    <p className="kicker mb-2">Store Locator</p>
                    <h1 className="text-3xl font-display text-ink mb-4">Find Our Stores</h1>
                    <p className="text-secondary-400">Locate our stores near you and get directions</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Store List */}
                    <div className="lg:col-span-1">
                        {/* Search */}
                        <div className="mb-6">
                            <input
                                type="text"
                                placeholder="Search stores..."
                                value={searchQuery}
                                onChange={(e) => onSearch(e.target.value)}
                                className="w-full px-4 py-3 border-2 border-ink rounded-full bg-white text-ink focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-magenta"
                            />
                        </div>

                        {/* Store List */}
                        <div className="space-y-4 max-h-96 overflow-y-auto">
                            {stores.length === 0 ? (
                                <p className="text-secondary-400 text-center py-4">No stores found</p>
                            ) : (
                                stores.map((store) => (
                                    <div
                                        key={store.id}
                                        onClick={() => onStoreSelect(store.id)}
                                        className={`p-4 border-2 rounded-xl cursor-pointer transition-colors ${
                                            selectedStore?.id === store.id
                                                ? "border-magenta bg-cream"
                                                : "border-ink hover:bg-cream"
                                        }`}
                                    >
                                        <h3 className="font-display text-ink mb-2">{store.name}</h3>
                                        <p className="text-sm text-secondary-400 mb-2">{store.address}</p>
                                        <p className="text-sm text-secondary-400 mb-3">
                                            📞 {store.phone}
                                        </p>
                                        {store.openTime && (
                                            <p className="text-sm text-green-600 mb-3">
                                                🕒 {store.openTime}
                                            </p>
                                        )}
                                        <div className="flex gap-2">
                                            <button
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    onGetDirections(store);
                                                }}
                                                className="px-4 py-1.5 bg-magenta text-white text-sm font-bold rounded-full hover:bg-primary-600 transition-colors"
                                            >
                                                Directions
                                            </button>
                                            <button
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    onCallStore(store.phone);
                                                }}
                                                className="px-4 py-1.5 bg-ink text-white text-sm font-bold rounded-full hover:bg-secondary-700 transition-colors"
                                            >
                                                Call
                                            </button>
                                            <button
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    onShareStore(store);
                                                }}
                                                className="px-4 py-1.5 border-2 border-ink text-ink text-sm font-bold rounded-full hover:bg-ink hover:text-white transition-colors"
                                            >
                                                Share
                                            </button>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>

                    {/* Map */}
                    <div className="lg:col-span-2">
                        <div className="bg-white rounded-xl border-2 border-ink h-96 lg:h-[600px] overflow-hidden">
                            {selectedStore ? (
                                <iframe
                                    src={`https://maps.google.com/maps?q=${selectedStore.lat},${selectedStore.lng}&hl=en&z=15&output=embed`}
                                    width="100%"
                                    height="100%"
                                    style={{ border: 0, borderRadius: "8px" }}
                                    allowFullScreen
                                    loading="lazy"
                                    referrerPolicy="no-referrer-when-downgrade"
                                    title={`Map showing ${selectedStore.name}`}
                                />
                            ) : (
                                <iframe
                                    src={`https://maps.google.com/maps?q=${mapCenter.lat},${mapCenter.lng}&hl=en&z=12&output=embed`}
                                    width="100%"
                                    height="100%"
                                    style={{ border: 0, borderRadius: "8px" }}
                                    allowFullScreen
                                    loading="lazy"
                                    referrerPolicy="no-referrer-when-downgrade"
                                    title="Store locations map"
                                />
                            )}
                        </div>
                    </div>
                </div>

                {/* Selected Store Info */}
                {selectedStore && (
                    <div className="mt-8 bg-white rounded-xl border-2 border-ink p-6">
                        <h2 className="text-xl font-display text-ink mb-4">{selectedStore.name}</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <p className="text-secondary-400 mb-2">
                                    <span className="font-bold text-ink">Address:</span> {selectedStore.address}
                                </p>
                                <p className="text-secondary-400 mb-2">
                                    <span className="font-bold text-ink">Phone:</span> {selectedStore.phone}
                                </p>
                                {selectedStore.email && (
                                    <p className="text-gray-600 mb-2">
                                        <span className="font-medium">Email:</span> {selectedStore.email}
                                    </p>
                                )}
                                {selectedStore.openTime && (
                                    <p className="text-gray-600 mb-2">
                                        <span className="font-medium">Hours:</span> {selectedStore.openTime}
                                    </p>
                                )}
                            </div>
                            <div className="flex flex-col gap-2">
                                <button
                                    onClick={() => onGetDirections(selectedStore)}
                                    className="px-6 py-2.5 bg-magenta text-white font-bold rounded-full hover:bg-primary-600 transition-colors"
                                >
                                    Get Directions
                                </button>
                                <button
                                    onClick={() => onCallStore(selectedStore.phone)}
                                    className="px-6 py-2.5 bg-ink text-white font-bold rounded-full hover:bg-secondary-700 transition-colors"
                                >
                                    Call Store
                                </button>
                                <button
                                    onClick={() => onShareStore(selectedStore)}
                                    className="px-6 py-2.5 border-2 border-ink text-ink font-bold rounded-full hover:bg-ink hover:text-white transition-colors"
                                >
                                    Share Store
                                </button>
                            </div>
                        </div>
                        {selectedStore.description && (
                            <div className="mt-4">
                                <p className="text-secondary-400">{selectedStore.description}</p>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};