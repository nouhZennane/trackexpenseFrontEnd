import { inject, Injectable, signal } from '@angular/core';
import { FetchStatus } from '../enums/fetchstatus';
import { ExpenseResponse } from '../interfaces/expenseresp';
import { wait } from '../helpers/wait';
import { ExpenseStore } from './expensestore';
import { FetchApi } from '../api/fetchapi';

@Injectable({ providedIn: 'root' })
export class FetchPage {
  constructor() {}

  expenseStore = inject(ExpenseStore);
  fetchExpense = inject(FetchApi);
  page = signal<number>(1);
  pageSize = signal<number>(5);

  fetachStatus = signal<FetchStatus>(FetchStatus.Loading);

  async fetchExpenses(page: number, pageSize: number = 5) {
    this.fetachStatus.set(FetchStatus.Loading);
    await wait(2000);
    this.expenseStore.setExpenses([]);
    this.fetchExpense.getAllExpenses(page, pageSize).subscribe({
      next: (data) => {
        const expResp = data as ExpenseResponse;
        this.expenseStore.setExpenses(expResp.expenses);
        this.page.set(expResp.page);
        this.pageSize.set(expResp.pageSize);
        this.fetachStatus.set(FetchStatus.Success);
      },
      error: (err) => {
        console.error('Error fetching expenses:', err);
        this.fetachStatus.set(FetchStatus.Error);
      },
    });
  }
}
