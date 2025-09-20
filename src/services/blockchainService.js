// This is a mock blockchain service that uses localStorage for persistence.

const loadBlockchain = () => {
    const storedBlockchain = localStorage.getItem('mockBlockchain');
    return storedBlockchain ? JSON.parse(storedBlockchain) : {};
};

const saveBlockchain = (blockchain) => {
    localStorage.setItem('mockBlockchain', JSON.stringify(blockchain));
};

export const registerBatch = async (batchId, medicines) => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const blockchain = loadBlockchain();
            if (blockchain[batchId]) {
                return reject(new Error("Batch with this ID already exists."));
            }

            blockchain[batchId] = {
                medicines,
                status: "Authentic",
                registeredAt: new Date().toISOString()
            };
            saveBlockchain(blockchain);
            console.log(`Mock blockchain: Batch ${batchId} registered.`);
            resolve({ hash: `mock_tx_${Date.now()}` });
        }, 1000);
    });
};

// Updated function to return the full batch object
export const getBatch = async (batchId) => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const blockchain = loadBlockchain();
            const batch = blockchain[batchId];

            if (!batch) {
                return reject(new Error("Batch not found."));
            }
            
            // Logic to check status based on data
            let currentStatus = batch.status;
            const now = new Date();
            const isExpired = batch.medicines.some(med => new Date(med.expiryDate) < now);
            
            if (isExpired) {
                currentStatus = "Expired";
            }
            
            // Return the batch object with the calculated status
            resolve({ ...batch, status: currentStatus });
        }, 500);
    });
};

export const setRecalled = async (batchId) => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const blockchain = loadBlockchain();
            const batch = blockchain[batchId];
            if (!batch) {
                return reject(new Error("Batch not found."));
            }
            
            batch.status = "Recalled";
            saveBlockchain(blockchain);
            console.log(`Mock blockchain: Batch ${batchId} recalled.`);
            resolve("Recalled");
        }, 500);
    });
};