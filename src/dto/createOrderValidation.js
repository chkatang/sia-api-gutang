// Christhan Jophet K. Gutang       BSIT2-B1
function validateCreateOrder(payload) {
    const errors = [];
    // customerID validation
    if (!payload.customerID) {
        errors.push("customerID is required.");
    }
    // item payload validation
    if (!Array.isArray(payload.items) || payload.items.length === 0) {
        errors.push("At least one item is required.");
    }
    // itemID and item quantity validation
    if (Array.isArray(payload.items)) {
        payload.items.forEach((item, index) => {
            if (!item.itemID) {
                errors.push(`Item ${index + 1} itemID is required.`);
            }
            if (!Number.isInteger(item.quantity) || item.quantity <= 0) {
                errors.push(`Item ${index + 1} quantity must be a positive integer.`);
            }
        });
    }
    // return an output when this function or method is called
    return {
        isValid: errors.length === 0,
        errors,
    };
}

module.exports = { validateCreateOrder };
