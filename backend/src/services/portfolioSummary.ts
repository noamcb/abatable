import { Position, PortfolioSummary, SummaryMetrics } from "../types";

/**
 * Computes metrics for a given set of positions.
 */
function computeMetrics(positions: Position[]): SummaryMetrics {
  if (positions.length === 0) {
    return {
      totalTonnes: 0,
      totalValue: 0,
      averagePricePerTonne: 0,
    };
  }

  const totalTonnes = positions.reduce((sum, pos) => sum + pos.tonnes, 0);
  const totalValue = positions.reduce(
    (sum, pos) => sum + pos.tonnes * pos.pricePerTonne,
    0
  );

  const averagePricePerTonne = totalValue / totalTonnes;

  return {
    totalTonnes,
    totalValue,
    averagePricePerTonne,
  };
}

/**
 * Computes a summary of the given positions, broken down by status.
 */
export function computeSummary(positions: Position[]): PortfolioSummary {
  const availablePositions = positions.filter(pos => pos.status === "available");
  const retiredPositions = positions.filter(pos => pos.status === "retired");

  return {
    all: computeMetrics(positions),
    available: computeMetrics(availablePositions),
    retired: computeMetrics(retiredPositions),
  };
}
