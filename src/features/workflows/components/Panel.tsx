import { Card, Typography, Divider } from "antd";
import type { INodeGroups } from "../types/components";
import "./styles/panel.scss";

const { Title, Text } = Typography;

interface PanelProps {
  data: INodeGroups[];
  selected: string;
  onSelected: (id: string) => void;
}

const Panel = ({ data, selected, onSelected }: PanelProps) => {
  return (
    <Card className="panel">
      <Title level={4} className="title">
        Components
      </Title>
      <Text type="secondary" className="text">
        Drag and drop to canvas
      </Text>
      <Divider size="large" />

      {data.map((group) => (
        <div className="node-group" key={group.title}>
          <Text className="group-title">{group.title}</Text>

          <div className="node-list">
            {group.items.map((item) => {
              const Icon = item.icon;
              const isSelected = selected === item.id;
              return (
                <Card
                  key={item.id}
                  size="small"
                  className={`node-list-card ${isSelected ? "selected" : ""}`}
                  onClick={() => onSelected(item.id)}>
                  <div className="node-list-content">
                    <div className="node-list-icon">
                      <Icon />
                    </div>
                    <Text className="node-label-list">{item.label}</Text>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      ))}
    </Card>
  );
};

export default Panel;
