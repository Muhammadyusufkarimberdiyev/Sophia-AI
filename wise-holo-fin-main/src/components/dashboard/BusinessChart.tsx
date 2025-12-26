import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";

const cashFlowData = [
  { name: "1-hafta", inflow: 15000, outflow: 12000 },
  { name: "2-hafta", inflow: 18000, outflow: 14000 },
  { name: "3-hafta", inflow: 22000, outflow: 16000 },
  { name: "4-hafta", inflow: 25000, outflow: 18000 },
];

const profitDistribution = [
  { name: "Daromad", value: 65, color: "hsl(var(--success))" },
  { name: "Operatsion xarajatlar", value: 20, color: "hsl(var(--primary))" },
  { name: "Ish haqi", value: 10, color: "hsl(var(--warning))" },
  { name: "Boshqa", value: 5, color: "hsl(var(--muted-foreground))" },
];

interface BusinessChartProps {
  type: "cashflow" | "profit";
}

const BusinessChart = ({ type }: BusinessChartProps) => {
  if (type === "profit") {
    return (
      <div className="stat-card">
        <h3 className="text-lg font-semibold mb-4">Daromad taqsimoti</h3>
        <div className="h-64 flex items-center justify-center">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={profitDistribution}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
              >
                {profitDistribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "8px",
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="grid grid-cols-2 gap-2 mt-4">
          {profitDistribution.map((item) => (
            <div key={item.name} className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
              <span className="text-sm text-muted-foreground">{item.name}: {item.value}%</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="stat-card">
      <h3 className="text-lg font-semibold mb-4">Naqd pul oqimi tahlili</h3>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={cashFlowData}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
            <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" fontSize={12} />
            <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
            <Tooltip
              contentStyle={{
                backgroundColor: "hsl(var(--card))",
                border: "1px solid hsl(var(--border))",
                borderRadius: "8px",
              }}
            />
            <Line
              type="monotone"
              dataKey="inflow"
              stroke="hsl(var(--success))"
              strokeWidth={3}
              dot={{ fill: "hsl(var(--success))", strokeWidth: 2 }}
            />
            <Line
              type="monotone"
              dataKey="outflow"
              stroke="hsl(var(--destructive))"
              strokeWidth={3}
              dot={{ fill: "hsl(var(--destructive))", strokeWidth: 2 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <div className="flex justify-center gap-6 mt-4">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-success" />
          <span className="text-sm text-muted-foreground">Pul kirimi</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-destructive" />
          <span className="text-sm text-muted-foreground">Pul chiqimi</span>
        </div>
      </div>
    </div>
  );
};

export default BusinessChart;
