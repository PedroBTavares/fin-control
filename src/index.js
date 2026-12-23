import Movement from "./models/Movement.js";

try {
    const movement1 = new Movement("descrição", 1500, "energia", "EXPENSE")
    console.log(movement1.toString() + "\n");
    console.log(movement1.toJSON());
    console.log("\n" + JSON.stringify(movement1) + "\n");

    movement1.description = "nova descrição";
    movement1.value = 1750;
    movement1.category = "vendas";
    movement1.dateTime = new Date("12-12-2026");
    movement1.type = "REVENUE";
    console.log(movement1.toJSON());
    
    const movement2 = new Movement("nova movimentação", 1000, "compras", "EXPENSE", new Date(2025,2,30));
    console.log(movement2.toJSON());
} catch (error) {
    console.log(error);
}