import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import api from "../services/api";
import Calculator from "../components/calculator.jsx";
import History from "../components/history.jsx";

function Dashboard() {
  const navigate = useNavigate();

  const [history, setHistory] = useState([]);

  const name = localStorage.getItem("name");

  const fetchHistory = async () => {
    try {
      const res = await api.get("/calculations");

      setHistory(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  const logout = () => {
    localStorage.clear();

    navigate("/login");
  };

  return (
    <div className="max-w-3xl mx-auto mt-10">

      <div className="flex justify-between mb-5">
        <h1 className="text-3xl font-bold">
          Welcome {name}
        </h1>

        <button
          onClick={logout}
          className="bg-red-500 text-white px-4 py-2"
        >
          Logout
        </button>
      </div>

      <Calculator
        fetchHistory={fetchHistory}
      />

      <History
        history={history}
        fetchHistory={fetchHistory}
      />
    </div>
  );
}

export default Dashboard;