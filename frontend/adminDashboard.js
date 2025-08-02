const API_URL = 'http://localhost:3000/api';

document.addEventListener('DOMContentLoaded', async () => {
  const usersTable = document.getElementById('usersTable').getElementsByTagName('tbody')[0];
  const token = localStorage.getItem('token');

  if (!token) {
    alert('Please log in as an admin.');
    window.location.href = 'login.html';
    return;
  }

  const fetchAllUsers = async () => {
    try {
      const res = await fetch(`${API_URL}/admin/users`, {
        headers: { 'x-auth-token': token },
      });

      if (!res.ok) {
        const errorData = await res.json();
        console.error('Error fetching users:', errorData);
        usersTable.innerHTML = `<tr><td colspan="5">Error loading users: ${errorData.msg || res.statusText}</td></tr>`;
        return;
      }

      const users = await res.json();
      usersTable.innerHTML = '';

      if (users.length === 0) {
        usersTable.innerHTML = '<tr><td colspan="5">No users found (excluding admin). Please register new users.</td></tr>';
        return;
      }

      users.forEach(user => {
        const row = usersTable.insertRow();
        const status = user.approved ? 'Approved' : 'Pending';
        let actions = '';

        if (user.approved) {
          actions = `<button onclick="blockUser('${user._id}')">Block</button>`;
        } else {
          actions = `
            <button onclick="approveUser('${user._id}')">Approve</button>
            <button onclick="rejectUser('${user._id}')">Reject</button>
          `;
        }

        row.innerHTML = `
          <td>${user.fullName}</td>
          <td>${user.email}</td>
          <td>${user.role}</td>
          <td>${status}</td>
          <td>${new Date(user.registrationDate).toLocaleDateString()}</td>
          <td>${actions}</td>
        `;
      });
    } catch (err) {
      console.error('Network or parsing error:', err);
      usersTable.innerHTML = `<tr><td colspan="5">Network or parsing error: ${err.message}</td></tr>`;
    }
  };

  window.approveUser = async (userId) => {
    const res = await fetch(`${API_URL}/admin/approve-user/${userId}`, {
      method: 'PUT',
      headers: { 'x-auth-token': token },
    });
    const data = await res.json();
    console.log(data);
    fetchAllUsers();
  };

  window.blockUser = async (userId) => {
    const res = await fetch(`${API_URL}/admin/block-user/${userId}`, {
      method: 'PUT',
      headers: { 'x-auth-token': token },
    });
    const data = await res.json();
    console.log(data);
    fetchAllUsers();
  };

  window.rejectUser = async (userId) => {
    const res = await fetch(`${API_URL}/admin/reject-user/${userId}`, {
      method: 'DELETE',
      headers: { 'x-auth-token': token },
    });
    const data = await res.json();
    console.log(data);
    fetchAllUsers();
  };

  fetchAllUsers();
});