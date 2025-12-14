import Earth from "@/assets/images/Earth.png";
import Fire from "@/assets/images/Fire.png";
import Frost from "@/assets/images/Frost.png";
import Shadow from "@/assets/images/Shadow.png";
import Storm from "@/assets/images/Storm.png";
import Valley from "@/assets/images/Valley.png";
import { BoardCard } from "@/types/types";

export const topRow: BoardCard[] = [
  { id: 1, image: Earth },
  { id: 2, image: Fire },
  { id: 3, image: Frost },
  { id: 4, image: Shadow },
  { id: 5, image: Valley },
  { id: 6, image: Storm },
];

export const bottomRow: BoardCard[] = [
  { id: 101, image: Earth, multiplier: "3x" },
  { id: 102, image: Fire, multiplier: "2x" },
  { id: 103, image: Frost, multiplier: "5x" },
  { id: 104, image: Shadow, multiplier: "2x" },
  { id: 105, image: Valley, multiplier: "2x" },
  { id: 106, image: Storm, multiplier: "7 x" },
];
