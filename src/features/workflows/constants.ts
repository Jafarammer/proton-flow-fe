import type { MenuProps } from "antd";
import { LuFilePlus2, LuLayers3 } from "react-icons/lu";
import {
  MdOutlineWebhook,
  MdSchedule,
  MdWebhook,
  MdOutlineSchedule,
} from "react-icons/md";
import { PiHandTapBold } from "react-icons/pi";
import { RiAiGenerateText } from "react-icons/ri";
import { BsTranslate } from "react-icons/bs";
import { TbAnalyzeFilled } from "react-icons/tb";
import { TiFlowChildren } from "react-icons/ti";
import type {
  DropdownOption,
  IWorkflowData,
  IStartingPointList,
  ITriggerList,
  INodeGroups,
} from "./types/components";

export const workflowStatusOptions: DropdownOption[] = [
  {
    value: "all",
    label: "All",
  },
  {
    value: "active",
    label: "Active",
  },
  {
    value: "draft",
    label: "Draft",
  },
  {
    value: "error",
    label: "Error",
  },
  {
    value: "paused",
    label: "Paused",
  },
];

export const workflowTriggerOptions: DropdownOption[] = [
  {
    value: "any",
    label: "Any",
  },
  {
    value: "api_event",
    label: "API Event",
  },
  {
    value: "manual",
    label: "Manual",
  },
  {
    value: "schedule",
    label: "Schedule",
  },
  {
    value: "webhook",
    label: "Webhook",
  },
];

export const workflowSortOptions: DropdownOption[] = [
  {
    value: "last-modified",
    label: "Last Modified",
  },
  {
    value: "name",
    label: "Name",
  },
  {
    value: "created-at",
    label: "Created At",
  },
];

export const toMenuItems = (options: DropdownOption[]): MenuProps["items"] => {
  return options.map((item) => ({
    key: item.value,
    label: item.label,
  }));
};

export const statusColorTable: Record<IWorkflowData["status"], string> = {
  active: "green",
  error: "red",
  paused: "orange",
  draft: "default",
};

export const startingPointList: IStartingPointList[] = [
  {
    id: "blank",
    value: "blank",
    title: "Start from Scratch",
    description: "Open a blank canvas and build your workflow node by node.",
    icon: LuFilePlus2,
  },
  {
    id: "template",
    value: "template",
    title: "Start from Template",
    description:
      "Use a ready-made workflow template and customize it for your needs.",
    icon: LuLayers3,
  },
];

export const triggerList: ITriggerList[] = [
  {
    id: "webhook",
    value: "webhook",
    title: "Webhook",
    description:
      "Run the workflow when an external webhook request is received.",
    icon: MdOutlineWebhook,
  },
  {
    id: "schedule",
    value: "schedule",
    title: "Schedule",
    description: "Run the workflow automatically on a scheduled interval.",
    icon: MdSchedule,
  },
  {
    id: "manual",
    value: "manual",
    title: "Manual",
    description: "Run the workflow manually from the workflow builder.",
    icon: PiHandTapBold,
  },
];

export const nodeGroups: INodeGroups[] = [
  {
    title: "TRIGGERS",
    items: [
      {
        id: "webhook",
        label: "Webhook",
        type: "webhook",
        icon: MdWebhook,
      },
      {
        id: "schedule",
        label: "Schedule",
        type: "schedule",
        icon: MdOutlineSchedule,
      },
    ],
  },
  {
    title: "AI Model",
    items: [
      {
        id: "generateText",
        label: "Generate Text",
        type: "generateText",
        icon: RiAiGenerateText,
      },
      {
        id: "translate",
        label: "Translate",
        type: "translate",
        icon: BsTranslate,
      },
      {
        id: "analyzeSentiment",
        label: "Analyze Sentiment",
        type: "analyzeSentiment",
        icon: TbAnalyzeFilled,
      },
    ],
  },
  {
    title: "Logic and Flow",
    items: [
      {
        id: "conditional",
        label: "Conditional",
        type: "conditional",
        icon: TiFlowChildren,
      },
    ],
  },
];
