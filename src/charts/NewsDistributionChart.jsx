import React, { useContext } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { ThemeContext } from '../context/ThemeContext';

const COLORS = ['#3b82f6', '#8b5cf6', '#ec4899', '#ef4444', '#f59e0b', '#10b981'];

const NewsDistributionChart = ({ articles }) => {
  const { theme } = useContext(ThemeContext);
  
  // Aggregate data by source
  const sourceCount = articles.reduce((acc, article) => {
    const source = article.source || 'Unknown';
    acc[source] = (acc[source] || 0) + 1;
    return acc;
  }, {});

  const data = Object.keys(sourceCount)
    .map(source => ({ name: source, value: sourceCount[source] }))
    .sort((a, b) => b.value - a.value)
    .slice(0, 6); // Top 6 sources

  const textColor = theme === 'dark' ? '#e5e7eb' : '#374151';
  const tooltipBg = theme === 'dark' ? '#1f2937' : '#ffffff';
  const gridColor = theme === 'dark' ? '#374151' : '#e5e7eb';

  if (!data || data.length === 0) {
    return <div className="h-64 flex items-center justify-center text-gray-500">No data available</div>;
  }

  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={80}
            paddingAngle={5}
            dataKey="value"
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip 
            contentStyle={{ backgroundColor: tooltipBg, borderColor: gridColor, borderRadius: '8px', color: textColor }}
            itemStyle={{ color: textColor, fontWeight: 'bold' }}
          />
          <Legend wrapperStyle={{ fontSize: '12px', color: textColor }} />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default NewsDistributionChart;
