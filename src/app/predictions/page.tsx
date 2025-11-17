"use client";
import { useState } from "react";

interface ServerStatus {
  status: string;
  message: string;
}

interface PredictionResult {
  prediction: number[];
}

interface ErrorResponse {
  error: string;
}

export default function PredictionsPage() {
  const [features, setFeatures] = useState<string>("");
  const [prediction, setPrediction] = useState<number[] | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>("");
  const [serverStatus, setServerStatus] = useState<ServerStatus | null>(null);

  // Check server status
  const checkServerStatus = async () => {
    try {
      const response = await fetch("http://127.0.0.1:5000/api/status", {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      });
      const data: ServerStatus = await response.json();
      setServerStatus(data);
      setError("");
    } catch (err) {
      setServerStatus(null);
      setError("Flask server is not running. Please start the Python backend.");
      console.error("Server status check failed:", err);
    }
  };

  // Make prediction
  const makePrediction = async () => {
    if (!features.trim()) {
      setError("Please enter features (comma-separated numbers)");
      return;
    }

    setLoading(true);
    setError("");
    setPrediction(null);

    try {
      // Parse features from input
      const featuresArray = features
        .split(",")
        .map(f => parseFloat(f.trim()))
        .filter(f => !isNaN(f));

      if (featuresArray.length === 0) {
        throw new Error("Please enter valid numbers separated by commas");
      }

      const response = await fetch("http://127.0.0.1:5000/api/predict", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          features: featuresArray,
        }),
      });

      if (!response.ok) {
        const errorData: ErrorResponse = await response.json();
        throw new Error(errorData.error || "Prediction failed");
      }

      const data: PredictionResult = await response.json();
      setPrediction(data.prediction);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "Failed to make prediction";
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        <div className="bg-white rounded-lg shadow-md p-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-6">
            ML Predictions
          </h1>
          <p className="text-gray-600 mb-8">
            Make predictions using the Python Flask ML backend
          </p>

          {/* Server Status Section */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-gray-800">
                Server Status
              </h2>
              <button
                onClick={checkServerStatus}
                className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition duration-200"
              >
                Check Status
              </button>
            </div>

            {serverStatus && (
              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
                  <div>
                    <p className="text-green-800 font-medium">
                      Status: {serverStatus.status}
                    </p>
                    <p className="text-green-600 text-sm">
                      {serverStatus.message}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Prediction Section */}
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">
              Make Prediction
            </h2>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Features (comma-separated numbers)
                </label>
                <input
                  type="text"
                  value={features}
                  onChange={(e) => setFeatures(e.target.value)}
                  placeholder="e.g., 1.5, 2.3, 4.1"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <p className="text-sm text-gray-500 mt-1">
                  Enter numerical features separated by commas
                </p>
              </div>

              <button
                onClick={makePrediction}
                disabled={loading}
                className="bg-green-600 hover:bg-green-700 disabled:bg-gray-400 text-white px-6 py-2 rounded-lg transition duration-200 flex items-center"
              >
                {loading ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent mr-2"></div>
                    Predicting...
                  </>
                ) : (
                  "Make Prediction"
                )}
              </button>
            </div>
          </div>

          {/* Results Section */}
          {error && (
            <div className="mb-6 bg-red-50 border border-red-200 rounded-lg p-4">
              <div className="flex items-center">
                <div className="w-3 h-3 bg-red-500 rounded-full mr-3"></div>
                <p className="text-red-800">{error}</p>
              </div>
            </div>
          )}

          {prediction && (
            <div className="mb-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h3 className="text-lg font-semibold text-blue-800 mb-2">
                Prediction Result
              </h3>
              <div className="bg-white rounded p-3 border">
                <pre className="text-blue-900 font-mono">
                  {JSON.stringify(prediction, null, 2)}
                </pre>
              </div>
            </div>
          )}

          {/* Instructions */}
          <div className="bg-gray-50 rounded-lg p-4">
            <h3 className="text-lg font-semibold text-gray-800 mb-2">
              Instructions
            </h3>
            <ol className="list-decimal list-inside text-gray-600 space-y-1">
              <li>Make sure your Python Flask server is running</li>
              <li>Click &quot;Check Status&quot; to verify the connection</li>
              <li>Enter features as comma-separated numbers</li>
              <li>Click &quot;Make Prediction&quot; to get results</li>
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
}