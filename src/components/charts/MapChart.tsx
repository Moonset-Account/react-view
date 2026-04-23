import React, { useEffect, useRef } from 'react';
import { Scatter } from '@antv/g2plot';
import { chartColors } from '../../data/mockData';
import { debounce } from '../../utils/debounce';
import './ChartCommon.css';

interface MapChartProps {
  data: any[];
  title?: string;
}

const MapChart: React.FC<MapChartProps> = ({ 
  data, 
  title = '全国数据分布'
}) => {
  const chartRef = useRef<HTMLDivElement>(null);
  const plotRef = useRef<Scatter | null>(null);

  useEffect(() => {
    if (!chartRef.current) return;

    const mapData = data.map((item, index) => ({
      ...item,
      x: (index % 5) * 20 + 10,
      y: Math.floor(index / 5) * 25 + 20 + (index % 2) * 10
    }));

    const plot = new Scatter(chartRef.current, {
      data: mapData,
      xField: 'x',
      yField: 'y',
      colorField: 'name',
      color: chartColors,
      sizeField: 'value',
      size: [8, 25],
      appendPadding: [10, 20, 10, 20],
      meta: {
        x: {
          alias: '经度',
          min: 0,
          max: 100,
          nice: false
        },
        y: {
          alias: '纬度',
          min: 0,
          max: 100,
          nice: false
        },
        value: {
          alias: '数据值'
        }
      },
      pointStyle: {
        fillOpacity: 0.8,
        stroke: '#0a1628',
        lineWidth: 2
      },
      xAxis: {
        visible: false
      },
      yAxis: {
        visible: false
      },
      tooltip: {
        showMarkers: true,
        fields: ['name', 'value'],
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
            opacity: 0.8
          }
        }
      },
      animation: {
        appear: {
          animation: 'zoom-in',
          duration: 1000
        }
      },
      label: {
        style: {
          fill: '#e0f0ff',
          fontSize: 11,
          opacity: 0.9
        },
        offsetY: 5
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
  }, [data]);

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

export default MapChart;
