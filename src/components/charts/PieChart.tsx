import React, { useEffect, useRef } from 'react';
import { Pie } from '@antv/g2plot';
import { chartColors } from '../../data/mockData';
import { debounce } from '../../utils/debounce';
import './ChartCommon.css';

interface PieChartProps {
  data: any[];
  title?: string;
  angleField?: string;
  colorField?: string;
}

const PieChart: React.FC<PieChartProps> = ({ 
  data, 
  title = '产品类型分布',
  angleField = 'value',
  colorField = 'type'
}) => {
  const chartRef = useRef<HTMLDivElement>(null);
  const plotRef = useRef<Pie | null>(null);

  useEffect(() => {
    if (!chartRef.current) return;

    const plot = new Pie(chartRef.current, {
      data,
      angleField,
      colorField,
      color: chartColors,
      appendPadding: [15, 15, 15, 15],
      radius: 0.6,
      innerRadius: 0.35,
      pieStyle: {
        lineWidth: 2,
        stroke: '#0a1628'
      },
      label: {
        type: 'inner',
        content: (datum: any) => {
          const percent = datum.percent || 0;
          return `${(percent * 100).toFixed(0)}%`;
        },
        style: {
          fill: '#e0f0ff',
          fontSize: 11,
          opacity: 0.95,
          fontWeight: 600,
          textShadow: '0 0 4px rgba(0, 0, 0, 0.8)'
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
      legend: {
        position: 'bottom',
        itemName: {
          style: {
            fill: '#e0f0ff',
            fontSize: 11,
            opacity: 0.9
          }
        },
        itemValue: {
          style: {
            fill: '#00c8ff',
            fontSize: 11,
            fontWeight: 600
          }
        },
        itemSpacing: 12,
        flipPage: false
      },
      statistic: {
        title: {
          style: {
            fill: '#e0f0ff',
            fontSize: 12,
            opacity: 0.8,
            fontWeight: 500
          },
          offsetY: -5
        },
        content: {
          style: {
            fill: '#00c8ff',
            fontSize: 18,
            fontWeight: 700,
            textShadow: '0 0 8px rgba(0, 200, 255, 0.4)'
          },
          offsetY: 5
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
  }, [data, angleField, colorField]);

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

export default PieChart;
