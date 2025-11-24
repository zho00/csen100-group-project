import React, { useState, useEffect } from "react";
import type { Interest } from "./data";
import { initialData } from "./data";


const Admin: React.FC = () => {
  const [data, setData] = useState<Interest[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:4000/data")
      .then(res => res.json())
      .then(d => { 
        setData(d); 
        setLoading(false);
      });
  }, []);

  // Input states
  const [newInterestName, setNewInterestName] = useState("");
  const [newClubName, setNewClubName] = useState("");
  const [newEventName, setNewEventName] = useState("");
  const [newEventDate, setNewEventDate] = useState("");
  const [selectedInterestId, setSelectedInterestId] = useState<number | null>(null);
  const [selectedClubId, setSelectedClubId] = useState<number | null>(null);

  // Add a new interest
  const addInterest = () => {
    if (!newInterestName) return;
    const newInterest: Interest = { id: Date.now(), name: newInterestName, clubs: [] };
    setData([...data, newInterest]);
    setNewInterestName("");
  };

  // Add a new club
  const addClub = () => {
    if (selectedInterestId === null || !newClubName) return;
    setData(
      data.map((interest) =>
        interest.id === selectedInterestId
          ? {
              ...interest,
              clubs: [...interest.clubs, { id: Date.now(), name: newClubName, events: [] }],
            }
          : interest
      )
    );
    setNewClubName("");
  };

  // Add a new event
  const addEvent = () => {
    if (selectedInterestId === null || selectedClubId === null || !newEventName || !newEventDate) return;

    setData(
      data.map((interest) =>
        interest.id === selectedInterestId
          ? {
              ...interest,
              clubs: interest.clubs.map((club) =>
                club.id === selectedClubId
                  ? {
                      ...club,
                      events: [...club.events, { id: Date.now(), name: newEventName, date: newEventDate }],
                    }
                  : club
              ),
            }
          : interest
      )
    );

    setNewEventName("");
    setNewEventDate("");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Interests</h1>

      {/* Render interests → clubs → events */}
      {data.map((interest) => (
        <div key={interest.id} style={{ marginBottom: "20px" }}>
          <h2>{interest.name}</h2>
          <ul>
            {interest.clubs.map((club) => (
              <li key={club.id}>
                <strong>{club.name}</strong>
                <ul>
                  {club.events.map((event) => (
                    <li key={event.id}>
                      {event.name} - {event.date}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      ))}

      <hr style={{ margin: "20px 0" }} />

      {/* Add Interest */}
      <div style={{ marginBottom: "15px" }}>
        <input
          type="text"
          placeholder="New Interest Name"
          value={newInterestName}
          onChange={(e) => setNewInterestName(e.target.value)}
        />
        <button onClick={addInterest} style={{ marginLeft: "10px" }}>
          Add Interest
        </button>
      </div>

      {/* Add Club */}
      <div style={{ marginBottom: "15px" }}>
        <select
          value={selectedInterestId ?? ""}
          onChange={(e) => setSelectedInterestId(Number(e.target.value))}
        >
          <option value="">Select Interest</option>
          {data.map((interest) => (
            <option key={interest.id} value={interest.id}>
              {interest.name}
            </option>
          ))}
        </select>
        <input
          type="text"
          placeholder="New Club Name"
          value={newClubName}
          onChange={(e) => setNewClubName(e.target.value)}
          style={{ marginLeft: "10px" }}
        />
        <button onClick={addClub} style={{ marginLeft: "10px" }}>
          Add Club
        </button>
      </div>

      {/* Add Event */}
      <div>
        <select
          value={selectedInterestId ?? ""}
          onChange={(e) => setSelectedInterestId(Number(e.target.value))}
        >
          <option value="">Select Interest</option>
          {data.map((interest) => (
            <option key={interest.id} value={interest.id}>
              {interest.name}
            </option>
          ))}
        </select>

        <select
          value={selectedClubId ?? ""}
          onChange={(e) => setSelectedClubId(Number(e.target.value))}
          style={{ marginLeft: "10px" }}
        >
          <option value="">Select Club</option>
          {selectedInterestId &&
            data
              .find((i) => i.id === selectedInterestId)
              ?.clubs.map((club) => (
                <option key={club.id} value={club.id}>
                  {club.name}
                </option>
              ))}
        </select>

        <input
          type="text"
          placeholder="Event Name"
          value={newEventName}
          onChange={(e) => setNewEventName(e.target.value)}
          style={{ marginLeft: "10px" }}
        />
        <input
          type="date"
          value={newEventDate}
          onChange={(e) => setNewEventDate(e.target.value)}
          style={{ marginLeft: "10px" }}
        />
        <button onClick={addEvent} style={{ marginLeft: "10px" }}>
          Add Event
        </button>
      </div>
    </div>
  );
};

export default Admin;


// server

// import React, { useState, useEffect } from "react";

// interface Event { id: number; name: string; date: string; }
// interface Club { id: number; name: string; events: Event[]; }
// interface Interest { id: number; name: string; clubs: Club[]; }

// const Admin: React.FC = () => {
//   const [data, setData] = useState<Interest[]>([]);
//   const [loading, setLoading] = useState(true);

//   // Input states
//   const [newInterestName, setNewInterestName] = useState("");
//   const [newClubName, setNewClubName] = useState("");
//   const [newEventName, setNewEventName] = useState("");
//   const [newEventDate, setNewEventDate] = useState("");
//   const [selectedInterestId, setSelectedInterestId] = useState<number | null>(null);
//   const [selectedClubId, setSelectedClubId] = useState<number | null>(null);

//   // Fetch data on load
//   useEffect(() => {
//     fetch("http://localhost:4000/data")
//       .then(res => res.json())
//       .then(d => { setData(d); setLoading(false); });
//   }, []);

//   // Save to server
//   const saveData = (newData: Interest[]) => {
//     setData(newData);
//     fetch("http://localhost:4000/data", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify(newData),
//     });
//   };

//   const addInterest = () => {
//     if (!newInterestName) return;
//     const newInterest: Interest = { id: Date.now(), name: newInterestName, clubs: [] };
//     saveData([...data, newInterest]);
//     setNewInterestName("");
//   };

//   const addClub = () => {
//     if (selectedInterestId === null || !newClubName) return;
//     const newData = data.map(i =>
//       i.id === selectedInterestId
//         ? { ...i, clubs: [...i.clubs, { id: Date.now(), name: newClubName, events: [] }] }
//         : i
//     );
//     saveData(newData);
//     setNewClubName("");
//   };

//   const addEvent = () => {
//     if (selectedInterestId === null || selectedClubId === null || !newEventName || !newEventDate) return;
//     const newData = data.map(i =>
//       i.id === selectedInterestId
//         ? {
//             ...i,
//             clubs: i.clubs.map(c =>
//               c.id === selectedClubId
//                 ? { ...c, events: [...c.events, { id: Date.now(), name: newEventName, date: newEventDate }] }
//                 : c
//             )
//           }
//         : i
//     );
//     saveData(newData);
//     setNewEventName(""); setNewEventDate("");
//   };

//   if (loading) return <p>Loading...</p>;

//   return (
//     <div style={{ padding: 20 }}>
//       <h1>Admin Panel</h1>
//       {data.map(i => (
//         <div key={i.id}>
//           <h2>{i.name}</h2>
//           <ul>
//             {i.clubs.map(c => (
//               <li key={c.id}><strong>{c.name}</strong>
//                 <ul>{c.events.map(e => <li key={e.id}>{e.name} - {e.date}</li>)}</ul>
//               </li>
//             ))}
//           </ul>
//         </div>
//       ))}

//       <hr />

//       <div>
//         <input value={newInterestName} onChange={e => setNewInterestName(e.target.value)} placeholder="New Interest" />
//         <button onClick={addInterest}>Add Interest</button>
//       </div>

//       <div>
//         <select value={selectedInterestId ?? ""} onChange={e => setSelectedInterestId(Number(e.target.value))}>
//           <option value="">Select Interest</option>
//           {data.map(i => <option key={i.id} value={i.id}>{i.name}</option>)}
//         </select>
//         <input value={newClubName} onChange={e => setNewClubName(e.target.value)} placeholder="New Club" />
//         <button onClick={addClub}>Add Club</button>
//       </div>

//       <div>
//         <select value={selectedInterestId ?? ""} onChange={e => setSelectedInterestId(Number(e.target.value))}>
//           <option value="">Select Interest</option>
//           {data.map(i => <option key={i.id} value={i.id}>{i.name}</option>)}
//         </select>
//         <select value={selectedClubId ?? ""} onChange={e => setSelectedClubId(Number(e.target.value))}>
//           <option value="">Select Club</option>
//           {selectedInterestId && data.find(i => i.id === selectedInterestId)?.clubs.map(c => (
//             <option key={c.id} value={c.id}>{c.name}</option>
//           ))}
//         </select>
//         <input value={newEventName} onChange={e => setNewEventName(e.target.value)} placeholder="Event Name" />
//         <input type="date" value={newEventDate} onChange={e => setNewEventDate(e.target.value)} />
//         <button onClick={addEvent}>Add Event</button>
//       </div>
//     </div>
//   );
// };

// export default Admin;
