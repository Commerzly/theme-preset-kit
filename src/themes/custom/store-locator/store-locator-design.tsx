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
        <div className="min-h-screen bg-gray-50">
            <div className="container mx-auto px-4 py-8">
                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900 mb-4">Find Our Stores</h1>
                    <p className="text-gray-600">Locate our stores near you and get directions</p>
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
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            />
                        </div>

                        {/* Store List */}
                        <div className="space-y-4 max-h-96 overflow-y-auto">
                            {stores.length === 0 ? (
                                <p className="text-gray-500 text-center py-4">No stores found</p>
                            ) : (
                                stores.map((store) => (
                                    <div
                                        key={store.id}
                                        onClick={() => onStoreSelect(store.id)}
                                        className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                                            selectedStore?.id === store.id
                                                ? "border-blue-500 bg-blue-50"
                                                : "border-gray-200 hover:border-gray-300"
                                        }`}
                                    >
                                        <h3 className="font-semibold text-gray-900 mb-2">{store.name}</h3>
                                        <p className="text-sm text-gray-600 mb-2">{store.address}</p>
                                        <p className="text-sm text-gray-600 mb-3">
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
                                                className="px-3 py-1 bg-blue-600 text-white text-sm rounded hover:bg-blue-700 transition-colors"
                                            >
                                                Directions
                                            </button>
                                            <button
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    onCallStore(store.phone);
                                                }}
                                                className="px-3 py-1 bg-green-600 text-white text-sm rounded hover:bg-green-700 transition-colors"
                                            >
                                                Call
                                            </button>
                                            <button
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    onShareStore(store);
                                                }}
                                                className="px-3 py-1 bg-gray-600 text-white text-sm rounded hover:bg-gray-700 transition-colors"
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
                        <div className="bg-white rounded-lg shadow-sm border border-gray-200 h-96 lg:h-[600px]">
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
                    <div className="mt-8 bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                        <h2 className="text-xl font-bold text-gray-900 mb-4">{selectedStore.name}</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <p className="text-gray-600 mb-2">
                                    <span className="font-medium">Address:</span> {selectedStore.address}
                                </p>
                                <p className="text-gray-600 mb-2">
                                    <span className="font-medium">Phone:</span> {selectedStore.phone}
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
                                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                                >
                                    Get Directions
                                </button>
                                <button
                                    onClick={() => onCallStore(selectedStore.phone)}
                                    className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                                >
                                    Call Store
                                </button>
                                <button
                                    onClick={() => onShareStore(selectedStore)}
                                    className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
                                >
                                    Share Store
                                </button>
                            </div>
                        </div>
                        {selectedStore.description && (
                            <div className="mt-4">
                                <p className="text-gray-600">{selectedStore.description}</p>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};