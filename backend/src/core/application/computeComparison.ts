export function computeComparison(
  baseline: number,
  comparison: number
) {
  const percentDiff = ((comparison / baseline) - 1) * 100;

  const compliant = comparison <= 89.3368;

  return {
    percentDiff,
    compliant
  };
}