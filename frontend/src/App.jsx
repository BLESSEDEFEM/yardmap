import VehicleList from "./components/VehicleList";

const items = [
  { id: 1, type: "vehicle", identifier: "ABJ2026", size: "standard", haulier_id: 1, status: "in_yard", current_slot_id: 4 },
  { id: 2, type: "container", identifier: "MSKU1000001", size: "large", haulier_id: 1, status: "in_yard",  current_slot_id: 7 },
  { id: 3, type: "vehicle", identifier: "LAG7781", size: "small", haulier_id: 2, status: "registered", current_slot_id: null },
];


export default function App() {
  return (
    <main>
      <h1>YardMap</h1>
      <VehicleList items={items} />
    </main>
  );
}