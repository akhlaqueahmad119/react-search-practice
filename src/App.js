import React from 'react';
import './style.css';

export default function App() {
  const [allData, setAllData] = React.useState([]);
  const [filteredData, setFilteredData] = React.useState([]);
  const [hasSearched, setHasSearched] = React.useState(false);
  const [data, setData] = React.useState({
    name: '',
    email: '',
  });

  // Fetch API data
  React.useEffect(() => {
    async function fetchData() {
      try {
        const response = await fetch(
          'https://jsonplaceholder.typicode.com/users'
        );
        const result = await response.json();
        setAllData(result);
      } catch (error) {
        console.log(error);
      }
    }
    fetchData();
  }, []);

  // Input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Search
  const handleSearch = (e) => {
    e.preventDefault();
    setHasSearched(true);

    const { name, email } = data;

    const filtered = allData.filter((item) => {
      return (
        item.name.toLowerCase().includes(name.toLowerCase()) &&
        item.email.toLowerCase().includes(email.toLowerCase())
      );
    });

    setFilteredData(filtered);
  };

  return (
    <div>
      <form onSubmit={handleSearch}>
        <input
          type="text"
          name="name"
          placeholder="Search by name"
          value={data.name}
          onChange={handleChange}
        />

        <input
          type="email"
          name="email"
          placeholder="Search by email"
          value={data.email}
          onChange={handleChange}
        />

        <button type="submit">Search</button>
      </form>
      <table border="1" cellPadding="8">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Username</th>
            <th>Website</th>
          </tr>
        </thead>

        <tbody>
          {/* Initial load */}
          {!hasSearched &&
            allData.map((item) => (
              <tr key={item.id}>
                <td>{item.id}</td>
                <td>{item.name}</td>
                <td>{item.email}</td>
                <td>{item.phone}</td>
                <td>{item.username}</td>
                <td>{item.website}</td>
              </tr>
            ))}

          {/* Search result */}
          {hasSearched &&
            filteredData.length > 0 &&
            filteredData.map((item) => (
              <tr key={item.id}>
                <td>{item.id}</td>
                <td>{item.name}</td>
                <td>{item.email}</td>
                <td>{item.phone}</td>
                <td>{item.username}</td>
                <td>{item.website}</td>
              </tr>
            ))}

          {/* No data */}
          {hasSearched && filteredData.length === 0 && (
            <tr>
              <td colSpan="6" style={{ textAlign: 'center' }}>
                ❌ Data not available
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
