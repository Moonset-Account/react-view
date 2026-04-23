import React from 'react';
import Layout from './components/layout/Layout';
import DataOverview from './components/charts/DataOverview';
import LineAreaChart from './components/charts/LineAreaChart';
import DualAxisChart from './components/charts/DualAxisChart';
import BarRankChart from './components/charts/BarRankChart';
import PieChart from './components/charts/PieChart';
import RadarChart from './components/charts/RadarChart';
import GaugeChart from './components/charts/GaugeChart';
import MapChart from './components/charts/MapChart';
import {
  overviewData,
  lineAreaData,
  dualAxisData,
  barRankData,
  pieData,
  radarData,
  gaugeData,
  mapData
} from './data/mockData';
import './App.css';

const App: React.FC = () => {
  return (
    <Layout>
      <div className="dashboard-grid">
        <div className="overview-section">
          <DataOverview data={overviewData} />
        </div>

        <div className="line-area-section">
          <LineAreaChart 
            data={lineAreaData} 
            title="访问量趋势分析"
          />
        </div>

        <div className="dual-axis-section">
          <DualAxisChart 
            data={dualAxisData} 
            title="销售额与订单量趋势"
          />
        </div>

        <div className="bar-rank-section">
          <BarRankChart 
            data={barRankData} 
            title="区域销售排行榜"
          />
        </div>

        <div className="pie-section">
          <PieChart 
            data={pieData} 
            title="产品类型分布"
          />
        </div>

        <div className="radar-section">
          <RadarChart 
            data={radarData} 
            title="综合能力评估"
          />
        </div>

        <div className="gauge-section">
          <GaugeChart 
            data={gaugeData} 
            title="系统运行状态"
          />
        </div>

        <div className="map-section">
          <MapChart 
            data={mapData} 
            title="全国数据分布"
          />
        </div>
      </div>
    </Layout>
  );
};

export default App;
