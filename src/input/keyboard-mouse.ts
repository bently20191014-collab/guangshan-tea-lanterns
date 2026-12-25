// Input: keyboard state, click/hold-to-move, and one-key toggles (N night, C codex).
export class Input {
  keys: Record<string, boolean> = {};
  mouseDown = false;
  attach(onFirstGesture: () => void,
         onClickMove: (sx: number, sy: number) => void,
         onToggle: (key: string) => void) {
    window.addEventListener("keydown", e => {
      this.keys[e.key.toLowerCase()] = true; onFirstGesture();
      if (["arrowup", "arrowdown", "arrowleft", "arrowright", " "]
          .includes(e.key.toLowerCase())) e.preventDefault();
      onToggle(e.key.toLowerCase());
    });
    window.addEventListener("keyup", e => { this.keys[e.key.toLowerCase()] = false; });
    window.addEventListener("pointerup", () => { this.mouseDown = false; });
    void onClickMove;
  }
  axis(): { mx: number; my: number; run: boolean } {
    const k = this.keys;
    return {
      mx: (k["d"] || k["arrowright"] ? 1 : 0) - (k["a"] || k["arrowleft"] ? 1 : 0),
      my: (k["s"] || k["arrowdown"] ? 1 : 0) - (k["w"] || k["arrowup"] ? 1 : 0),
      run: !!k["shift"],
    };
  }
}
