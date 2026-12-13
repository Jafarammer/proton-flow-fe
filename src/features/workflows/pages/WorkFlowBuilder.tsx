import { useState } from "react";
import Panel from "../components/Panel";
import NodeConfiguration from "../components/NodeConfiguration";
import { nodeGroups } from "../constants";
import "./styles/workflow_builder.scss";

const WorkFlowBuilder = () => {
  // useState
  const [selected, setSelected] = useState<string>("");
  const [drawer, setDrawer] = useState<{
    bool: boolean;
    type: string;
    label: string;
  }>({
    bool: false,
    type: "",
    label: "",
  });
  // function
  const onSelected = (id: string): void => {
    setSelected(id);
  };

  const onOpenDrawer = (type: string, label: string): void => {
    setDrawer({ bool: true, type, label });
  };

  const onCloseDrawer = (): void => {
    setDrawer({ bool: false, type: "", label: "" });
  };

  return (
    <div className="workflow-builder">
      <Panel
        data={nodeGroups}
        selected={selected}
        onSelected={onSelected}
        onOpenDrawer={onOpenDrawer}
      />

      <NodeConfiguration
        open={drawer.bool}
        label={drawer.label}
        onCancel={onCloseDrawer}
      />
    </div>
  );
};

export default WorkFlowBuilder;
