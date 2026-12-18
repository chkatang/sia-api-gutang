//Christhan Jophet K. Gutang        BSIT2-B2
const router = require("express").Router();
const itemController = require("../controllers/itemController");

router.get("/", itemController.getAllItems);
router.get("/:id", itemController.getItemById);

module.exports = router;

