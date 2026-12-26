import { useState, useEffect } from 'react';
import { API_URL } from './api';
import VehicleList from "./components/VehicleList";
import RegisterForm from "./components/RegisterForm";


export default function App() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);


  useEffect(() => {
    async function load() {
      try {
        const response = await fetch(`${API_URL}/vehicles-containers`);

        if (!response.ok) {
          setError(`HTTP ${response.status}`);
        } else {
          setItems(await response.json());
        }
      } catch(err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);
  if (loading) return <p>Loading...</p>
  if (error) return <p>Could not load: {error}</p>
  
  return (
    <main>
      <h1>YardMap</h1>
      {items.length === 0 && <p>No vehicles or containers match</p>}
      <RegisterForm onAdd={(newItem) => setItems([...items, newItem])} />
      <VehicleList items={items} />
    </main>
  );
}