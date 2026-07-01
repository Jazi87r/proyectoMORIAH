export const renderAuth = (req, res) => {
    res.render("auth");
    console.log("Rendered auth pageJAJJAJAJAJAJJAJJAJAJAJAJAJ");
};

export const handleLogin = (req, res) => {
  const { username, password } = req.body;

  // Replace with real authentication logic later
  if (username === "admin" && password === "1234") {
    res.render("crud");
  } else {
    res.render("auth", { error: "Invalid credentials" });
  }
};






