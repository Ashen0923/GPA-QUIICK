function decodeJwt(token) {
  const base64Url = token.split('.')[1];
  const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
  const jsonPayload = decodeURIComponent(
    atob(base64).split('').map(c =>
      '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2)
    ).join('')
  );
  return JSON.parse(jsonPayload);
}

function getInitials(name) {
  const parts = name.trim().split(" ");
  return parts[0][0] + (parts[1]?.[0] || "");
}

function handleGoogleLogin(response) {
  try {
    const token = response.credential;
    const payload = decodeJwt(token);

    const user = {
      name: payload.name,
      email: payload.email,
      initials: getInitials(payload.name),
      token: token,
    };

    sessionStorage.setItem("user", JSON.stringify(user));
    console.log("✅ User logged in");
    window.location.href = "index.html";
  } catch (err) {
    console.error("❌ Login failed:", err);
    alert("Login failed. Please try again.");
  }
}
