import React from 'react';
import './DataOverview.css';

interface OverviewItem {
  title: string;
  value: number;
  trend: number;
  unit: string;
}

interface DataOverviewProps {
  data: OverviewItem[];
}

const DataOverview: React.FC<DataOverviewProps> = ({ data }) => {
  const formatNumber = (num: number): string => {
    if (num >= 10000) {
      return (num / 10000).toFixed(2) + '万';
    }
    return num.toLocaleString();
  };

  return (
    <div className="data-overview">
      {data.map((item, index) => (
        <div key={index} className="overview-card">
          <div className="card-inner">
            <div className="card-icon" style={{ '--index': index } as React.CSSProperties}>
              <span className="icon-number">{index + 1}</span>
            </div>
            <div className="card-content">
              <h3 className="card-title">{item.title}</h3>
              <div className="card-value">
                <span className="value-number">{formatNumber(item.value)}</span>
                <span className="value-unit">{item.unit}</span>
              </div>
              <div className={`card-trend ${item.trend >= 0 ? 'positive' : 'negative'}`}>
                <span className="trend-arrow">{item.trend >= 0 ? '↑' : '↓'}</span>
                <span className="trend-value">{Math.abs(item.trend)}%</span>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default DataOverview;
