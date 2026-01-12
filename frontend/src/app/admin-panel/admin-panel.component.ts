import { Component, OnInit, OnDestroy, ViewChild, AfterViewInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import {
  BarChartOptions,
  CircleChartOptions,
  ProgressChartOptions,
  AreaChartOptions
} from './admin-panel.model';
import { AdminPanelService } from './admin-panel.service';
import { ChartComponent } from 'ng-apexcharts';
import { SubHeaderService } from '../core/services/sub-header.service';
declare var window: any;
@Component({
  selector: 'app-admin-panel',
  standalone: false,
  templateUrl: './admin-panel.component.html',
  styleUrls: ['./admin-panel.component.scss']
})
export class AdminPanelComponent implements OnInit, OnDestroy {

  @ViewChild("barchart") barchart!: ChartComponent;
  public barChartOptions: Partial<BarChartOptions> = {};

  @ViewChild("areachart") areachart!: ChartComponent;
  public areaChartOptions: Partial<AreaChartOptions> = {};

  @ViewChild("circlechart") circlechart!: ChartComponent;
  public circleChartOptions: Partial<CircleChartOptions>;

  @ViewChild("progress1") progress1!: ChartComponent;
  public progress1ChartOptions: Partial<ProgressChartOptions>;

  @ViewChild("progress2") progress2!: ChartComponent;
  public progress2ChartOptions: Partial<ProgressChartOptions>;

  @ViewChild("progress3") progress3!: ChartComponent;
  public progress3ChartOptions: Partial<ProgressChartOptions>;
  public activeChartSeries = { KATS: true, REPS: true };

  constructor(
    private adminPanelService: AdminPanelService, 
    private router: Router,
    private route: ActivatedRoute,
    private subHeaderService: SubHeaderService) {
    this.initAreaChartData();
    this.initBarChartData();

    this.circleChartOptions = {
      series: [580000, 679544],
      chart: {
        type: "donut",
        height: 280,
        offsetX: 0,
        foreColor: "#333"
      },
      plotOptions: {
        pie: {
          donut: {
            size: '50%'
          }
        }
      },
      labels: ["Blacklisted Name", "User Limit Breached"],
      legend: {
        show: false
      },
      fill: {
        type: "gradient",
        gradient: {
          shade: "dark",
          type: "horizontal",
          shadeIntensity: 0.5,
          inverseColors: true,
          opacityFrom: 1,
          opacityTo: 1,
          stops: [0, 100]
        },
        colors: ["#008FFB", "#00E396"]
      }
    };
    this.progress1ChartOptions = this.adminPanelService.getProgress1ChartOptions();
    this.progress2ChartOptions = this.adminPanelService.getProgress2ChartOptions();
    this.progress3ChartOptions = this.adminPanelService.getProgress3ChartOptions();
  }

  public initBarChartData(): void {
    const data = Array.from({ length: 10 }, () => Math.floor(Math.random() * 10) + 1);
    data[2] = Math.floor(Math.random() * 3) + 1;
    this.barChartOptions = {
      series: [
        {
          data: data
        }
      ],
      chart: {
        type: "bar",
        height: 380
      },
      plotOptions: {
        bar: {
          barHeight: "100%",
          distributed: false,
          horizontal: true,
          dataLabels: {
            position: "bottom"
          }
        }
      },
      legend: {
        show: false
      },
      colors: ["#81d4fa"],
      dataLabels: {
        enabled: true,
        textAnchor: "start",
        style: {
          colors: ["#2c2c30"],
          fontWeight: 'normal'
        },
        formatter: function(val: string, opt: any) {
          return opt.w.globals.labels[opt.dataPointIndex];
        },
        offsetX: 0,
        dropShadow: {
          enabled: false
        }
      },
      stroke: {
        width: 1,
        colors: ["#fff"]
      },
      xaxis: {
        categories: [
          "Multiple Failed Logins",
          "Concurrent Session Alerts",
          "Missed EOD/BOD Jobs",
          "Account Balancing Failures",
          "GL (General Ledger) Reconciliation Alerts",
          "Firewall Breach Attempts",
          "Unauthorized API Access",
          "Configuration Changes",
          "Policy File Modifications",
          "User Access Rights Updates"
        ],
        min: 0,
        max: 10,
        tickAmount: 10
      },
      yaxis: {
        labels: {
          show: false
        }
      },
      title: {
        text: "Data Integrity, Audit and User Behavior Anomalies",
        align: "left",
        floating: true,
        offsetX: -10,
        offsetY: -5,
        style: {
          fontSize: '13px',
          fontWeight: '600',
          fontFamily: 'Lato, Arial, sans-serif',
          color: '#333'
        }
      },
      subtitle: {
        text: "",
        align: "center"
      },
      tooltip: {
        theme: "dark",
        x: {
          show: false
        },
        y: {
          title: {
            formatter: function() {
              return "";
            }
          }
        }
      }
    };
  }

  public initAreaChartData(): void {
    const now = new Date();
    const startOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    
    let dates = [];
    let dates2 = [];
    
    let currentTime = startOfDay.getTime();
    const fiveMinutes = 5 * 60 * 1000;
    
    while (currentTime < now.getTime()) {
      // KATS: Not more than 25,000
      dates.push([currentTime, Math.floor(Math.random() * 25000) + 1]);
      // REPS: Not below 90,000
      dates2.push([currentTime, Math.floor(Math.random() * (100000 - 90000 + 1)) + 90000]);
      currentTime += fiveMinutes;
    }

    // Add a final data point at the current time
    const nowMs = now.getTime();
    dates.push([nowMs, Math.floor(Math.random() * 25000) + 1]);
    dates2.push([nowMs, Math.floor(Math.random() * (100000 - 90000 + 1)) + 90000]);

    const fifteenMinutes = 15 * 60 * 1000;

    this.areaChartOptions = {
      series: [
        {
          name: "KATS",
          data: dates
        },
        {
          name: "REPS",
          data: dates2
        }
      ],
      chart: {
        type: "area",
        stacked: false,
        height: 350,
        zoom: {
          type: "x",
          enabled: true,
          autoScaleYaxis: true
        },
        toolbar: {
          autoSelected: "zoom"
        }
      },
      colors: ["#008FFB", "#00E396"],
      dataLabels: {
        enabled: false
      },
      markers: {
        size: 0
      },
      title: {
        text: "Transactions in Settlement Batch",
        align: "left",
        style: {
          fontSize: '20px',
          fontWeight: '600',
          fontFamily: 'Lato, Arial, sans-serif',
          color: '#333'
        }
      },
      stroke: {
        width: 0.5
      },
      fill: {
        type: "gradient",
        gradient: {
          shadeIntensity: 1,
          inverseColors: false,
          opacityFrom: 0.5,
          opacityTo: 0,
          stops: [0, 90, 100]
        }
      },
      yaxis: {
        min: 0,
        max: 100000,
        tickAmount: 4,
        labels: {
          formatter: function(val: number) {
            return val.toFixed(0);
          }
        }
      },
      xaxis: {
        type: "datetime",
        min: nowMs - fifteenMinutes,
        max: nowMs,
        labels: {
          datetimeUTC: false
        }
      },
      tooltip: {
        shared: false,
        y: {
          formatter: function(val: number) {
            return val.toFixed(0);
          }
        }
      },
      legend: {
        show: false
      }
    };
  }

  goBack(): void {
    this.router.navigate(['/object-relation-definition']);
  }

  ngOnInit(): void {
    document.body.classList.add('admin-panel-active');
    this.route.params.subscribe(params => {
      const title = params['title'];
      if (title) {
        this.subHeaderService.updatePageTitle(`Agentforce Studio > ${title}`);
      } else {
        this.subHeaderService.updatePageTitle('General Statistics');
      }
    });
  }

  public toggleSeries(seriesName: 'KATS' | 'REPS'): void {
    this.activeChartSeries[seriesName] = !this.activeChartSeries[seriesName];
    if (this.areachart) {
        this.areachart.toggleSeries(seriesName);
    }
  }

  ngOnDestroy(): void {
    document.body.classList.remove('admin-panel-active');
  }

}
