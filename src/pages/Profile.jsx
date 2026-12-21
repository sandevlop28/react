function Profile() {
  const user = {
    name: 'Arun Kumar',
    email: 'arun@example.com',
    location: 'Chennai',
  };

  return (
    <main className="app">
      <div className="profile-card">
        <div className="profile-avatar">👤</div>

        <h1>My Profile</h1>

        <p>
          <strong>Name:</strong> {user.name}
        </p>
hg8y7
        <p>
          <strong>Email:</strong> {user.email}
        </p>

        <p>
          <strong>Location:</strong> {user.location}
        </p>
      </div>
    </main>
  );
}

export default Profile;