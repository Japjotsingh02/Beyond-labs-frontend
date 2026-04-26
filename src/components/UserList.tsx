function UserList({ userList }) {
  return (
    <div className="user-list">
      {userList.length > 0 ? (
        userList.map((user) => (
          <div key={user.id} className="user-card">
            <h3>{user.name}</h3>
            <div>Status: <span className="status">{user.status}</span></div>
          </div>
        ))
      ) : (
        <div className="user-card">No results found.</div>
      )}
    </div>
  );
}

export default UserList;
