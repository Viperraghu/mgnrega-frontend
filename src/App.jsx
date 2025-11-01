import { useState, useEffect } from "react";
import indiaMap from "./assets/india.json";
import { BrowserRouter, Routes, Route, useNavigate } from "react-router-dom";
import { ComposableMap, Geographies, Geography } from "react-simple-maps";
import DistrictSelector from "./components/DistrictSelector";
import DistrictView from "./pages/DistrictView";
import ComparisonDashboard from "./pages/ComparisonDashboard";
import { Sun, Moon } from "lucide-react";

const INDIA_TOPO_URL =
  "https://raw.githubusercontent.com/nikhilvijayan5/geojson-data/main/india_states_topojson.json";

function Home({ darkMode }) {
  const navigate = useNavigate();
  const [hoveredDistrict, setHoveredDistrict] = useState(null);
  const [selectedDistrict, setSelectedDistrict] = useState(null);

  return (
    <div
      className={`flex flex-col items-center gap-4 py-6 rounded-xl shadow-inner ${
        darkMode
          ? "bg-gradient-to-br from-gray-800 via-gray-900 to-gray-800"
          : "bg-gradient-to-br from-blue-50 via-white to-blue-100"
      }`}
    >
      <DistrictSelector
        darkMode={darkMode}
        onSelect={(d) => {
          setSelectedDistrict(d);
          navigate(`/district/${d}`);
        }}
      />

      {/* 🌍 Interactive India Map */}
      <div className="w-full flex justify-center">
        <div
          className={`backdrop-blur-md rounded-xl shadow-lg p-3 border ${
            darkMode
              ? "bg-gray-900/60 border-gray-700"
              : "bg-white border-white/50"
          }`}
          style={{ maxWidth: "340px" }} // ⬅️ slightly smaller
        >
          <h2
            className={`text-base font-semibold mb-2 ${
              darkMode ? "text-blue-300" : "text-blue-700"
            }`}
          >
            India District Visualization
          </h2>
          <div className="relative flex justify-center items-center">
            <ComposableMap
              projection="geoMercator"
              projectionConfig={{
                scale: 850,
                center: [82.5, 22],
              }}
              width={420}
              height={350}
              style={{ width: "100%", height: "auto" }}
            >
              <Geographies geography={indiaMap}>
                {({ geographies }) =>
                  geographies.map((geo) => {
                    const stateName = geo.properties.NAME_1;
                    const isSelected = selectedDistrict === stateName;
                    const isHovered = hoveredDistrict === stateName;

                    return (
                      <Geography
                        key={geo.rsmKey}
                        geography={geo}
                        onMouseEnter={() => setHoveredDistrict(stateName)}
                        onMouseLeave={() => setHoveredDistrict(null)}
                        onClick={() => {
                          setSelectedDistrict(stateName);
                          navigate(`/district/${stateName}`);
                        }}
                        style={{
                          default: {
                            fill: isSelected
                              ? "#2563eb"
                              : isHovered
                              ? "#60a5fa"
                              : darkMode
                              ? "#1f2937"
                              : "#dbeafe",
                            stroke: darkMode ? "#374151" : "#ffffff",
                            strokeWidth: 0.4,
                            outline: "none",
                          },
                          hover: { fill: "#60a5fa", outline: "none" },
                          pressed: { fill: "#2563eb", outline: "none" },
                        }}
                      />
                    );
                  })
                }
              </Geographies>
            </ComposableMap>

            {/* Tooltip */}
            {hoveredDistrict && (
              <div
                className={`absolute px-2 py-1 text-xs rounded-lg shadow-md border ${
                  darkMode
                    ? "bg-gray-800/90 text-gray-100 border-gray-700"
                    : "bg-white/90 text-gray-800 border-gray-200"
                }`}
                style={{ top: 8, right: 8 }}
              >
                <p className="font-medium">{hoveredDistrict}</p>
                <p>Pop: {(Math.random() * 10 + 1).toFixed(1)}M</p>
                <p>Works: {Math.floor(Math.random() * 1000)}</p>
              </div>
            )}
          </div>
        </div>
      </div>

      <button
        onClick={() => navigate("/comparison")}
        className="mt-3 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-all shadow-md hover:shadow-lg text-sm"
      >
        📊 View All District Comparison
      </button>
    </div>
  );
}

// ✅ FUTURE FEATURE AREA BELOW
function LiveStats() {
  const [stats, setStats] = useState({
    users: 15230,
    works: 9251,
    districts: 28,
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setStats((prev) => ({
        users: prev.users + Math.floor(Math.random() * 10),
        works: prev.works + Math.floor(Math.random() * 5),
        districts: prev.districts,
      }));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="absolute bottom-3 left-3 bg-white/80 backdrop-blur-md px-3 py-1.5 rounded-xl shadow-md border border-gray-200 text-xs text-gray-800 dark:bg-gray-900/80 dark:text-gray-100 dark:border-gray-700">
      <p>👥 Users: {stats.users.toLocaleString()}</p>
      <p>🧱 Works: {stats.works.toLocaleString()}</p>
      <p>🗺️ Districts: {stats.districts}</p>
    </div>
  );
}

function InfoBanner({ darkMode }) {
  const [time, setTime] = useState(new Date());
  const quotes = [
    "Empower every voice. Strengthen every right.",
    "Together, we build an equal tomorrow.",
    "Transparency is power — let’s use it wisely.",
    "Your voice matters. Your rights define the nation.",
    "Innovation for inclusion, progress for all.",
  ];
  const [quoteIndex, setQuoteIndex] = useState(0);

  useEffect(() => {
    const timeInterval = setInterval(() => setTime(new Date()), 1000);
    const quoteInterval = setInterval(
      () => setQuoteIndex((prev) => (prev + 1) % quotes.length),
      7000
    );
    return () => {
      clearInterval(timeInterval);
      clearInterval(quoteInterval);
    };
  }, []);

  return (
    <div
      className={`absolute top-4 left-4 px-3 py-1.5 rounded-lg text-xs shadow-md border transition-all duration-300 ${
        darkMode
          ? "bg-gradient-to-r from-blue-900/60 to-blue-700/60 text-blue-100 border-blue-700"
          : "bg-gradient-to-r from-blue-100 to-blue-300 text-blue-900 border-blue-200"
      }`}
    >
      <p className="font-semibold">
        🕒 {time.toLocaleTimeString()} • {time.toLocaleDateString()}
      </p>
      <p className="italic mt-1">{quotes[quoteIndex]}</p>
    </div>
  );
}

function App() {
  const [darkMode, setDarkMode] = useState(false);

  const backgroundStyle = {
    backgroundImage: darkMode
      ? "linear-gradient(rgba(10,11,13,0.75), rgba(10,11,13,0.75)), url('https://images.unsplash.com/photo-1503264116251-35a269479413?auto=format&fit=crop&w=1920&q=80')"
      : "url('https://images.unsplash.com/photo-1503264116251-35a269479413?auto=format&fit=crop&w=1920&q=80')",
  };

  return (
    <BrowserRouter>
      <div
        className={`min-h-screen flex items-center justify-center bg-cover bg-center transition-colors duration-300 relative ${
          darkMode ? "text-white" : "text-black"
        }`}
        style={backgroundStyle}
      >
        {/* 🌙☀️ Toggle */}
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="absolute top-4 right-4 bg-white/70 hover:bg-white/90 text-gray-800 p-2 rounded-full shadow-lg transition"
          title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
        >
          {darkMode ? <Sun size={18} /> : <Moon size={18} />}
        </button>

        <div
          className={`w-full max-w-xl backdrop-blur-md shadow-2xl rounded-2xl p-6 text-center border transition-all duration-300 ${
            darkMode
              ? "bg-white/10 border-gray-700"
              : "bg-white/40 border-white/30 backdrop-blur-lg"
          }`}
        >
          <h1
            className={`text-2xl font-extrabold mb-4 ${
              darkMode ? "text-white" : "text-blue-800"
            }`}
          >
            OUR VOICE, OUR RIGHTS
          </h1>

          <div
            className={`p-3 rounded-xl shadow-inner transition-all duration-300 ${
              darkMode
                ? "bg-gradient-to-br from-gray-800/80 via-gray-900/80 to-gray-800/80"
                : "bg-gradient-to-br from-blue-50 via-white to-blue-100"
            }`}
          >
            <Routes>
              <Route path="/" element={<Home darkMode={darkMode} />} />
              <Route path="/district/:district" element={<DistrictView />} />
              <Route path="/comparison" element={<ComparisonDashboard />} />
            </Routes>
          </div>
        </div>

        <InfoBanner darkMode={darkMode} />
        <LiveStats />
      </div>
    </BrowserRouter>
  );
}

export default App;
