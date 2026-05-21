import { Component, Input } from '@angular/core';
import { Expense } from '../../types/expense';



@Component({
  selector: 'app-expense-card',
  imports: [],
  templateUrl: './expense-card.html',
  styleUrl: './expense-card.css',
})
export class ExpenseCard {
 @Input() expense: Expense = {
    id: 2,
    date: '2026-05-18T14:14:45.2952722',
    amount: 56,
    description: 'this is for elect',
    category: 'Common expensive',
  };
}
