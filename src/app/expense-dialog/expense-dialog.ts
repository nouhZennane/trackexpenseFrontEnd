import { Component, inject, signal } from '@angular/core';
import { DialogRef, DIALOG_DATA } from '@angular/cdk/dialog';
import { ExpenseStore } from '../../state/expensestore';
import { FetchApi } from '../../api/fetchapi';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-expense-dialog',
  imports: [FormsModule],
  templateUrl: './expense-dialog.html',
})
export class ExpenseDialog {
  dialogRef = inject(DialogRef);
  data = inject(DIALOG_DATA);

  erorMessage = signal('');

  fetchExpense = inject(FetchApi);

  form = {
    amount: '',
    description: '',
    category: '',
    userId: localStorage.getItem('userId') || '0',
  };

  close() {
    this.dialogRef.close();
  }

  confirm() {
    if (!this.validateFormInputs()) {
      this.erorMessage.set('Please fill in all required fields.');
      return;
    }

    this.fetchExpense.createExpense(this.form).subscribe({
      next: (data) => {
        console.log('Expense created:', data);
        this.dialogRef.close(true);
      },
      error: (err) => {
        console.error('Error creating expense:', err);
      },
    });
  }

  validateFormInputs(): boolean {
    const { amount, description, category } = this.form;
    if (!amount || !description || !category) {
      return false;
    }
    return true;
  }
}
