import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavBar } from './nav-bar/nav-bar';
import { ExpenseCard } from './expense-card/expense-card';
import { Expense } from '../types/expense';
import { User } from '../types/user';
import { ExpenseStore } from '../state/expensestore';
import { junkUser } from '../junkdata/junkdata';
import { FetchApi } from '../api/fetchapi';
import { ExpenseResponse } from '../interfaces/expenseresp';
import { FetchStatus } from '../enums/fetchstatus';
import { wait } from '../helpers/wait';
import { Dialog } from '@angular/cdk/dialog';
import { ExpenseDialog } from './expense-dialog/expense-dialog';
import { FetchPage } from '../state/fetchpage';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NavBar, ExpenseCard],
  templateUrl: './app.html',
})
export class App implements OnInit {
  constructor(protected fetchPage: FetchPage) {}
  notFound: string = 'images/cancel.png';
  currentUser: User = junkUser;

  FetchStatus = FetchStatus;

  private dialog = inject(Dialog);

  openDialog() {
    const ref = this.dialog.open(ExpenseDialog, {
      data: { title: 'Create Expense', message: 'Please fill in the details for the new expense.' },
    });

    ref.closed.subscribe((result) => {
      if (result) {
        console.log('Dialog result:', result);
        this.fetchPage.fetchExpenses(this.fetchPage.page(), this.fetchPage.pageSize());
      }
    });
  }

  async ngOnInit() {
    localStorage.setItem('userId', this.currentUser.id.toString());
    await this.fetchPage.fetchExpenses(this.fetchPage.page(), this.fetchPage.pageSize());
  }
}
