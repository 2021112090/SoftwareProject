function UserList({ users }) {
  return (
    <section style={styles.box}>
      <h2>Users</h2>

      {users.map((user) => (
        <div key={user.userId} style={styles.userItem}>
          <strong>{user.userId}</strong>
          <span>{user.email}</span>
        </div>
      ))}
    </section>
  );
}

const styles = {
  box: {
    background: "white",
    padding: "20px",
    borderRadius: "10px",
    border: "1px solid #ddd",
  },
  userItem: {
    padding: "12px 0",
    borderBottom: "1px solid #eee",
    display: "flex",
    flexDirection: "column",
    gap: "4px",
  },
};

export default UserList;