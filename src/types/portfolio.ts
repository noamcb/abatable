export type PositionStatus = "available" | "retired";

export type Position = {
  id: string;
  projectName: string;
  tonnes: number;
  pricePerTonne: number;
  status: PositionStatus;
  vintage: number;
};

export type SummaryMetrics = {
  totalTonnes: number;
  totalValue: number;
  averagePricePerTonne: number;
};

export type PortfolioSummary = {
  all: SummaryMetrics;
  available: SummaryMetrics;
  retired: SummaryMetrics;
};
