"use client";

import { useCallback, useState } from "react";
import InfiniteBoard from "@/components/board/InfiniteBoard";
import BoardUI, { type PanelId } from "@/components/board/BoardUI";

export default function Home() {
  const [panel, setPanel] = useState<PanelId>(null);
  const [moved, setMoved] = useState(false);

  const onFirstMove = useCallback(() => setMoved(true), []);

  return (
    <>
      <InfiniteBoard paused={panel !== null} onFirstMove={onFirstMove} />
      <BoardUI panel={panel} onPanel={setPanel} moved={moved} />
    </>
  );
}
