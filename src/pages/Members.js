import React, { useState, useEffect } from "react";
import axios from "axios";

function Members() {
  const [members, setMembers] = useState([]);
  const [newMember, setNewMember] = useState({ email: "", f_name: "", l_name: "", join_year: "" });

  useEffect(() => {
    fetchMembers();
  }, []);

  const fetchMembers = async () => {
    const res = await axios.get("http://localhost:5000/members");
    setMembers(res.data);
  };

  const addMember = async () => {
    await axios.post("http://localhost:5000/members", newMember);
    setNewMember({ email: "", f_name: "", l_name: "", join_year: "" });
    fetchMembers();
  };

  const deleteMember = async (id) => {
    await axios.delete(`http://localhost:5000/members/${id}`);
    fetchMembers();
  };

  return (
    <div>
      <h2>👤 Members</h2>
      <table>
        <thead><tr><th>ID</th><th>Email</th><th>First</th><th>Last</th><th>Year</th><th>Action</th></tr></thead>
        <tbody>
          {members.map((m) => (
            <tr key={m.MEM_ID}>
              <td>{m.MEM_ID}</td><td>{m.EMAIL}</td><td>{m.F_NAME}</td><td>{m.L_NAME}</td><td>{m.JOIN_YEAR}</td>
              <td><button className="button" onClick={() => deleteMember(m.MEM_ID)}>🗑️ Delete</button></td>
            </tr>
          ))}
        </tbody>
      </table>

      <h3>Add Member</h3>
      <input placeholder="Email" value={newMember.email} onChange={(e) => setNewMember({...newMember, email: e.target.value})}/>
      <input placeholder="First Name" value={newMember.f_name} onChange={(e) => setNewMember({...newMember, f_name: e.target.value})}/>
      <input placeholder="Last Name" value={newMember.l_name} onChange={(e) => setNewMember({...newMember, l_name: e.target.value})}/>
      <input placeholder="Join Year" value={newMember.join_year} onChange={(e) => setNewMember({...newMember, join_year: e.target.value})}/>
      <button className="button" onClick={addMember}>➕ Add</button>
    </div>
  );
}

export default Members;
