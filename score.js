export function averageScore(scores) {
  if (scores.length === 0) return null;
  let total = 0;
  for (const score of scores) {
    total += score;
  }
  return total / scores.length;
}
