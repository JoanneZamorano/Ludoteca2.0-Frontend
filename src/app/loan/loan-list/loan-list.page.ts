import { Component, OnInit, signal, inject } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { LoanEditComponent } from '../loan-edit/loan-edit.component';
import { LoanService } from '../loan.service';
import { Loan } from '../model/loan';
import { ProductService } from '../../product/product';
import { Product } from '../../product/model/Product';
import { ClientService } from '../../client/client.service';
import { Client } from '../../client/model/client';
import { Pageable } from '../../page/pageable';
import { DialogConfirmationComponent } from '../../core/dialog-confirmation/dialog-confirmation.component';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';

@Component({
    selector: 'app-loan-list',
    standalone: true,
    imports: [
        MatButtonModule, 
        MatIconModule, 
        MatTableModule, 
        MatPaginatorModule, 
        CommonModule, 
        FormsModule, 
        MatFormFieldModule,
        MatInputModule,
        MatSelectModule,
        MatDatepickerModule 
    ],
    templateUrl: './loan-list.page.html',
    styleUrl: './loan-list.page.scss',
})
export class LoanListPage implements OnInit {
    pageNumber: number = 0;
    pageSize: number = 5;
    totalElements: number = 0;

    dataSource = new MatTableDataSource<Loan>();
    displayedColumns: string[] = ['id','category', 'product', 'client', 'startDate', 'endDate', 'action'];

    protected readonly loans = signal<Loan[]>([]);
    protected readonly products = signal<Product[]>([]);
    protected readonly clients = signal<Client[]>([]);
    protected readonly startDate = signal<string>('');
    protected readonly endDate = signal<string>('');
    protected readonly filterProductId = signal<number | null>(null);
    protected readonly filterClientId = signal<number | null>(null);
    protected readonly filterDate = signal<Date | null>(null);

    protected readonly loanService = inject(LoanService);
    protected readonly productService = inject(ProductService);
    protected readonly clientService = inject(ClientService);
    protected readonly dialog = inject(MatDialog);

    ngOnInit(): void {
        this.loadPage();
        this.productService.getProducts().subscribe((products) => this.products.set(products));
        this.clientService.getClients().subscribe((clients) => this.clients.set(clients));
    }

    loadPage(event?: PageEvent) {
        const pageable: Pageable = {
            pageNumber: this.pageNumber,
            pageSize: this.pageSize,
            sort: [
                {
                    property: 'id',
                    direction: 'ASC',
                },
            ],
        };

        if (event != null) {
            pageable.pageSize = event.pageSize;
            pageable.pageNumber = event.pageIndex;
        }

        this.loanService.getLoans(pageable, this.filterProductId(), this.filterClientId(), this.toText(this.filterDate())).subscribe((data) => {
            this.dataSource.data = data.content;
            this.pageNumber = data.pageable.pageNumber;
            this.pageSize = data.pageable.pageSize;
            this.totalElements = data.totalElements;

        });
    }

    onSearch() {
        this.pageNumber = 0;
        this.loadPage();
    }

    onCleanFilter() {
        this.filterProductId.set(null);
        this.filterClientId.set(null);
        this.filterDate.set(null);
        this.onSearch();
    }

    createLoan() {
        const dialogRef = this.dialog.open(LoanEditComponent, {
            data: {},
        });

        dialogRef.afterClosed().subscribe((result) => {
            this.ngOnInit();
        });
    }

    editLoan(loan: Loan) {
        const dialogRef = this.dialog.open(LoanEditComponent, {
            data: { loan: loan },
        });

        dialogRef.afterClosed().subscribe((result) => {
            this.ngOnInit();
        });
    }

    deleteLoan(loan: Loan) {
        const dialogRef = this.dialog.open(DialogConfirmationComponent, {
            data: {
                title: 'Eliminar préstamo',
                description:
                    'Atención si borra el préstamo se perderán sus datos.<br> ¿Desea eliminar el préstamo?',
            },
        });

        dialogRef.afterClosed().subscribe((result) => {
            if (result) {
                this.loanService.deleteLoan(loan.id).subscribe((result) => {
                    this.ngOnInit();
                });
            }
        });
    }

    private toDate (text: string | null | undefined): Date | null {
        if (!text) {
            return null;
        }
        const parts = text.split('-');
        return new Date (Number(parts[0]), Number(parts[1]) -1, Number(parts[2]));
    }

    private toText (date: Date | null): string | null {
        if (!date) {
            return null;
        }
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        return `${year}-${month}-${day}`;
    }

}