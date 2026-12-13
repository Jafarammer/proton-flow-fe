import { useState } from "react";
import Panel from "../components/Panel";
import { nodeGroups } from "../constants";

const WorkFlowBuilder = () => {
  // useState
  const [selected, setSelected] = useState<string>("");
  // function
  const onSelected = (id: string): void => {
    setSelected(id);
  };
  return (
    <div>
      <Panel data={nodeGroups} selected={selected} onSelected={onSelected} />
    </div>
  );
};

export default WorkFlowBuilder;
