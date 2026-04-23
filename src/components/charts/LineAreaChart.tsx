import React, { useEffect, useRef } from 'react';
import { Area } from '@antv/g2plot';
import { chartColors } from '../../data/mockData';
import { debounce } from '../../utils/debounce';
import './LineAreaChart.css';

interface LineAreaChartProps {
  data: any[];
  title?: string;
  xField?: string;
  yFields?: string[];
}

const LineAreaChart: React.FC<LineAreaChartProps> = ({ 
  data, 
  title = '访问量趋势',
  xField = 'month',
  yFields = ['访问量', '转化率']
}) => {
  const chartRef = useRef<HTMLDivElement>(null);
  const plotRef = useRef<Area | null>(null);

  useEffect(() => {
    if (!chartRef.current) return;

    const plot = new Area(chartRef.current, {
      data,
      xField,
      yField: yFields[0],
      color: chartColors[0],
      appendPadding: [10, 20, 5, 5],
      smooth: true,
      meta: {
        [xField]: {
          alias: '月份'
        },
        [yFields[0]]: {
          alias: '访问量',
          min: 0
        }
      },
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
      tooltip: {
        showMarkers: true,
        showTitle: true,
        title: {
          style: {
            fill: '#e0f0ff'
          }
        },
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
      areaStyle: {
        fill: 'l(270) 0:rgba(0, 200, 255, 0.4) 1:rgba(0, 200, 255, 0.05)',
        opacity: 0.8
      },
      line: {
        size: 3,
        style: {
          stroke: chartColors[0],
          shadowColor: chartColors[0],
          shadowBlur: 10,
          lineCap: 'round'
        }
      },
      point: {
        size: 4,
        shape: 'circle',
        style: {
          fill: chartColors[0],
          stroke: '#0a1628',
          lineWidth: 2,
          shadowColor: chartColors[0],
          shadowBlur: 8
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
    <div className="line-area-chart">
      <div className="chart-wrapper">
        <div className="chart-header">
          <h3 className="chart-title">{title}</h3>
          <div className="chart-legend">
            <div className="legend-item">
              <span className="legend-color" style={{ backgroundColor: chartColors[0] }}></span>
              <span className="legend-text">{yFields[0]}</span>
            </div>
          </div>
        </div>
        <div ref={chartRef} className="chart-container"></div>
      </div>
    </div>
  );
};

export default LineAreaChart;
