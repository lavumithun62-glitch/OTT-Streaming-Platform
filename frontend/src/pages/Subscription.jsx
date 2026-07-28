import { useEffect, useState } from "react";
import API from "../services/api";
import Loading from "../components/Loading";
import ErrorMessage from "../components/ErrorMessage";

function Subscription() {
  const [plans, setPlans] = useState([]);
  const [currentPlan, setCurrentPlan] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    loadPlans();
  }, []);

  const loadPlans = async () => {
    try {
      setLoading(true);

      const response = await API.get("/subscription");

      if (Array.isArray(response.data)) {
        setPlans(response.data);
      } else {
        setPlans(response.data.plans || []);
        setCurrentPlan(response.data.current_plan || "");
      }

      setError("");
    } catch (err) {
      console.error(err);
      setError("Unable to load subscription plans.");
    } finally {
      setLoading(false);
    }
  };

  const subscribe = async (planId) => {
    try {
      await API.post("/subscription/subscribe", {
        plan_id: planId,
      });

      alert("Subscription updated successfully.");

      loadPlans();
    } catch (err) {
      console.error(err);
      alert(
        err.response?.data?.detail ||
          "Unable to update subscription."
      );
    }
  };

  if (loading) return <Loading />;
  if (error) return <ErrorMessage message={error} />;

  return (
    <div className="min-h-screen bg-[#141414] text-white px-8 py-10">

      <h1 className="text-5xl font-bold mb-10">
        Subscription Plans
      </h1>

      {currentPlan && (
        <div className="mb-8 bg-green-700 p-4 rounded-lg">
          Current Plan:
          <span className="font-bold ml-2">
            {currentPlan}
          </span>
        </div>
      )}

      <div className="grid md:grid-cols-3 gap-8">

        {plans.map((plan) => (

          <div
            key={plan.id}
            className="bg-gray-900 rounded-xl p-8 shadow-lg hover:scale-105 transition"
          >

            <h2 className="text-3xl font-bold mb-3">
              {plan.name}
            </h2>

            <p className="text-red-500 text-4xl font-bold mb-6">
              ₹{plan.price}
            </p>

            <ul className="space-y-3 mb-8 text-gray-300">
              <li>✔ HD Streaming</li>
              <li>✔ Unlimited Movies</li>
              <li>✔ Unlimited Music</li>
              <li>✔ Multiple Devices</li>
            </ul>

            <button
              onClick={() => subscribe(plan.id)}
              className="w-full bg-red-600 hover:bg-red-700 p-3 rounded-lg font-bold"
            >
              Choose Plan
            </button>

          </div>

        ))}

      </div>

    </div>
  );
}

export default Subscription;