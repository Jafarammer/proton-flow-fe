import { Card, Typography } from "antd";
import type { INodeGroups } from "../types/components";
import "./styles/panel.scss";

const { Title, Text } = Typography;

interface PanelProps {
  data: INodeGroups[];
  selected: string;
  onSelected: (id: string) => void;
  onOpenDrawer: (type: string, label: string) => void;
}

const Panel = ({ data, selected, onSelected, onOpenDrawer }: PanelProps) => {
  return (
    <div className="panel">
      <div className="header-panel">
        <Title level={4} className="title">
          Components
        </Title>
        <Text type="secondary" className="text">
          Drag and drop to canvas
        </Text>
      </div>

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
                  onClick={() => {
                    onSelected(item.id);
                    onOpenDrawer(item.type, item.label);
                  }}>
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
    </div>
  );
};

export default Panel;
