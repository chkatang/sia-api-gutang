// Christhan Jophet K. Gutang       BSIT2-B1
// importing the itemRepository module to interact with the database
const itemRepository = require('../repositories/itemRepository');

async function getAllItem() {
    return await itemRepository.getAllItems();
}

async function getItemById(itemID) {
    const item = await itemRepository.getItemById(itemID);
    // error handling to throw an error if the item is not found
    if (!item) {
        const error = new Error("Item not found");
        error.statusCode = 404;
        throw error;
    }
    return item;
}

module.exports = {
    getAllItem,
    getItemById,
};
