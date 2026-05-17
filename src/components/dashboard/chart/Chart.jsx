import "./chart.css";

import { ResponsiveContainer, AreaChart, Area, XAxis, Tooltip } from "recharts";


const Chart = ({members}) => {

  /* MONTHS */

const months = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

/* MONTHLY INCOME */

const monthlyIncome = {};

/* CREATE MONTH KEYS */

months.forEach((month) => {
  monthlyIncome[month] = 0;
});

/* LOOP MEMBERS */

members.forEach((member) => {

  if (!member.startDate) return;

  const date = new Date(
    member.startDate
  );

  const month =
    months[date.getMonth()];

  monthlyIncome[month] +=
    Number(member.fee);

});

/* FINAL CHART DATA */

const data = months.map(
  (month) => ({
    month,

    income:
      monthlyIncome[month],
  })
);
  return (
    <div className="chart-card">
      <div className="chart-header">
        <h2>Monthly Income</h2>

        <p>Last 6 Months</p>
      </div>

      <div className="chart-wrapper">
        <ResponsiveContainer width="100%" height={350}>
          <AreaChart data={data}>
            <defs>
              <linearGradient id="goldGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#d4a017" stopOpacity={0.8} />

                <stop offset="100%" stopColor="#d4a017" stopOpacity={0} />
              </linearGradient>
            </defs>

            <XAxis
              dataKey="month"
              stroke="#999"
              interval={0}
              tick={{ fontSize: 12 }}
              padding={{ left: 20, right: 20 }}
            />

            <Tooltip />

            <Area
              type="monotone"
              dataKey="income"
              stroke="#d4a017"
              fill="url(#goldGradient)"
              strokeWidth={3}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default Chart;
