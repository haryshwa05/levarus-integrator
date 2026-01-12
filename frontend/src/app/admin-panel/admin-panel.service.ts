import { Injectable } from '@angular/core';
import { ChartType } from 'ng-apexcharts';

@Injectable({
  providedIn: 'root'
})
export class AdminPanelService {

  private trigoStrength = 3;
  public iteration = 11;

  constructor() { }

  public getRandom() {
    this.iteration++;
    return (
      (Math.sin(this.iteration / this.trigoStrength) * (this.iteration / this.trigoStrength) +
        this.iteration / this.trigoStrength +
        1) *
      (this.trigoStrength * 2)
    );
  }

  public getRangeRandom(yrange: { min: number; max: number }) {
    return Math.floor(Math.random() * (yrange.max - yrange.min + 1)) + yrange.min;
  }

  public generateMinuteWiseTimeSeries(baseval: number, count: number, yrange: { min: number; max: number }) {
    let i = 0;
    const series: [number, number][] = [];
    while (i < count) {
      const x = baseval;
      const y = this.getRangeRandom(yrange);

      series.push([x, y]);
      baseval += 300000;
      i++;
    }
    return series;
  }

  public getProgress1ChartOptions() {
    return {
      series: [
        {
          name: "Blacklisted Transactions",
          data: [2]
        }
      ],
      chart: {
        height: 60,
        type: "bar" as ChartType,
        stacked: true,
        sparkline: {
          enabled: true
        },
        foreColor: "#333"
      },
      plotOptions: {
        bar: {
          horizontal: true,
          barHeight: "20%",
          colors: {
            backgroundBarColors: ["#40475D"]
          }
        }
      },
      colors: ["#008FFB"],
      stroke: {
        width: 0
      },
      title: {
        floating: true,
        offsetX: -10,
        offsetY: 5,
        text: "Blacklisted Transactions",
        style: {
          fontFamily: "Lato, Arial, sans-serif",
          fontWeight: "600",
          letterSpacing: "1.3px"
        }
      },
      subtitle: {
        floating: true,
        align: "right" as any,
        offsetY: 0,
        text: "2",
        style: {
          fontSize: "20px"
        }
      },
      tooltip: {
        enabled: false
      },
      xaxis: {
        categories: ["Blacklisted Transactions"]
      },
      yaxis: {
        max: 100
      },
      fill: {
        type: "solid",
        colors: ["#008FFB"]
      }
    };
  }

  public getProgress2ChartOptions() {
    return {
      series: [
        {
          name: "Wistleblower",
          data: [1]
        }
      ],
      chart: {
        height: 60,
        type: "bar" as ChartType,
        stacked: true,
        sparkline: {
          enabled: true
        },
        foreColor: "#333"
      },
      plotOptions: {
        bar: {
          horizontal: true,
          barHeight: "20%",
          colors: {
            backgroundBarColors: ["#40475D"]
          }
        }
      },
      stroke: {
        width: 0
      },
      title: {
        floating: true,
        offsetX: -10,
        offsetY: 5,
        text: "Wistleblower",
        style: {
          fontFamily: "Lato, Arial, sans-serif",
          fontWeight: "600",
          letterSpacing: "1.3px"
        }
      },
      subtitle: {
        floating: true,
        align: "right" as any,
        offsetY: 0,
        text: "1",
        style: {
          fontSize: "20px"
        }
      },
      tooltip: {
        enabled: false
      },
      xaxis: {
        categories: ["Wistleblower"]
      },
      yaxis: {
        max: 100
      },
      fill: {
        type: "solid"
      },
      colors: ["#008FFB"]
    };
  }

  public getProgress3ChartOptions() {
    return {
      series: [
        {
          name: "Sudden Value Change",
          data: [4]
        }
      ],
      chart: {
        height: 60,
        type: "bar" as ChartType,
        stacked: true,
        sparkline: {
          enabled: true
        },
        foreColor: "#333"
      },
      plotOptions: {
        bar: {
          horizontal: true,
          barHeight: "20%",
          colors: {
            backgroundBarColors: ["#40475D"]
          }
        }
      },
      colors: ["#008FFB"],
      stroke: {
        width: 0
      },
      fill: {
        type: "solid",
        colors: ["#008FFB"]
      },
      title: {
        floating: true,
        offsetX: -10,
        offsetY: 5,
        text: "Sudden Value Change",
        style: {
          fontFamily: "Lato, Arial, sans-serif",
          fontWeight: "600",
          letterSpacing: "1.3px"
        }
      },
      subtitle: {
        floating: true,
        align: "right" as any,
        offsetY: 0,
        text: "4",
        style: {
          fontSize: "20px"
        }
      },
      tooltip: {
        enabled: false
      },
      xaxis: {
        categories: ["Sudden Value Change"]
      },
      yaxis: {
        max: 100
      }
    };
  }
}
