import { Button } from "antd";
import { PlusOutlined } from "@ant-design/icons";

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  onBtnClick?: () => void;
  btnText?: string;
}

const PageHeader: React.FC<PageHeaderProps> = ({
  title,
  subtitle,
  onBtnClick,
  btnText,
}) => {
  return (
    <div className="flex justify-between items-center mb-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-800 m-0">{title}</h1>
        {subtitle && <p className="text-gray-400 mt-1">{subtitle}</p>}
      </div>
      {btnText && (
        <Button
          type="primary"
          icon={<PlusOutlined />}
          onClick={onBtnClick}
          size="large"
        >
          {btnText}
        </Button>
      )}
    </div>
  );
};

export default PageHeader;
