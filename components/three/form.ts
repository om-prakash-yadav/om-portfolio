export const forms = ["Om Prakash", "Flux Ring", "Helix", "Bloom"];
export const count = 112;

// Local X points outwards, local Y follows the ring, Z is the axis.
export function slice(i:number, mode:number){
  const a=i*2*Math.PI/count;
  const twist = mode===0 ? a*1.5+.34 : mode===1 ? a*3 : a*2;
  const radius = mode===2 ? 1.25+.21*Math.cos(5*a) : 1.33;
  return {a, twist, radius,
    z:mode===1?.52*Math.sin(3*a):.19*Math.sin(2*a),
    width:mode===1?1.03:1.51, depth:mode===2?.82:.59};
}

export const tilt = .69;
export const roll = .67;
