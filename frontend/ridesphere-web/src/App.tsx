import MapView from "./features/maps/components/MapView";

function App() {
  return (
    <div className="h-screen flex flex-col bg-white">
      <header className="bg-sky-500 text-white p-4 shadow-md">
        <h1 className="text-2xl font-bold">
          RideSphere
        </h1>

        <p className="text-sm">
          Explore • Ride • Discover
        </p>
      </header>

      <div className="p-4 bg-sky-50">
        <input
          type="text"
          placeholder="Search location..."
          className="
            w-full
            p-3
            rounded-lg
            border
            border-sky-200
            outline-none
          "
        />
      </div>

      <div className="flex-1">
        <MapView />
      </div>
    </div>
  );
}

export default App;