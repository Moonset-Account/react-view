import React, { useEffect, useRef } from 'react';
import { Gauge } from '@antv/g2plot';
import { chartColors } from '../../data/mockData';
import { debounce } from '../../utils/debounce';
import './ChartCommon.css';

interface GaugeChartProps {
  data: { value: number; min: number; max: number };
  title?: string;
}

const GaugeChart: React.FC<GaugeChartProps> = ({ 
  data, 
  title = '系统运行状态'
}) => {
  const chartRef = useRef<HTMLDivElement>(null);
  const plotRef = useRef<Gauge | null>(null);

  const getStatusText = (value: number): { text: string; color: string } => {
    if (value >= 80) {
      return { text: '优秀', color: '#00ff88' };
    } else if (value >= 60) {
      return { text: '良好', color: '#ffb300' };
    } else {
      return { text: '需关注', color: '#ff4d88' };
    }
  };

  const status = getStatusText(data.value);

  useEffect(() => {
    if (!chartRef.current) return;

    const plot = new Gauge(chartRef.current, {
      percent: data.value / 100,
      range: {
        color: ['#00ff88', '#ffb300', '#ff4d88'],
        ticks: [0, 0.6, 0.8, 1]
      },
      radius: 0.75,
      startAngle: Math.PI,
      endAngle: 0,
      indicator: {
        pointer: {
          style: {
            stroke: '#00c8ff',
            lineWidth: 2,
            shadowColor: '#00c8ff',
            shadowBlur: 8
          }
        },
        pin: {
          style: {
            stroke: '#00c8ff',
            lineWidth: 2,
            fill: '#0a1628',
            r: 4
          }
        }
      },
      statistic: {
        title: {
          style: {
            fill: '#e0f0ff',
            fontSize: 10,
            opacity: 0.8,
            fontWeight: 500
          },
          offsetY: 10
        },
        content: {
          style: {
            fill: status.color,
            fontSize: 16,
            fontWeight: 700,
            textShadow: `0 0 10px ${status.color}40`
          },
          formatter: () => `${data.value}%`,
          offsetY: 25
        }
      },
      axis: {
        label: {
          style: {
            fill: '#e0f0ff',
            fontSize: 9,
            opacity: 0.7
          }
        },
        tickLine: {
          style: {
            stroke: 'rgba(0, 200, 255, 0.3)',
            lineWidth: 1
          }
        },
        line: null,
        subTickLine: null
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
  }, [data, status.color, status.text]);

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

export default GaugeChart;
