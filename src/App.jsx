import "./App.css";
import "./index.css";
import { useEffect, useState} from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Sidebar, Navbar } from "./components";
import { Dashboard, Finance, Members } from "./pages";
import { getMembers } from "./api/memberService";
import { updateMemberStatus } from "./utils/memberUtils";

// const [members, setMembers] = useState([]);

// const [memberData, setMemberData] = useState({
//   idd: crypto.randomUUID(),
//   name: "",
//   phone: "",
//   image: "",
//   fee: null,
//   plan: "monthly",
//   workoutTime: "",
//   startDate: "",
//   endDate: "",
//   remainingDays: null,
//   status: "",
// });

function App() {
  const [members, setMembers] = useState([]);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMembers = async () => {
      try {
        const data = await getMembers();

        const updatedMembers = data.map(updateMemberStatus);

        setMembers(updatedMembers);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    fetchMembers();
  }, []);

  /* TOTAL MEMBERS */

  const totalMembers = members.length;

  /* RECENT MEMBERS */

  const recentMembers = members.slice(-5);

  /* ACTIVE MEMBERS */

  const activeMembers = members.filter(
    (member) => member.status === "active"
  ).length;

  /* TOTAL INCOME */

  const totalIncome = members.reduce(
    (total, member) => total + Number(member.fee),
    0
  );

  /* EXPIRING SOON */

  const expiringSoon = members.filter(
    (member) => member.remainingDays <= 3 && member.remainingDays > 0
  ).length;

  return (
    <BrowserRouter>
      <div className="layout">
        <Sidebar />
        <div className="main__content">
          <Navbar />

          <Routes>
            <Route
              path="/"
              element={
                <Dashboard
                  members={members}
                  setMembers={setMembers}
                  expiringSoon={expiringSoon}
                  totalMembers={totalMembers}
                  recentMembers={recentMembers}
                  activeMembers={activeMembers}
                  totalIncome={totalIncome}
                />
              }
            />

            <Route
              path="/members"
              element={
                <Members
                  members={members}
                  setMembers={setMembers}
                  loading={loading}
                />
              }
            />

            <Route path="/finance" element={<Finance members={members} />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;
