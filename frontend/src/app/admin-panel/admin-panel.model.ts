import {
    ApexChart,
    ApexAxisChartSeries,
    ApexDataLabels,
    ApexXAxis,
    ApexPlotOptions,
    ApexStroke,
    ApexTitleSubtitle,
    ApexYAxis,
    ApexFill,
    ApexLegend,
    ApexGrid,
    ApexNonAxisChartSeries,
    ApexTooltip,
    ApexMarkers
} from "ng-apexcharts";

export type BarChartOptions = {
    series: ApexAxisChartSeries;
    chart: ApexChart;
    xaxis: ApexXAxis;
    stroke: ApexStroke;
    dataLabels: ApexDataLabels;
    plotOptions: ApexPlotOptions;
    yaxis: ApexYAxis;
    tooltip: ApexTooltip;
    colors: string[];
    title: ApexTitleSubtitle;
    subtitle: ApexTitleSubtitle;
    legend?: ApexLegend;
};

export type LineChartOptions = {
    series: ApexAxisChartSeries;
    chart: ApexChart;
    xaxis: ApexXAxis;
    dataLabels: ApexDataLabels;
    grid: ApexGrid;
    stroke: ApexStroke;
    title: ApexTitleSubtitle;
    subtitle: ApexTitleSubtitle;
    legend: ApexLegend;
    markers: any; // for size: 0
};

export type CircleChartOptions = {
    series: ApexNonAxisChartSeries;
    chart: ApexChart;
    labels: string[];
    plotOptions: ApexPlotOptions;
    legend: ApexLegend;
    fill: ApexFill;
};

export type ProgressChartOptions = {
    series: ApexAxisChartSeries;
    chart: ApexChart;
    plotOptions: ApexPlotOptions;
    stroke: ApexStroke;
    title: ApexTitleSubtitle;
    subtitle: ApexTitleSubtitle;
    tooltip: ApexTooltip;
    xaxis: ApexXAxis;
    yaxis: ApexYAxis;
    fill: ApexFill;
    colors?: string[];
};

export type AreaChartOptions = {
    series: ApexAxisChartSeries;
    chart: ApexChart;
    xaxis: ApexXAxis;
    yaxis: ApexYAxis;
    title: ApexTitleSubtitle;
    dataLabels: ApexDataLabels;
    markers: ApexMarkers;
    fill: ApexFill;
    tooltip: ApexTooltip;
    legend: ApexLegend;
    colors?: string[];
    stroke?: ApexStroke;
};
