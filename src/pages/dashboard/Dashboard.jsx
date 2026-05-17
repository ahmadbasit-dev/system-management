import "./dashboard.css";

import {
  StatsCard,
  Chart,
  MemberTable,
  RecentActivity,
  QuickActions,
} from "../../components";

import { Users, UserCheck, Wallet, Clock3 } from "lucide-react";
import { motion } from "framer-motion";

const Dashboard = ({ members , setMembers ,totalMembers ,recentMembers , activeMembers , totalIncome , expiringSoon }) => {
  /* TOTAL MEMBERS */

//   const totalMembers = members.length;

//   /* RECENT MEMBERS */

// const recentMembers =
//   members.slice(-5);

//   /* ACTIVE MEMBERS */

//   const activeMembers = members.filter(
//     (member) => member.status === "active"
//   ).length;

//   /* TOTAL INCOME */

//   const totalIncome = members.reduce(
//     (total, member) => total + Number(member.fee),
//     0
//   );

//   /* EXPIRING SOON */

//   const expiringSoon = members.filter(
//     (member) => member.remainingDays <= 3 && member.remainingDays > 0
//   ).length;

  return (
    <motion.div
      className="dashboard"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.6,
      }}
    >
      <div className="stats-grid">
        <StatsCard
          title="Total Members"
          value={totalMembers}
          icon={<Users size={30} />}
          cls={"blue"}
        />

        <StatsCard
          title="Active Members"
          value={activeMembers}
          icon={<UserCheck size={30} />}
          cls={"success"}
        />

        <StatsCard
          title="Total Income"
          value={`${totalIncome} AF`}
          icon={<Wallet size={30} />}
        />

        <StatsCard
          title="Expiring Soon"
          value={expiringSoon}
          icon={<Clock3 size={30} />}
          cls={"danger"}
        />
      </div>

      <MemberTable  members={recentMembers} setMembers={setMembers}/>

      <Chart members={members} />

      <QuickActions setMembers={setMembers} />

      <RecentActivity members={members} />
    </motion.div>
  );
};

export default Dashboard;
