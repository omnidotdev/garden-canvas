import DefaultNode from "./DefaultNode/DefaultNode";
import GardenNode from "./GardenNode/GardenNode";
import SproutNode from "./SproutNode/SproutNode";
import SubgardenNode from "./SubgardenNode/SubgardenNode";
import SupergardenNode from "./SupergardenNode/SupergardenNode";

import type { Theme } from "../../generated/garden.types";

export interface NodeData {
  label: string;
  description?: string;
  /** Short marketing tagline shown above the description. */
  tagline?: string;
  /**
   * Icon. On a sprout, an emoji shown when it has no image logo or its logo
   * image fails to load.
   */
  icon?: string;
  icon_color?: string;
  image?: string;
  expandable?: boolean;
  version?: string;
  /** License identifier (e.g. `Apache-2.0`). */
  license?: string;
  /** ISO release date; absence signals an unreleased product. */
  release_date?: string;
  /** Whether the product can be self-hosted. */
  self_hostable?: boolean;
  /** Publicly teased but not yet launched; rendered dimmed and non-interactive. */
  coming_soon?: boolean;
  /** Documentation URL. */
  docs_url?: string;
  url?: string;
  theme?: Theme | null;
  cta?: {
    primary: { label: string; url: string };
    secondary?: { label: string; url: string };
  };
  // connection information for determining which handles to show
  sourceConnections?: string[];
  targetConnections?: string[];
  /**
   * Whether typed connections ("edges") are currently revealed. Injected by the
   * flow so a node can hide its connection handles while connections are off,
   * rather than leaving stray handle dots on the cell borders.
   */
  showEdges?: boolean;
  isExpandedSubgarden?: boolean;
  // Any other properties
  // biome-ignore lint/suspicious/noExplicitAny: allow `any` for this use case
  [key: string]: any;
}

export interface NodeProps {
  data: NodeData;
}

export const customNodes = {
  garden: GardenNode,
  sprout: SproutNode,
  supergarden: SupergardenNode,
  subgarden: SubgardenNode,
  default: DefaultNode,
};
