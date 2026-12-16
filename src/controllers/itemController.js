// Christhan Jophet K. Gutang       BSIT2-B1
// importing the itemService module to handle business logic
const itemService = require('../services/itemService');
// request response function to get all items from the database and send them as a JSON response
async function getAllItems(req, res) {
    try {
        const items = await itemService.getAllItem();
        
        return res.status(200).json({
            success: true,
            message: "Items retrieved successfully",
            data: items,
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
}
// request response function for getting an item by its ID from the database and sending it as a JSON response
async function getItemById(req, res) {
    try {
        const { id } = req.params;

        const item = await itemService.getItemById(id);
        return res.status(200).json({
            success: true,
            message: 'Item retrieved successfully',
            data: item,
        });
    } catch (error) {
        return res.status(error.statusCode || 500).json({
            success: false,
            message: error.message,
        });
    }
}

module.exports = {
    getAllItems,
    getItemById,
};