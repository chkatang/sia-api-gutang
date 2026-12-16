// Christhan Jophet K. Gutang       BSIT2-B1
const supabase = require('../config/supabaseClient');
// function to get all orders from the database
async function getAllOrders() {
    const { data, error } = await supabase
        .from("orders")
        .select("*")
        .order("created_at", { ascending: true })
        .order("status  ", { ascending: true });
// error handling to throw an error if there is an issue with the database query
    if (error) {
        throw error;
    }
    return data;
}
// function to get an order by its ID from the database
async function getOrderById(orderID) {
    const { data, error } = await supabase
        .from("orders")
        .select("*")
        .eq("orderID", orderID)
        .single();
// error handling which returns null if the order is not found, otherwise throws an error
    if (error) {
        if (error.code === "PGRST116") {
            return null; // Order not found
        }
        throw error;
    }
    return data;
}

module.exports = {
    getAllOrders,
    getOrderById,
};