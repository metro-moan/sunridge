
// src/lib/mock-item-data.ts

// This file contains mock data for individual items within categories.
// In a real application, this data would be fetched from a database like Firestore.

export interface MockItem {
    id: string;
    name: string;
    categoryId: string; // e.g., 'ast1' for Heavy Machinery
    description: string;
    quantity: number;
    dateAcquired: string;
    notes?: { author: string; text: string; date: string }[];
}

const allItems: Record<string, MockItem[]> = {
    assets: [
        { id: 'asset-001', name: 'John Deere 5075E', categoryId: 'ast1', description: 'Primary utility tractor for field work.', quantity: 1, dateAcquired: '2022-03-15', notes: [{author: 'Admin', text: '600-hour service completed.', date: '2023-09-20'}] },
        { id: 'asset-002', name: 'Kubota L3901', categoryId: 'ast1', description: 'Compact tractor for smaller tasks.', quantity: 1, dateAcquired: '2021-08-01', notes: [] },
        { id: 'asset-003', name: 'Center-Pivot Irrigator', categoryId: 'ast2', description: 'Main irrigation system for North Field.', quantity: 1, dateAcquired: '2020-05-10', notes: [] },
        { id: 'asset-004', name: 'Main Dairy Barn', categoryId: 'ast3', description: 'Primary structure for housing dairy cattle.', quantity: 1, dateAcquired: '2019-01-20', notes: [{author: 'Admin', text: 'Roof inspection passed.', date: '2023-11-05'}] },
    ],
    inventory: [
        { id: 'inv-item-001', name: '50-Gallon Diesel Drum', categoryId: 'inv1', description: 'Diesel fuel for tractors and equipment.', quantity: 12, dateAcquired: '2024-03-01', notes: [] },
        { id: 'inv-item-002', name: 'Urea Fertilizer Bag (50kg)', categoryId: 'inv2', description: 'High-nitrogen fertilizer.', quantity: 250, dateAcquired: '2024-02-15', notes: [] },
        { id: 'inv-item-003', name: 'Layer Mash (25kg)', categoryId: 'inv3', description: 'Feed for laying hens.', quantity: 80, dateAcquired: '2024-03-10', notes: [] },
    ],
    locations: [
        { id: 'loc-item-001', name: 'Plot A', categoryId: 'loc1', description: 'Northernmost plot in the North Field.', quantity: 1, dateAcquired: '2019-01-01', notes: [] },
        { id: 'loc-item-002', name: 'Milking Parlor', categoryId: 'loc2', description: 'Automated milking stations.', quantity: 1, dateAcquired: '2019-01-20', notes: [] },
        { id: 'loc-item-003', name: 'Section 1A', categoryId: 'loc3', description: 'Refrigerated section for dairy products.', quantity: 1, dateAcquired: '2019-01-20', notes: [] },
    ],
};

/**
 * Simulates fetching a list of items for a specific category.
 * @param categoryType - The type of category ('assets', 'inventory', 'locations').
 * @param categoryId - The ID of the specific category (e.g., 'ast1').
 * @returns A promise that resolves to an array of items.
 */
export const fetchItemsByCategory = async (categoryType: string, categoryId: string): Promise<MockItem[]> => {
    console.log(`Fetching items for ${categoryType} in category ${categoryId}`);
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 500));
    const itemsForType = allItems[categoryType] || [];
    return itemsForType.filter(item => item.categoryId === categoryId);
};

/**
 * Simulates fetching a single item by its ID.
 * @param categoryType - The type of category ('assets', 'inventory', 'locations').
 * @param itemId - The ID of the item to fetch.
 * @returns A promise that resolves to the item, or undefined if not found.
 */
export const fetchItemById = async (categoryType: string, itemId: string): Promise<MockItem | undefined> => {
    console.log(`Fetching item ${itemId} from ${categoryType}`);
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 300));
    const itemsForType = allItems[categoryType] || [];
    return itemsForType.find(item => item.id === itemId);
};
