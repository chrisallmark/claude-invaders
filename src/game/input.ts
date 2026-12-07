import type { InputState } from "@/game/types";

export class InputManager {
  readonly state: InputState = {
    left: false,
    right: false,
    fire: false,
    firePresses: 0,
  };
  private readonly pressedKeys = new Set<string>();
  private readonly touch = { left: false, right: false, fire: false };

  attachKeyboard(): () => void {
    const handleKeyDown = (event: KeyboardEvent) => this.handleKey(event, true);
    const handleKeyUp = (event: KeyboardEvent) => this.handleKey(event, false);
    const clearKeys = () => {
      this.pressedKeys.clear();
      this.updateState();
    };
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);
    window.addEventListener("blur", clearKeys);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
      window.removeEventListener("blur", clearKeys);
      clearKeys();
    };
  }

  setLeft(pressed: boolean): void {
    this.touch.left = pressed;
    this.updateState();
  }

  setRight(pressed: boolean): void {
    this.touch.right = pressed;
    this.updateState();
  }

  setFire(pressed: boolean): void {
    this.touch.fire = pressed;
    this.updateState();
  }

  private handleKey(event: KeyboardEvent, pressed: boolean): void {
    if (event.code === "Space") event.preventDefault();
    if (pressed && event.repeat) return;
    if (pressed) this.pressedKeys.add(event.code);
    else this.pressedKeys.delete(event.code);
    this.updateState();
  }

  private updateState(): void {
    this.state.left =
      this.touch.left ||
      this.pressedKeys.has("ArrowLeft") ||
      this.pressedKeys.has("KeyA");
    this.state.right =
      this.touch.right ||
      this.pressedKeys.has("ArrowRight") ||
      this.pressedKeys.has("KeyD");
    const fire = this.touch.fire || this.pressedKeys.has("Space");
    if (fire && !this.state.fire) this.state.firePresses += 1;
    this.state.fire = fire;
  }
}
