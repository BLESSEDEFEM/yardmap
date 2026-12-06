export default function VehicleList({items}) {
    return (
        <table>
            <thead>
                <tr>
                    <th>Identifier</th>
                    <th>Type</th>
                    <th>Size</th>
                    <th>Status</th>
                    <th>Slot</th>
                </tr>
            </thead>
            <tbody>
                {items.map((item) => (
                    <tr key={item.id}>
                        <td>{item.identifier}</td>
                        <td>{item.type}</td>
                        <td>{item.size}</td>
                        <td>{item.status}</td>
                        <td>{item.current_slot_id ?? "not in yard"}</td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
}