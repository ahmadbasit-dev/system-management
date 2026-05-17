import "./finance.css";

import { Wallet, TrendingUp, CreditCard, CircleDollarSign } from "lucide-react";

import { StatsCard, Chart } from "../../components";

const Finance = ({ members }) => {



  const activeMembers =
  members.filter(
    (member) =>
      member.status === "active"
  );


  const monthlyIncome = activeMembers.reduce(
    (total, member) => total + Number(member.fee),
    0
  );


  /* PENDING PAYMENTS */

  const pendingPayments =
    members.filter((member) => member.status === "inactive").length * 100;

  /* EXPENSES */

  const expenses = 2300;

  /* RECENT TRANSACTIONS */

  const recentTransactions = members.slice(-5).reverse();

  const totalRevenue = members.reduce(
    (total, member) => total + Number(member.fee),
    0
  );

  return (
    <div className="finance-page">
      {/* HEADER */}

      <div className="finance-header">
        <div>
          <h1>Finance Overview</h1>

          <p>Monitor gym income and transactions</p>
        </div>
      </div>

      {/* STATS */}

      <div className="finance-stats">
        <StatsCard
          title="Total Revenue"
          value={`$${totalRevenue}`}
          icon={<Wallet size={30} />}
        />

        <StatsCard
          title="Monthly Income"
          value={`$${monthlyIncome}`}
          icon={<TrendingUp size={30} />}
        />

        <StatsCard
          title="Pending Payments"
          value={`$${pendingPayments}`}
          icon={<CreditCard size={30} />}
        />

        <StatsCard
          title="Expenses"
          value={`$${expenses}`}
          icon={<CircleDollarSign size={30} />}
        />
      </div>

      {/* CHART */}

      <Chart members={members} />

      {/* TRANSACTIONS */}

      <div className="transactions-card">
        <div className="transactions-header">
          <h2>Recent Transactions</h2>
        </div>

        <div className="transactions-list">
          {recentTransactions.map((member) => (
            <div className="transaction-item" key={member.id}>
              <div>
                <h4>
                  {member.name} Paid {member.plan}
                </h4>

                <p>{member.workoutTime}</p>
              </div>

              <span className="income">+ ${member.fee}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Finance;
