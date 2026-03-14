export function bankSurplus(cb: number) {
  if (cb <= 0) {
    throw new Error("Cannot bank negative or zero compliance balance");
  }

  return {
    bankedAmount: cb
  };
}