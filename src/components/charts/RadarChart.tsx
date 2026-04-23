import React, { useEffect, useRef } from 'react';
import { Radar } from '@antv/g2plot';
import { chartColors } from '../../data/mockData';
import { debounce } from '../../utils/debounce';
import './ChartCommon.css';

interface RadarChartProps {
  data: any[];
  title?: string;
  xField?: string;
  yField?: string;
}

const RadarChart: React.FC<RadarChartProps> = ({ 
  data, 
  title = '综合评分分析',
  xField = 'item',
  yField = 'score'
}) => {
  const chartRef = useRef<HTMLDivElement>(null);
  const plotRef = useRef<Radar | null>(null);

  useEffect(() => {
    if (!chartRef.current) return;

    const plot = new Radar(chartRef.current, {
      data,
      xField,
      yField,
      meta: {
        [xField]: {
          alias: '指标'
        },
        [yField]: {
          alias: '评分',
          min: 0,
          max: 100
        }
      },
      appendPadding: [20, 20, 20, 20],
      xAxis: {
        line: null,
        tickLine: null,
        grid: {
          line: {
            style: {
              stroke: 'rgba(0, 200, 255, 0.2)',
              lineWidth: 1
            }
          }
        },
        label: {
          style: {
            fill: '#e0f0ff',
            fontSize: 13,
            opacity: 0.9
          }
        }
      },
      yAxis: {
        grid: {
          line: {
            style: {
              stroke: 'rgba(0, 200, 255, 0.15)',
              lineWidth: 1,
              lineDash: [4, 4]
            }
          },
          alternateColor: 'rgba(0, 200, 255, 0.02)'
        },
        label: {
          style: {
            fill: '#e0f0ff',
            fontSize: 11,
            opacity: 0.6
          }
        }
      },
      point: {
        size: 5,
        shape: 'circle',
        style: {
          fill: chartColors[0],
          stroke: '#0a1628',
          lineWidth: 2,
          shadowColor: chartColors[0],
          shadowBlur: 8
        }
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
      area: {
        style: {
          fill: 'l(270) 0:rgba(0, 200, 255, 0.4) 1:rgba(0, 200, 255, 0.1)',
          opacity: 0.6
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

export default RadarChart;
