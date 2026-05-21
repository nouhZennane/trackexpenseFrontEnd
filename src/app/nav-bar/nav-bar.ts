import { Component, Input } from '@angular/core';
import type { User } from '../../types/user';
import { ExpenseStore } from '../../state/expensestore';

@Component({
  selector: 'app-nav-bar',
  imports: [],
  templateUrl: './nav-bar.html',
})
export class NavBar {
  constructor(public expenseStore: ExpenseStore) {}
  @Input() user!: User;

  getFirstLitterOfName(): string {
    return this.user.name.charAt(0).toUpperCase();
  }

  onInput(query: string) {
    this.expenseStore.searchByFunction(query);
  }
}
