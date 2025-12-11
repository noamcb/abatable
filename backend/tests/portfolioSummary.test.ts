import { computeSummary } from "../src/services/portfolioSummary";
import { Position } from "../src/types";

describe("computeSummary", () => {
  it("should handle empty array", () => {
    const result = computeSummary([]);
    expect(result).toEqual({
      all: {
        totalTonnes: 0,
        totalValue: 0,
        averagePricePerTonne: 0,
      },
      available: {
        totalTonnes: 0,
        totalValue: 0,
        averagePricePerTonne: 0,
      },
      retired: {
        totalTonnes: 0,
        totalValue: 0,
        averagePricePerTonne: 0,
      },
    });
  });

  it("should calculate correct totals for single available position", () => {
    const positions: Position[] = [
      {
        id: "1",
        projectName: "Test Project",
        tonnes: 100,
        pricePerTonne: 25,
        status: "available",
        vintage: 2023,
      },
    ];

    const result = computeSummary(positions);

    expect(result.all.totalTonnes).toBe(100);
    expect(result.all.totalValue).toBe(2500);
    expect(result.all.averagePricePerTonne).toBe(25);

    expect(result.available.totalTonnes).toBe(100);
    expect(result.available.totalValue).toBe(2500);
    expect(result.available.averagePricePerTonne).toBe(25);

    expect(result.retired.totalTonnes).toBe(0);
    expect(result.retired.totalValue).toBe(0);
    expect(result.retired.averagePricePerTonne).toBe(0);
  });

  it("should calculate weighted average correctly for multiple available positions", () => {
    const positions: Position[] = [
      {
        id: "1",
        projectName: "Project A",
        tonnes: 1000,
        pricePerTonne: 20,
        status: "available",
        vintage: 2023,
      },
      {
        id: "2",
        projectName: "Project B",
        tonnes: 100,
        pricePerTonne: 30,
        status: "available",
        vintage: 2023,
      },
    ];

    const result = computeSummary(positions);

    expect(result.all.totalTonnes).toBe(1100);
    expect(result.all.totalValue).toBe(23000);
    expect(result.all.averagePricePerTonne).toBeCloseTo(20.909, 2);

    expect(result.available.totalTonnes).toBe(1100);
    expect(result.available.totalValue).toBe(23000);
    expect(result.available.averagePricePerTonne).toBeCloseTo(20.909, 2);

    expect(result.retired.totalTonnes).toBe(0);
    expect(result.retired.totalValue).toBe(0);
    expect(result.retired.averagePricePerTonne).toBe(0);
  });

  it("should handle positions with zero tonnes", () => {
    const positions: Position[] = [
      {
        id: "1",
        projectName: "Project A",
        tonnes: 100,
        pricePerTonne: 25,
        status: "available",
        vintage: 2023,
      },
      {
        id: "2",
        projectName: "Project B",
        tonnes: 0,
        pricePerTonne: 30,
        status: "available",
        vintage: 2023,
      },
    ];

    const result = computeSummary(positions);

    expect(result.all.totalTonnes).toBe(100);
    expect(result.all.totalValue).toBe(2500);
    expect(result.all.averagePricePerTonne).toBe(25);
  });

  it("should separate available and retired positions correctly", () => {
    const positions: Position[] = [
      {
        id: "1",
        projectName: "Available Project",
        tonnes: 500,
        pricePerTonne: 20,
        status: "available",
        vintage: 2023,
      },
      {
        id: "2",
        projectName: "Retired Project",
        tonnes: 300,
        pricePerTonne: 30,
        status: "retired",
        vintage: 2022,
      },
    ];

    const result = computeSummary(positions);

    // All positions
    expect(result.all.totalTonnes).toBe(800);
    expect(result.all.totalValue).toBe(19000);
    expect(result.all.averagePricePerTonne).toBeCloseTo(23.75, 2);

    // Available positions only
    expect(result.available.totalTonnes).toBe(500);
    expect(result.available.totalValue).toBe(10000);
    expect(result.available.averagePricePerTonne).toBe(20);

    // Retired positions only
    expect(result.retired.totalTonnes).toBe(300);
    expect(result.retired.totalValue).toBe(9000);
    expect(result.retired.averagePricePerTonne).toBe(30);
  });

  it("should handle mix of available and retired positions with multiple entries", () => {
    const positions: Position[] = [
      {
        id: "1",
        projectName: "Available A",
        tonnes: 1000,
        pricePerTonne: 20,
        status: "available",
        vintage: 2023,
      },
      {
        id: "2",
        projectName: "Available B",
        tonnes: 500,
        pricePerTonne: 25,
        status: "available",
        vintage: 2023,
      },
      {
        id: "3",
        projectName: "Retired A",
        tonnes: 200,
        pricePerTonne: 30,
        status: "retired",
        vintage: 2022,
      },
      {
        id: "4",
        projectName: "Retired B",
        tonnes: 100,
        pricePerTonne: 35,
        status: "retired",
        vintage: 2021,
      },
    ];

    const result = computeSummary(positions);

    // All positions
    expect(result.all.totalTonnes).toBe(1800);
    expect(result.all.totalValue).toBe(42000);
    expect(result.all.averagePricePerTonne).toBeCloseTo(23.333, 2);

    // Available positions
    expect(result.available.totalTonnes).toBe(1500);
    expect(result.available.totalValue).toBe(32500);
    expect(result.available.averagePricePerTonne).toBeCloseTo(21.667, 2);

    // Retired positions
    expect(result.retired.totalTonnes).toBe(300);
    expect(result.retired.totalValue).toBe(9500);
    expect(result.retired.averagePricePerTonne).toBeCloseTo(31.667, 2);
  });
});
