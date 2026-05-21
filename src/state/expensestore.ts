import { Injectable, signal } from '@angular/core';
import { Expense } from '../types/expense';
import { expensesData } from '../junkdata/junkdata';

@Injectable({ providedIn: 'root' })
export class ExpenseStore {
  expenses = signal<Expense[]>([]);

  searchByFunction(query: string) {
    if(query===''){
        this.expenses.set(expensesData);
        return;
    }
    const searchedList: Expense[] = this.expenses().filter((e) =>
      e.description.toLowerCase().includes(query.toLowerCase()),
    );
    this.expenses.set(searchedList);
  }

  setExpenses(data: Expense[]) {
    this.expenses.set(data);
  }

  addExpense(expense: Expense) {
    
  }

  deleteExpense(id: number) {
    
  }
}
