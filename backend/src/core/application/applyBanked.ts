export function applyBanked(
  deficit: number,
  bankedAmount: number,
  amountToApply: number
) {
  if (amountToApply > bankedAmount) {
    throw new Error("Cannot apply more than banked amount");
  }

  const newDeficit = deficit + amountToApply;
  const remainingBank = bankedAmount - amountToApply;

  return {
    newDeficit,
    remainingBank
  };
}