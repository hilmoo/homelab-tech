import type { Node } from "@xyflow/react";

import type { CardData } from "../../../../build/types.ts";

export type CardNodeData = CardData;

export type CardNodeType = Node<CardNodeData, "card">;
