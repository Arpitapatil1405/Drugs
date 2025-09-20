// This service now makes network requests to a simple backend API
// instead of using the browser's local storage.

// The base URL will be your Vercel deployment URL (e.g., https://your-project.vercel.app)
const API_BASE_URL = window.location.origin;

/**
 * Registers a new medicine batch via a backend API.
 * @param {string} batchId The unique ID for the batch.
 * @param {Array<Object>} medicines An array of medicine objects to be stored.
 */
export const registerBatch = async (batchId, medicines) => {
    try {
        const response = await fetch(`${API_BASE_URL}/api/batches?batchId=${batchId}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ medicines, status: 'Authentic' })
        });

        const data = await response.json();
        
        if (!response.ok) {
            throw new Error(data.error || 'Failed to register batch.');
        }

        return { hash: `mock_tx_${Date.now()}`, message: data.message };

    } catch (error) {
        console.error("API error during registration:", error);
        throw error;
    }
};

/**
 * Retrieves a full batch object from the backend API.
 * @param {string} batchId The unique ID of the batch to retrieve.
 * @returns {Promise<Object>} The full batch object, including medicines and status.
 */
export const getBatch = async (batchId) => {
    try {
        const response = await fetch(`${API_BASE_URL}/api/batches?batchId=${batchId}`);
        const data = await response.json();

        if (response.status === 404) {
            // If the batch is not found, we handle this as an expected error.
            throw new Error("Batch not found.");
        }
        
        if (!response.ok) {
            throw new Error(data.error || 'Failed to fetch batch data.');
        }
        
        // This is a simple mock check for expiration based on the fetched data.
        let currentStatus = data.status;
        const now = new Date();
        const isExpired = data.medicines.some(med => new Date(med.expiryDate) < now);

        if (isExpired) {
            currentStatus = "Expired";
        }
        
        return { ...data, status: currentStatus };

    } catch (error) {
        console.error("API error during fetching:", error);
        throw error;
    }
};

/**
 * Updates a batch's status to "Recalled" via the backend API.
 * @param {string} batchId The unique ID of the batch to recall.
 */
export const setRecalled = async (batchId) => {
    try {
        const response = await fetch(`${API_BASE_URL}/api/batches?batchId=${batchId}`, {
            method: 'PATCH', // Using PATCH to update the status
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ status: "Recalled" })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || 'Failed to recall batch.');
        }
        
        return "Recalled";
        
    } catch (error) {
        console.error("API error during recall:", error);
        throw error;
    }
};