import { useEffect, useState } from 'react';
import { getPosts } from './api';
import PostCard from './postcard/PostCard';
import './header/header.css';

function User() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');

  const LIMIT = 12;

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const skip = (page - 1) * LIMIT;
      const res = await getPosts(LIMIT, skip, searchQuery);
      setData(res.users);
      setTotal(res.total);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, [page, searchQuery]);

  const totalPages = Math.ceil(total / LIMIT);

  if (error) return <p>Error: {error}</p>;

  return (
    <div>
      
      {/* <div className="search-bar">
        <input
          type="text"
          placeholder="Search by name or email..."
          value={searchQuery}
          onChange={(e) => {
            setSearchQuery(e.target.value);
            setPage(1);
          }}
        />
      </div> */}

      
      <div className="post-container">
        {loading ? (
          <p>Loading...</p>
        ) : (
          data.map((user) => (
            <PostCard
              key={user.id}
              firstName={user.firstName}
              lastName={user.lastName}
              email={user.email}
              image={user.image}
            />
          ))
        )}
      </div>

      <div className="pagination">
        <button disabled={page === 1} onClick={() => setPage(page - 1)}>
          Prev
        </button>
        <span>
          Page {page} of {totalPages}
        </span>
        <button disabled={page === totalPages} onClick={() => setPage(page + 1)}>
          Next
        </button>
      </div>
    </div>
  );
}

export default User;