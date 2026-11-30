// Shared world layout (metres). Street runs along X; camera usually on +Z looking toward -Z (the villas).
export const GRATE = [0, 0, 1.0];            // centre of the sewer grate in the street
export const HOLE = { x0: -0.45, x1: 0.45, z0: 0.55, z1: 1.45 };
export const TUN = { cy: -3.6, cz: 1.0, r: 2.2, floor: -5.2, water: -5.42, x0: -30, x1: 26 }; // sewer tunnel along X
export const LEDGE_B = { z0: -1.0, z1: 0.75 }, LEDGE_F = { z0: 1.9, z1: 3.0 };
export const NOTICE = [-6, 0.15, -3.35];      // notice board (front face at z = -3.27)
export const STEPS = [6, 0.15, -4.4];         // villa steps with the flag
export const FARM = { x0: 28, x1: 46 };
export const FENCE_Z = 2.6;
export const OFFICE = [-120, 0, 0];           // office origin (desk centre on the floor)
export const DESK_Y = 0.8;
