import React, { useContext } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { ThemeContext } from '../context/ThemeContext';

const ISSSpeedChart = ({ data }) => {
  const { theme } = useContext(ThemeContext);
  
  const textColor = theme === 'dark' ? '#9ca3af' : '#4b5563';
  const gridColor = theme === 'dark' ? '#374151' : '#e5e7eb';
  const tooltipBg = theme === 'dark' ? '#1f2937' : '#ffffff';

  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
          <XAxis 
            dataKey="time" 
            stroke={textColor} 
            tick={{ fill: textColor, fontSize: 12 }} 
            tickMargin={10}
            minTickGap={20}
          />
          <YAxis 
            stroke={textColor} 
            tick={{ fill: textColor, fontSize: 12 }}
            domain={['dataMin - 1000', 'dataMax + 1000']}
            tickFormatter={(value) => `${(value / 1000).toFixed(1)}k`}
          />
          <Tooltip 
            contentStyle={{ backgroundColor: tooltipBg, borderColor: gridColor, borderRadius: '8px', color: theme === 'dark' ? '#f9fafb' : '#111827' }}
            itemStyle={{ color: '#ef4444', fontWeight: 'bold' }}
            formatter={(value) => [`${value} km/h`, 'Speed']}
            labelStyle={{ color: textColor, marginBottom: '4px' }}
          />
          <Line 
            type="monotone" 
            dataKey="speed" 
            stroke="#ef4444" 
            strokeWidth={3}
            dot={false}
            activeDot={{ r: 6, fill: '#ef4444', stroke: tooltipBg, strokeWidth: 2 }}
            animationDuration={300}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ISSSpeedChart;
