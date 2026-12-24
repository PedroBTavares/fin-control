import Movement from "./models/movement.js";
import { FinancialControl } from "./services/FinancialControl.js";

try {
    const movements = [
        new Movement("Salário mensal", 3500.00, "Salário", "REVENUE", new Date("2026-12-01T09:00:00")),
        new Movement("Compra no supermercado", 245.80, "Alimentação", "EXPENSE", new Date("2026-12-02T14:30:00")),
        new Movement("Conta de energia", 132.45, "Moradia", "EXPENSE", new Date("2026-12-03T10:00:00")),
        new Movement("Freelance de desenvolvimento", 850.00, "Trabalho", "REVENUE", new Date("2026-12-04T16:20:00")),
        new Movement("Mensalidade da academia", 89.90, "Saúde", "EXPENSE", new Date("2026-12-05T08:15:00")),
        new Movement("Venda de livro usado", 45.00, "Vendas", "REVENUE", new Date("2026-12-06T11:40:00")),
        new Movement("Assinatura de streaming", 39.90, "Assinaturas", "EXPENSE", new Date("2026-12-07T12:00:00")),
        new Movement("Almoço em restaurante", 58.50, "Alimentação", "EXPENSE", new Date("2026-12-08T13:10:00")),
        new Movement("Conta de internet", 109.99, "Moradia", "EXPENSE", new Date("2026-12-09T09:30:00")),
        new Movement("Presente de aniversário", 120.00, "Presentes", "EXPENSE", new Date("2026-12-10T17:45:00")),
        new Movement("Rendimento de investimento", 32.75, "Investimentos", "REVENUE", new Date("2026-12-11T10:00:00")),
        new Movement("Combustível", 180.00, "Transporte", "EXPENSE", new Date("2026-12-12T15:20:00")),
        new Movement("Manutenção do computador", 250.00, "Tecnologia", "EXPENSE", new Date("2026-12-13T11:00:00")),
        new Movement("Pagamento de projeto freelance", 600.00, "Trabalho", "REVENUE", new Date("2026-12-14T18:30:00")),
        new Movement("Compra de roupas", 199.90, "Vestuário", "EXPENSE", new Date("2026-12-15T14:00:00")),
        new Movement("Consulta odontológica", 150.00, "Saúde", "EXPENSE", new Date("2026-12-16T09:45:00")),
        new Movement("Reembolso de compra", 75.50, "Reembolsos", "REVENUE", new Date("2026-12-17T13:25:00")),
        new Movement("Compra de material escolar", 87.30, "Educação", "EXPENSE", new Date("2026-12-18T16:10:00")),
        new Movement("Cinema com amigos", 65.00, "Lazer", "EXPENSE", new Date("2026-12-19T19:00:00")),
        new Movement("Bônus recebido", 450.00, "Salário", "REVENUE", new Date("2026-12-20T08:00:00"))
    ];

    const financialControl = new FinancialControl(movements);

    const allMovementsJSON = financialControl.toJSON();
    const allMovementsString = financialControl.toString();

    const revenuesJSON = FinancialControl.toJSON(financialControl.revenues);
    const revenuesString = FinancialControl.toString(financialControl.revenues);

    const expensesJSON = FinancialControl.toJSON(financialControl.expenses);

    const totalValueRevenues = financialControl.totalValueRevenues;
    const totalValueExpense = financialControl.totalValueExpense;
    const balance = financialControl.balance;

    const filterCategory = financialControl.filterMovementsByCategory("Trabalho");
    const filterDateTime = financialControl.filterMovementsByDateTime({initDateTime: new Date(2026, 11, 5), endDateTime: new Date(2026, 11, 10)});
    const filterValue = financialControl.filterMovementsByValue({endValue: 100});

    const movement4 = financialControl.searchMovement(4);
    
    financialControl.removeMovement(4);

    const movement15 = financialControl.searchMovement(15);

    console.log(financialControl.balance);
    
    movement15.value = 155;
    
    console.log(financialControl.balance);
} catch (error) {
    console.log(error);
}