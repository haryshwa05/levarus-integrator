import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { AgGridAngular } from 'ag-grid-angular';
import { ColDef } from 'ag-grid-community';
import { NgApexchartsModule, ChartComponent, ApexAxisChartSeries, ApexChart, ApexXAxis, ApexTitleSubtitle, ApexStroke, ApexDataLabels } from "ng-apexcharts";

export type ChartOptions = {
    series: ApexAxisChartSeries;
    chart: ApexChart;
    xaxis: ApexXAxis;
    title: ApexTitleSubtitle;
    stroke: ApexStroke;
    dataLabels: ApexDataLabels;
};

@Component({
    selector: 'app-dashboard',
    standalone: true,
    imports: [CommonModule, AgGridAngular, NgApexchartsModule],
    templateUrl: './dashboard.component.html',
    styleUrl: './dashboard.component.scss'
})
export class DashboardComponent implements OnInit {
    message: string = 'Loading...';

    // Grid Options
    colDefs: ColDef[] = [
        { field: 'make', flex: 1 },
        { field: 'model', flex: 1 },
        { field: 'price', flex: 1, valueFormatter: p => '$' + p.value.toLocaleString() },
        { field: 'electric', flex: 1 }
    ];

    rowData = [
        { make: 'Tesla', model: 'Model Y', price: 64950, electric: true },
        { make: 'Ford', model: 'F-Series', price: 33850, electric: false },
        { make: 'Toyota', model: 'Corolla', price: 29600, electric: false },
        { make: 'Mercedes', model: 'EQA', price: 48890, electric: true },
        { make: 'Fiat', model: '500', price: 15774, electric: false },
        { make: 'Nissan', model: 'Juke', price: 20675, electric: false },
    ];

    // Chart Options
    public chartOptions: Partial<ChartOptions>;

    constructor(private http: HttpClient) {
        this.chartOptions = {
            series: [{
                name: "Sales",
                data: [10, 41, 35, 51, 49, 62, 69, 91, 148]
            }],
            chart: {
                height: 350,
                type: "line",
                zoom: {
                    enabled: false
                }
            },
            dataLabels: {
                enabled: false
            },
            stroke: {
                curve: "smooth"
            },
            title: {
                text: "Product Trends by Month",
                align: "left"
            },
            xaxis: {
                categories: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep"]
            }
        };
    }

    ngOnInit() {
        this.http.get('http://localhost:5000/api/hello', { responseType: 'text' })
            .subscribe({
                next: (data) => this.message = data,
                error: (err) => {
                    console.error('Error fetching data', err);
                    this.message = 'Error connecting to backend';
                }
            });
    }
}
