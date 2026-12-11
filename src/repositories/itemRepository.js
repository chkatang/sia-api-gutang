// connecting to the database
const supabase = require("../config/supabaseClient");
// function to get all items from the database
async function getAllItems(){
    const { data, error } = await supabase
        .from("items")
        .select("*")
        .order("created_at", { ascending: false });
// error handling, throw an error if there is an issue with the database query
    if (error) {
        throw error;
    }
    return data;
}
// function to get an item by its ID from the database
async function getItemById(itemID) {
    const { data, error } = await supabase
        .from("items")
        .select("*")
        .eq("itemID", itemID)
        .single();
    // error handling, return null if the item is not found, otherwise throw an error
    if (error) {
        if (error.code === "PGRST116") {
            return null; // Item not found
        }
        throw error;
    }
    return data;
}

module.exports = { 
    getAllItems,
    getItemById,
};
