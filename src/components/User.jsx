
function User({id, name, email, username}) {
    return (
  <div style={{ border: `2px solid black` }}>
    <div>{id}</div>
    <div>{name.toUpperCase()}</div>
    <div>{email}</div>
    <div>{username}</div>
  </div>
  );
}

export default User;

//Previously:
// function User() {
//   <div key={user.id} style={{ border: 2px solid black }}>
//     <div>{user?.id}</div>
//     <div>{user?.name}</div>
//     <div>{user?.email}</div>
//     <div>{user?.username}</div>
//   </div>;
// }