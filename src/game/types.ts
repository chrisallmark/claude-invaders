export type Bitmap = number[][];
export type Palette = string[];

export type InputState = {
  left: boolean;
  right: boolean;
  fire: boolean;
  firePresses: number;
};

export type Player = {
  x: number;
  y: number;
  width: number;
  lives: number;
  alive: boolean;
  respawnTimer: number;
};

export type Bullet = {
  x: number;
  y: number;
  vy: number;
  active: boolean;
};

// 0 = top row (30 pts), 1 = middle rows (20 pts), 2 = bottom rows (10 pts).
export type AlienTier = 0 | 1 | 2;

export type Alien = {
  row: number;
  col: number;
  tier: AlienTier;
  alive: boolean;
  frame: 0 | 1;
};

export type BunkerCell = 0 | 1;

export type Bunker = {
  originX: number;
  originY: number;
  pixels: BunkerCell[][];
};

export type Ufo = {
  x: number;
  y: number;
  active: boolean;
  direction: 1 | -1;
};

export type ExplosionKind = "player" | "ufo" | "alien";

export type Explosion = {
  x: number;
  y: number;
  kind: ExplosionKind;
  age: number;
  ttl: number;
  label?: string; // e.g. the score value shown for a UFO kill
};
