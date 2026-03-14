export interface PoolMember {
  shipId: string;
  cb: number;
}

export interface PoolResult {
  shipId: string;
  cb_before: number;
  cb_after: number;
}

export function createPool(members: PoolMember[]): PoolResult[] {
  const results: PoolResult[] = members.map((m) => ({
    shipId: m.shipId,
    cb_before: m.cb,
    cb_after: m.cb
  }));

  const totalCB = members.reduce((sum, m) => sum + m.cb, 0);

  if (totalCB < 0) {
    throw new Error("Pool cannot be created because total CB is negative");
  }

  const surplusShips = results
    .filter((m) => m.cb_after > 0)
    .sort((a, b) => b.cb_after - a.cb_after);

  const deficitShips = results
    .filter((m) => m.cb_after < 0)
    .sort((a, b) => a.cb_after - b.cb_after);

  for (const deficit of deficitShips) {
    for (const surplus of surplusShips) {
      if (deficit.cb_after >= 0) break;

      const transferable = Math.min(
        surplus.cb_after,
        Math.abs(deficit.cb_after)
      );

      surplus.cb_after -= transferable;
      deficit.cb_after += transferable;
    }
  }

  return results;
}