import { Expense } from "../types/expense";



export interface ExpenseResponse {
 expenses: Expense[];
 page: number;
 pageSize: number;
}