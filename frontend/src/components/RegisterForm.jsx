import { useState } from "react";
import { API_URL } from "../api";

export default function RegisterForm({ onAdd }) {
    const [type, setType] = useState("vehicle");
    const [size, setSize] = useState("small");
    const [identifier, setIdentifier] = useState("");
    const [haulierId, setHaulierId] = useState("");
    const [formError, setFormError] = useState(null);


    async function handleSubmit(e) {
        e.preventDefault();
        const response = await fetch(`${API_URL}/vehicles-containers`, 
            { method: "POST", 
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                type,
                size,
                identifier,
                haulier_id: Number(haulierId)
              })  
            }
        );

        const data = await response.json();
        if (response.status === 201) {
            onAdd(data);
            setType("vehicle");
            setSize("small");
            setIdentifier("");
            setHaulierId("");
            setFormError(null);  
        } else if (response.status === 404 || response.status === 409) {
            setFormError(data.detail);
        } else if (response.status === 422) {
            setFormError(data.detail[0].msg);
        }
    }
    
    return (
        <form onSubmit={handleSubmit}>
            
            <label>
                Identifier:
                <input value={identifier}
                onChange={e => setIdentifier(e.target.value)}
                />
            </label>
            <label>
                Type:
                <select value={type}
                onChange={e => setType(e.target.value)}
                >
                <option value="vehicle">vehicle</option>
                <option value="container">container</option>
            </select>
            </label>

            <label>
                size:
                <select value={size}
                onChange={e => setSize(e.target.value)}
                >
                <option value="small">small</option>
                <option value="standard">standard</option>
                <option value="large">large</option>
            </select>
            </label>

            <label>
                haulier_id:
                <input value={haulierId}
                type="number"
                onChange={e => setHaulierId(e.target.value)}
                />
            </label>
            {formError && <p>{formError}</p>}
            <button>Submit</button>
            <button 
            type="button"
            onClick={() => {
                setType("vehicle");
                setSize("small");
                setIdentifier("");
                setHaulierId("");
                setFormError(null);
            }}
            >Clear</button>
        </form>
    );
}