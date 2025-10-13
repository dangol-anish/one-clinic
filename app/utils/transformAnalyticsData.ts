import { ChartData } from "../components/analytics/Chart";

interface ApiDataPoint {
  month: string;
  count: number;
}

interface TransformedData {
  [month: string]: {
    month: string;
    Procedures: number;
    Product: number;
    "Lab Test": number;
  };
}

export const transformAnalyticsData = (
  labTests: ApiDataPoint[],
  procedures: ApiDataPoint[],
  products: ApiDataPoint[]
): ChartData[] => {
  const transformed: TransformedData = {};

  const processData = (data: ApiDataPoint[], key: keyof ChartData) => {
    data.forEach((item) => {
      const monthName = new Date(item.month).toLocaleString("default", {
        month: "short",
      });
      if (!transformed[monthName]) {
        transformed[monthName] = {
          month: monthName,
          Procedures: 0,
          Product: 0,
          "Lab Test": 0,
        };
      }
      if (key !== "month") {
        transformed[monthName][key] = item.count;
      }
    });
  };

  processData(labTests, "Lab Test");
  processData(procedures, "Procedures");
  processData(products, "Product");

  return Object.values(transformed);
};
