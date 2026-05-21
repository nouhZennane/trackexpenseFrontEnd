import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class FetchApi {
  private readonly baseUrl: string = 'http://localhost:5165/api/v1/expenses';
  public constructor(private http: HttpClient) {}

  getAllExpenses(page: number = 1, pageSize: number = 4): Observable<object> {
    const result: Observable<object> = this.http.get(
      this.baseUrl + `?page=${page}&pageSize=${pageSize}`,
    );
    return result;
  }
  createExpense(expense: object): Observable<object> {
    const result: Observable<object> = this.http.post(this.baseUrl, expense);
    return result;
  }
}
