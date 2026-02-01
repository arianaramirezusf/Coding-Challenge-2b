let itemName = ("USB-C Cable");
let unitCost = 3.25;
let currentStock = 120;
let reorderLevel = 30;
let targetStock = 150;
let weeklyDemand = 25;
let supplierLeadTimeWeeks = 2;


let weeksOfCover = weeklyDemand > 0 ? currentStock / weeklyDemand : Infinity;
let stockDeficit = Math.max(0, targetStock - currentStock);
let reorderQuantity = (currentStock <= reorderLevel || weeksOfCover < supplierLeadTimeWeeks) ? Math.ceil(stockDeficit) : 0;
let estimatedReorderCost = reorderQuantity * unitCost;
let reorderNow = currentStock <= reorderLevel || weeksOfCover < supplierLeadTimeWeeks;


console.log("itemName");
console.log("weeksOfCover");
console.log("reorderNow");
console.log("reorderQuantity .toFixed(2)");
console.log("estimatedReorderCost");

