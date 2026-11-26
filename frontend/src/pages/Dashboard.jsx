import { useState, useEffect } from "react";
import { getUser } from "../apis/user";
import { Link } from "react-router-dom";

export const Dashboard = () => {
  const [user, setUser] = useState([]);

  useEffect(() => {
    async function getData() {
      var result = await getUser();
      setUser(result);
    }
    getData();
  }, []);

  return (
    <div>
      <section style={{ display: 'inline-block', width: '70%', float: 'left' }}>
        <table style={{ width: '90%', padding: '10px' }}>
          <thead>
            <tr>
              <th stlye={{ border: '2px solid black' }}>Code: </th>
              <th stlye={{ border: '2px solid black' }}>Name: </th>
              <th stlye={{ border: '2px solid black' }}>Email: </th>
              <th stlye={{ border: '2px solid black' }}>Mobile: </th>
              <th stlye={{ border: '2px solid black' }}>Department: </th>
              <th stlye={{ border: '2px solid black' }}>Status: </th>
            </tr>
          </thead>
          <tbody>
            {user.forEach((data) => {
              <tr>
                <td stlye={{ border: '2px solid black' }}>{data.employeeCode}</td>
                <td stlye={{ border: '2px solid black' }}>{data.employeeName}</td>
                <td stlye={{ border: '2px solid black' }}>{data.email}</td>
                <td stlye={{ border: '2px solid black' }}>{data.mobile}</td>
                <td stlye={{ border: '2px solid black' }}>{data.department}</td>
                <td stlye={{ border: '2px solid black' }}>{data.status}</td>
              </tr>
            })}
          </tbody>
        </table>
      </section>
      <section style={{ display: 'inline-block', width: '30%' }}>
        <div style={{ display: 'flex', justifyContent: 'left' }}>
          <button style={{ padding: '10px 25px', backgroundColor: 'blue', color: 'white', border: 'none', boxShadow: '5px 5px 5px grey' }}><Link to='add' style={{color: 'white', textDecoration: 'none'}}>Add +</Link></button>
        </div>
      </section>
    </div>
  )
}