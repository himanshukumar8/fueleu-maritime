const TARGET_INTENSITY = 89.3368;
const ENERGY_FACTOR = 41000;

export function computeComplianceBalance(
  ghgIntensity: number,
  fuelConsumption: number
) {
  const energyInScope = fuelConsumption * ENERGY_FACTOR;

  const cb = (TARGET_INTENSITY - ghgIntensity) * energyInScope;

  return cb;
}