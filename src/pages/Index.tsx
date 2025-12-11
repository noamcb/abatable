import { useEffect, useState } from "react";
import { Position, PortfolioSummary, SummaryMetrics } from "@/types/portfolio";
import { PositionsTable } from "@/components/PositionsTable";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const API_BASE_URL = "http://localhost:4000/api";

const Index = () => {
  const [positions, setPositions] = useState<Position[]>([]);
  const [isLoadingPositions, setIsLoadingPositions] = useState(true);
  const [summary, setSummary] = useState<PortfolioSummary | null>(null);
  const [isLoadingSummary, setIsLoadingSummary] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    fetchPositions();
    fetchSummary();
  }, []);

  const fetchPositions = async () => {
    try {
      setIsLoadingPositions(true);
      const response = await fetch(`${API_BASE_URL}/portfolio`);
      if (!response.ok) throw new Error("Failed to fetch positions");
      const data = await response.json();
      setPositions(data);
    } catch (error) {
      toast({
        title: "Error",
        description:
          "Failed to load portfolio positions. Make sure the backend is running.",
        variant: "destructive",
      });
      console.error("Error fetching positions:", error);
    } finally {
      setIsLoadingPositions(false);
    }
  };

  const fetchSummary = async () => {
    try {
      setIsLoadingSummary(true);
      const response = await fetch(`${API_BASE_URL}/portfolio/summary`);
      if (!response.ok) throw new Error("Failed to fetch summary");
      const data = await response.json();
      setSummary(data);
    } catch (error) {
      toast({
        title: "Error",
        description:
          "Failed to load portfolio summary. Make sure the backend is running.",
        variant: "destructive",
      });
      console.error("Error fetching summary:", error);
    } finally {
      setIsLoadingSummary(false);
    }
  };

  const renderSummaryCards = (metrics: SummaryMetrics) => (
    <div className="grid gap-4 md:grid-cols-3">
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">
            Total Tonnes
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">
            {metrics.totalTonnes.toLocaleString()} t
          </div>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">
            Total Value
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">
            ${metrics.totalValue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </div>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">
            Average Price per Tonne
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">
            ${metrics.averagePricePerTonne.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </div>
        </CardContent>
      </Card>
    </div>
  );

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Carbon Portfolio</h1>
          <p className="text-muted-foreground">
            Manage and track your carbon credit positions
          </p>
        </div>

        <div className="space-y-6">
          <div>
            <h2 className="text-2xl font-bold mb-4">Portfolio Summary</h2>
            {isLoadingSummary ? (
              <div className="text-center py-8 text-muted-foreground">
                Loading summary...
              </div>
            ) : summary ? (
              <Tabs defaultValue="all" className="w-full">
                <TabsList>
                  <TabsTrigger value="all">All</TabsTrigger>
                  <TabsTrigger value="available">Available</TabsTrigger>
                  <TabsTrigger value="retired">Retired</TabsTrigger>
                </TabsList>
                <TabsContent value="all" className="mt-4">
                  {renderSummaryCards(summary.all)}
                </TabsContent>
                <TabsContent value="available" className="mt-4">
                  {renderSummaryCards(summary.available)}
                </TabsContent>
                <TabsContent value="retired" className="mt-4">
                  {renderSummaryCards(summary.retired)}
                </TabsContent>
              </Tabs>
            ) : (
              <div className="text-center py-8 text-muted-foreground">
                No summary data available
              </div>
            )}
          </div>

          <div>
            <h2 className="text-2xl font-bold mb-4">Positions</h2>
            {isLoadingPositions ? (
              <div className="text-center py-8 text-muted-foreground">
                Loading positions...
              </div>
            ) : positions.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                No positions found
              </div>
            ) : (
              <PositionsTable positions={positions} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
