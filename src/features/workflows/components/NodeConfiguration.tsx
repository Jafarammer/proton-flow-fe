import { Drawer, Button, Typography } from "antd";
import { IoSettingsSharp } from "react-icons/io5";
import "./styles/node_configuration.scss";

const { Title, Text } = Typography;

interface NodeConfigurationProps {
  label: string;
  open: boolean;
  onCancel: () => void;
}

const NodeConfiguration = ({
  label,
  open,
  onCancel,
}: NodeConfigurationProps) => {
  return (
    <Drawer
      className="drawer"
      title={
        <div className="header-drawer">
          <div className="icon">
            <IoSettingsSharp size={20} />
          </div>
          <div className="header-title-wrapper">
            <Title level={5} className="title">
              Node Configuration
            </Title>
            <Text className="text">{label}</Text>
          </div>
        </div>
      }
      placement="right"
      closable={false}
      open={open}
      getContainer={false}
      width={300}
      maskStyle={{
        backgroundColor: "transparent",
      }}
      footer={
        <div className="drawer-footer">
          <Button block variant="solid" color="primary">
            Save Changes
          </Button>
          <Button block onClick={onCancel} color="primary" variant="filled">
            Cancel
          </Button>
        </div>
      }></Drawer>
  );
};

export default NodeConfiguration;
