import React from 'react';
import { KPICard } from './KPICard';
import { TimeSeriesChart } from './TimeSeriesChart';
import { BarChart } from './BarChart';
import { DonutChart } from './DonutChart';

interface AnalyticsDashboardProps {
  data: {
    kpis: any[];
    timeSeriesData: any[];
    barChartData: any[];
    donutChartData: any[];
  };
}

export function AnalyticsDashboard({ data }: AnalyticsDashboardProps) {
  return (
    <div className="p-6 space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {data.kpis.map((kpi, index) => (
          <KPICard key={index} {...kpi} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <TimeSeriesChart
          title="Milk Collection Trends"
          data={data.timeSeriesData}
          dataKey="value"
          xAxisKey="date"
        />
        <TimeSeriesChart
          title="Production Forecast (Next 7 Days)"
          data={[...data.timeSeriesData, ...forecast]}
          metrics={[
            { key: 'production', name: 'Historical Production' },
            { key: 'predicted', name: 'Forecasted Production' },
          ]}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <BarChart
          title="Farmer Distribution"
          data={data.barChartData}
          dataKey="value"
          xAxisKey="category"
        />
        <DonutChart
          title="Quality Distribution"
          data={data.donutChartData}
        />
      </div>

      {anomalies.length > 0 && (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
          <h3 className="text-lg font-semibold mb-4">Active Alerts</h3>
          <div className="space-y-4">
            {anomalies.map((anomaly, index) => (
              <div
                key={index}
                className={`p-4 rounded-lg ${
                  anomaly.severity === 'critical'
                    ? 'bg-red-50 border-red-200 dark:bg-red-900/20 dark:border-red-800'
                    : anomaly.severity === 'high'
                    ? 'bg-orange-50 border-orange-200 dark:bg-orange-900/20 dark:border-orange-800'
                    : 'bg-yellow-50 border-yellow-200 dark:bg-yellow-900/20 dark:border-yellow-800'
                }`}
              >
                <h4 className="font-medium">
                  {anomaly.farm} - {anomaly.type.toUpperCase()}
                </h4>
                <p className="text-sm mt-1">{anomaly.description}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
