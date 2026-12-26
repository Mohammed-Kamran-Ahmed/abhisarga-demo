export type CinemaPalette = "gold" | "crimson" | "technicolor";

export interface CinemaSharedState {
  palette: CinemaPalette;
  letterbox: boolean;
  activeTrack: "Tech" | "Non-Tech";
  mouseX: number;
  mouseY: number;
  scrollProgress: number;
  reelBoost: number;
}

// Mutable singleton read inside R3F useFrame for zero-allocation 60fps sync
export const cinemaSharedState: CinemaSharedState = {
  palette: "gold",
  letterbox: true,
  activeTrack: "Tech",
  mouseX: 0,
  mouseY: 0,
  scrollProgress: 0,
  reelBoost: 0,
};
