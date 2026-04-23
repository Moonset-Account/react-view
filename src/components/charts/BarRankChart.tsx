import React, { useEffect, useRef } from 'react';
import { Bar } from '@antv/g2plot';
import { chartColors } from '../../data/mockData';
import { debounce } from '../../utils/debounce';
import './ChartCommon.css';

interface BarRankChartProps {
  data: any[];
  title?: string;
  xField?: string;
  yField?: string;
}

const BarRankChart: React.FC<BarRankChartProps> = ({ 
  data, 
  title = '区域销售排行榜',
  xField = 'value',
  yField = 'name'
}) => {
  const chartRef = useRef<HTMLDivElement>(null);
  const plotRef = useRef<Bar | null>(null);

  useEffect(() => {
    if (!chartRef.current) return;

    const sortedData = [...data].sort((a, b) => b[xField] - a[xField]);

    const plot = new Bar(chartRef.current, {
      data: sortedData,
      xField,
      yField,
      color: ({ [yField]: name }: any) => {
        const index = sortedData.findIndex(item => item[yField] === name);
        return chartColors[index % chartColors.length];
      },
      appendPadding: [10, 30, 10, 10],
      layout: 'horizontal',
      barStyle: {
        radius: [0, 4, 4, 0]
      },
      xAxis: {
        label: {
          style: {
            fill: '#e0f0ff',
            fontSize: 12,
            opacity: 0.8
          }
        },
        grid: {
          line: {
            style: {
              stroke: 'rgba(0, 200, 255, 0.1)'
            }
          }
        },
        line: null,
        tickLine: null
      },
      yAxis: {
        label: {
          style: {
            fill: '#e0f0ff',
            fontSize: 13,
            opacity: 0.9
          }
        },
        line: null,
        tickLine: null
      },
      label: {
        position: 'right',
        style: {
          fill: '#00c8ff',
          fontSize: 12,
          fontWeight: 600
        },
        formatter: (datum: any) => {
          if (typeof datum === 'object' && datum !== null) {
            return (datum[xField] ?? 0).toLocaleString();
          }
          return (datum ?? 0).toLocaleString();
        }
      },
      tooltip: {
        showMarkers: true,
        domStyles: {
          'g2-tooltip': {
            backgroundColor: 'rgba(14, 30, 60, 0.95)',
            border: '1px solid rgba(0, 200, 255, 0.3)',
            borderRadius: '8px',
            boxShadow: '0 0 20px rgba(0, 200, 255, 0.2)'
          },
          'g2-tooltip-title': {
            color: '#00c8ff',
            fontWeight: 600,
            marginBottom: '8px'
          },
          'g2-tooltip-list-item': {
            display: 'flex',
            alignItems: 'center',
            marginBottom: '4px'
          },
          'g2-tooltip-marker': {
            width: '10px',
            height: '10px',
            borderRadius: '50%',
            marginRight: '8px'
          },
          'g2-tooltip-name': {
            color: '#e0f0ff',
            opacity: 0.8,
            marginRight: '8px'
          },
          'g2-tooltip-value': {
            color: '#00c8ff',
            fontWeight: 600
          }
        }
      },
      meta: {
        [yField]: {
          alias: '区域'
        },
        [xField]: {
          alias: '销售额',
          min: 0
        }
      },
      animation: {
        appear: {
          animation: 'scale-in-y',
          duration: 1000
        }
      }
    });

    plot.render();
    plotRef.current = plot;

    const handleResize = debounce(() => {
      if (plotRef.current) {
        plotRef.current.changeSize();
      }
    }, 150);

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      if (plotRef.current) {
        plotRef.current.destroy();
      }
    };
  }, [data, xField, yField]);

  return (
    <div className="chart-component">
      <div className="chart-wrapper">
        <div className="chart-header">
          <h3 className="chart-title">{title}</h3>
        </div>
        <div ref={chartRef} className="chart-container"></div>
      </div>
    </div>
  );
};

export default BarRankChart;
