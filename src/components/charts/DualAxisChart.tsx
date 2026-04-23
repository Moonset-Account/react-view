import React, { useEffect, useRef } from 'react';
import { DualAxes } from '@antv/g2plot';
import { chartColors } from '../../data/mockData';
import { debounce } from '../../utils/debounce';
import './ChartCommon.css';

interface DualAxisChartProps {
  data: any[];
  title?: string;
  xField?: string;
  yFields?: string[];
}

const DualAxisChart: React.FC<DualAxisChartProps> = ({ 
  data, 
  title = '销售趋势分析',
  xField = 'month',
  yFields = ['销售额', '订单量']
}) => {
  const chartRef = useRef<HTMLDivElement>(null);
  const plotRef = useRef<DualAxes | null>(null);

  useEffect(() => {
    if (!chartRef.current) return;

    const plot = new DualAxes(chartRef.current, {
      data: [data, data],
      xField,
      yField: yFields,
      color: [chartColors[0], chartColors[1]],
      appendPadding: [10, 20, 5, 5],
      meta: {
        [xField]: {
          alias: '月份'
        },
        [yFields[0]]: {
          alias: yFields[0],
          min: 0
        },
        [yFields[1]]: {
          alias: yFields[1],
          min: 0
        }
      },
      geometryOptions: [
        {
          geometry: 'column',
          columnWidthRatio: 0.5,
          columnStyle: {
            fill: 'l(270) 0:' + chartColors[0] + ' 1:rgba(0, 102, 255, 0.3)',
            radius: [4, 4, 0, 0]
          }
        },
        {
          geometry: 'line',
          smooth: true,
          lineStyle: {
            stroke: chartColors[1],
            lineWidth: 3,
            shadowColor: chartColors[1],
            shadowBlur: 10,
            lineCap: 'round'
          },
          point: {
            size: 5,
            shape: 'circle',
            style: {
              fill: chartColors[1],
              stroke: '#0a1628',
              lineWidth: 2,
              shadowColor: chartColors[1],
              shadowBlur: 8
            }
          }
        }
      ],
      xAxis: {
        label: {
          style: {
            fill: '#e0f0ff',
            fontSize: 12,
            opacity: 0.8
          }
        },
        line: {
          style: {
            stroke: 'rgba(0, 200, 255, 0.3)'
          }
        },
        tickLine: null
      },
      yAxis: {
        [yFields[0]]: {
          label: {
            style: {
              fill: '#e0f0ff',
              fontSize: 12,
              opacity: 0.8
            },
            formatter: (value: string) => {
              const num = Number(value);
              if (num >= 10000) {
                return (num / 10000).toFixed(0) + '万';
              }
              return value;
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
        [yFields[1]]: {
          label: {
            style: {
              fill: '#e0f0ff',
              fontSize: 12,
              opacity: 0.8
            },
            formatter: (value: string) => {
              const num = Number(value);
              if (num >= 10000) {
                return (num / 10000).toFixed(0) + '万';
              }
              return value;
            }
          },
          line: null,
          tickLine: null
        }
      },
      tooltip: {
        showMarkers: true,
        showTitle: true,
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
      legend: {
        position: 'top-right',
        itemName: {
          style: {
            fill: '#e0f0ff',
            opacity: 0.8
          }
        }
      },
      animation: true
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
  }, [data, xField, yFields]);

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

export default DualAxisChart;
