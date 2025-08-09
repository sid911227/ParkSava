import React, { useEffect, useState } from "react";
import { auth, db } from "../firebase";
import { doc, getDoc, setDoc } from "firebase/firestore";

function Dashboard() {
  const user = auth.currentUser;
  const [parkingNumber, setParkingNumber] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(true);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (!user) return;

    const fetchData = async () => {
      try {
        const ref = doc(db, "parkingInfo", user.uid);
        const snap = await getDoc(ref);
        if (snap.exists()) {
          const data = snap.data();
          setParkingNumber(data.parkingNumber || "");
          setDescription(data.description || "");
        }
      } catch (err) {
        console.error(err);
      }
      setLoading(false);
    };

    fetchData();
  }, [user]);

  const handleSave = async () => {
    if (!user) return;
    try {
      const ref = doc(db, "parkingInfo", user.uid);
      await setDoc(ref, {
        parkingNumber: parkingNumber.trim(),
        description: description.trim(),
      });
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    } catch (err) {
      console.error(err);
    }
  };

  const handleLogout = () => auth.signOut();

  if (loading) return <p>Loading...</p>;

  return (
    <div style={{ maxWidth: 500, margin: "auto", padding: 20 }}>
      <h2>Hello, {user.phoneNumber}</h2>
      <div style={{ marginBottom: 10 }}>
        <label>
          Parking Number:
          <input
            value={parkingNumber}
            onChange={(e) => setParkingNumber(e.target.value)}
            style={{ width: "100%", padding: 10, marginTop: 5 }}
          />
        </label>
      </div>
      <div style={{ marginBottom: 10 }}>
        <label>
          Description:
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={4}
            style={{ width: "100%", padding: 10, marginTop: 5 }}
          />
        </label>
      </div>
      <button onClick={handleSave} style={{ padding: 10, width: "100%" }}>
        Save
      </button>
      {saved && <p style={{ color: "green", textAlign: "center" }}>Saved!</p>}
      <button
        onClick={handleLogout}
        style={{ padding: 10, width: "100%", marginTop: 20 }}
      >
        Logout
      </button>
    </div>
  );
}

export default Dashboard;