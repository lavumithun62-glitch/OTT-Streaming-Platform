import { useEffect, useState } from "react";
import API from "../services/api";
import Loading from "../components/Loading";
import ErrorMessage from "../components/ErrorMessage";

function Dashboard() {
  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    try {
      setLoading(true);

    
      const response = await API.get("/profile/dashboard");
      setDashboard(response.data);
      setError("");
    } catch (err) {
      console.error(err);
      setError("Unable to load dashboard.");
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Loading />;
  if (error) return <ErrorMessage message={error} />;

  return (
    <div className="min-h-screen bg-[#141414] text-white p-8">

      <h1 className="text-5xl font-bold mb-10">
        Dashboard
      </h1>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">

        <div className="bg-gray-900 rounded-xl p-6 shadow-lg">
          <h2 className="text-gray-400 text-lg">
            Favorites
          </h2>

          <p className="text-4xl font-bold mt-3 text-red-500">
            {dashboard.favorites}
          </p>
        </div>

        <div className="bg-gray-900 rounded-xl p-6 shadow-lg">
          <h2 className="text-gray-400 text-lg">
            Watch History
          </h2>

          <p className="text-4xl font-bold mt-3 text-red-500">
            {dashboard.watch_history}
          </p>
        </div>

        <div className="bg-gray-900 rounded-xl p-6 shadow-lg">
          <h2 className="text-gray-400 text-lg">
            Continue Watching
          </h2>

          <p className="text-4xl font-bold mt-3 text-red-500">
            {dashboard.continue_watching}
          </p>
        </div>

        <div className="bg-gray-900 rounded-xl p-6 shadow-lg">
          <h2 className="text-gray-400 text-lg">
            Subscription
          </h2>

          <p className="text-2xl font-bold mt-3 text-green-400">
            {dashboard.subscription}
          </p>
        </div>

      </div>

    </div>
  );
}

export default Dashboard;