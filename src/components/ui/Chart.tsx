import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

interface ChartData {
  name: string;
  value: number;
}

interface ChartProps {
  data: ChartData[];
  title?: string;
  type?: 'bar' | 'donut';
  height?: number;
  colors?: string[];
}

const Chart: React.FC<ChartProps> = ({
  data,
  title,
  type = 'bar',
  height = 200,
  colors = ['#007BFF', '#40E0D0', '#7B1FA2'],
}) => {
  const chartRef = useRef<HTMLDivElement>(null);

  if (!data || data.length === 0) {
    return <div className="text-center text-gray-500 py-4">Aucune donnée disponible</div>;
  }

  const maxValue = Math.max(...data.map(item => item.value));

  const variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const barVariants = {
    hidden: { height: 0 },
    visible: (custom: number) => ({
      height: `${(custom / maxValue) * 100}%`,
      transition: { duration: 0.8, ease: "easeOut" as const }
    })
  };

  const donutVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.6 } }
  };

  const segmentVariants = {
    hidden: { opacity: 0, pathLength: 0 },
    visible: (custom: { index: number, total: number }) => ({
      opacity: 1,
      pathLength: 1,
      transition: { 
        duration: 1, 
        delay: custom.index * 0.2,
        ease: "easeInOut" as const 
      }
    })
  };

  if (type === 'bar') {
    return (
      <div className="bg-white rounded-xl p-4 shadow-sm">
        {title && <h3 className="text-gray-800 font-semibold mb-4">{title}</h3>}
        <motion.div 
          className="flex items-end justify-around h-40 gap-3 mt-6 mb-4"
          variants={variants}
          initial="hidden"
          animate="visible"
        >
          {data.map((item, index) => (
            <div key={item.name} className="flex-1 flex flex-col items-center">
              <motion.div 
                className="w-full flex-1 rounded-t-md relative flex items-end"
                style={{ maxWidth: '40px' }}
              >
                <motion.div
                  className="w-full absolute bottom-0 rounded-t-md"
                  style={{ backgroundColor: colors[index % colors.length] }}
                  custom={item.value}
                  variants={barVariants}
                />
              </motion.div>
              <div className="text-xs text-gray-600 mt-2 text-center whitespace-nowrap">
                {item.name}
              </div>
              <div className="text-xs font-semibold">{item.value}%</div>
            </div>
          ))}
        </motion.div>
      </div>
    );
  }

  // Pour le graphique en donut
  const total = data.reduce((acc, item) => acc + item.value, 0);
  let currentAngle = 0;

  return (
    <div className="bg-white rounded-xl p-4 shadow-sm">
      {title && <h3 className="text-gray-800 font-semibold mb-4">{title}</h3>}
      <motion.div
        className="flex justify-center"
        variants={donutVariants}
        initial="hidden"
        animate="visible"
      >
        <svg width="150" height="150" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="40" fill="none" stroke="#f3f4f6" strokeWidth="20" />
          {data.map((item, index) => {
            // Calculate the segment properties
            const percentage = item.value / total;
            const angle = percentage * 360;
            const startAngle = currentAngle;
            currentAngle += angle;
            
            // SVG angles start from the positive x-axis and go clockwise
            const x1 = 50 + 40 * Math.cos((startAngle - 90) * Math.PI / 180);
            const y1 = 50 + 40 * Math.sin((startAngle - 90) * Math.PI / 180);
            const x2 = 50 + 40 * Math.cos((startAngle + angle - 90) * Math.PI / 180);
            const y2 = 50 + 40 * Math.sin((startAngle + angle - 90) * Math.PI / 180);
            
            // Determine if the arc should take the long path around the circle
            const largeArcFlag = angle > 180 ? 1 : 0;
            
            // Create the SVG path
            const path = [
              'M', 50, 50,
              'L', x1, y1,
              'A', 40, 40, 0, largeArcFlag, 1, x2, y2,
              'Z'
            ].join(' ');
            
            return (
              <motion.path 
                key={index}
                d={path}
                fill={colors[index % colors.length]}
                custom={{ index, total: data.length }}
                variants={segmentVariants}
              />
            );
          })}
        </svg>
      </motion.div>
      
      <div className="mt-4 flex flex-col space-y-2">
        {data.map((item, index) => (
          <div key={item.name} className="flex items-center text-sm">
            <span 
              className="inline-block w-3 h-3 mr-2 rounded-sm" 
              style={{ backgroundColor: colors[index % colors.length] }}
            />
            <span className="flex-1">{item.name}</span>
            <span className="font-semibold">{item.value}%</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Chart;
