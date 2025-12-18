import { useContext, useState } from "react";
import { AuthContext } from "../../context/AuthContext";
import { loanData } from "../../data/loans";
import DarkModeToggle from "../DarkModeToggle";
import { debounce } from "../../utils/debounce";
import { toast } from "react-toastify";

export default function Dashboard() {
  const { user, logout } = useContext(AuthContext);
  const [data, setData] = useState(loanData);
  const [page, setPage] = useState(1);
  const perPage = 3;

  const handleSearch = debounce((value) => {
    setData(
      loanData.filter((l) =>
        l.customerName.toLowerCase().includes(value.toLowerCase())
      )
    );
    setPage(1);
  });

  const handleLogout = () => {
    logout();
    toast.success("Logout successful");
  };

  const paginated = data.slice((page - 1) * perPage, page * perPage);

  return (
    <div className="dashboard">
      <div className="topbar">
        <h3>Welcome, {user.name}</h3>
        <DarkModeToggle />
        <button onClick={handleLogout}>Logout</button>
      </div>

      <input
        placeholder="Search Customer"
        onChange={(e) => handleSearch(e.target.value)}
      />

      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Amount</th>
            <th>Date</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {paginated.map((l) => (
            <tr key={l.id}>
              <td>{l.customerName}</td>
              <td>{l.amount}</td>
              <td>{l.applicationDate}</td>
              <td>{l.status}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="pagination">
        <button disabled={page === 1} onClick={() => setPage(page - 1)}>
          Prev
        </button>
        <span>{page}</span>
        <button
          disabled={page * perPage >= data.length}
          onClick={() => setPage(page + 1)}
        >
          Next
        </button>
      </div>
    </div>
  );
}
