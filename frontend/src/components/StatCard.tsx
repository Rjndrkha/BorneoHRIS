import { Card, Statistic } from "antd";
import React from "react";

interface StatCardProps {
  title: string;
  value: number | string;
  icon: React.ReactNode;
  color?: string;
}

const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  icon,
  color = "#1890ff",
}) => {
  return (
    <Card className="shadow-sm hover:shadow-md transition-shadow">
      <Statistic
        title={<span className="text-gray-500 font-medium">{title}</span>}
        value={value}
        valueStyle={{ color: color, fontWeight: "bold" }}
        prefix={
          <div className="mr-2 text-2xl" style={{ color }}>
            {icon}
          </div>
        }
      />
    </Card>
  );
};

export default StatCard;
