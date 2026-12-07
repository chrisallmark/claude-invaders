import { AudioManager } from "@/game/audio";
import { FIXED_STEP_MS } from "@/game/constants";
import { GameEngine } from "@/game/engine";
import { InputManager } from "@/game/input";

afterEach(() => jest.restoreAllMocks());

function dispatchKey(type: string, code: string, repeat = false): void {
  window.dispatchEvent(new KeyboardEvent(type, { code, repeat }));
}

describe("game input", () => {
  it("combines keyboard aliases and touch, and clears keyboard input on blur", () => {
    const input = new InputManager();
    const detach = input.attachKeyboard();

    try {
      dispatchKey("keydown", "KeyA");
      dispatchKey("keydown", "ArrowLeft");
      dispatchKey("keyup", "KeyA");
      expect(input.state.left).toBe(true);

      input.setLeft(true);
      window.dispatchEvent(new Event("blur"));
      dispatchKey("keydown", "ArrowLeft", true);
      expect(input.state.left).toBe(true);
      input.setLeft(false);
      expect(input.state.left).toBe(false);
    } finally {
      detach();
    }
  });

  it("requires separate Fire presses to leave game over and start again", () => {
    const input = new InputManager();
    const audio = new AudioManager();
    const play = jest.spyOn(audio, "playOneShot");
    const engine = new GameEngine(input.state, audio);
    const tick = () => engine.update(FIXED_STEP_MS);

    input.setFire(true);
    tick();
    tick();
    expect(engine["state"]).toBe("playing");
    expect(play).not.toHaveBeenCalledWith("shoot");

    input.setFire(false);
    input.setFire(true);
    engine["player"].lives = 0;
    tick();
    tick();
    expect(play).toHaveBeenCalledWith("shoot");
    expect(engine["state"]).toBe("gameover");

    input.setFire(false);
    input.setFire(true);
    tick();
    tick();
    expect(engine["state"]).toBe("attract");

    input.setFire(false);
    input.setFire(true);
    input.setFire(false);
    tick();
    expect(engine["state"]).toBe("playing");
  });
});
