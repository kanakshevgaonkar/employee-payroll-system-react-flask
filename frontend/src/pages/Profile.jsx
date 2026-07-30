function Profile(){
    const user = JSON.parse(localStorage.getItem("user"));

    return (
        <div className="from-card">

            <h2>My Profile</h2>

            <table className="em[ployee-table">
                <tbody>

                    <tr>
                        <th>Username</th>
                        <td>{user.username}</td>
                    </tr>

                    <tr>
                        <th>Role</th>
                        <td>{user.role}</td>
                    </tr>

                    <tr>
                        <th>Employee ID</th>
                        <td>{user.employee_id || "Not Assigned" }</td>
                    </tr>
                </tbody>
            </table>
        </div>
    );
}

export default Profile;