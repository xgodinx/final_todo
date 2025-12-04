import { useEffect, useState } from "react";
const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#f5f5f5",
  },
  card: {
    padding: "20px 30px",
    background: "white",
    borderRadius: "10px",
    boxShadow: "0px 4px 10px rgba(0,0,0,0.1)",
  },
  text: {
    fontSize: "20px",
    color: "#333",
  },
};
export default function Home() {
  const [login, setLogin] = useState("");
  const [email, setEmail] = useState("");
  useEffect(() => {
    const savedLogin = localStorage.getItem("login");
    if (savedLogin) {
      setLogin(savedLogin);
    }
    const savedEmail = localStorage.getItem("email");
    if (savedEmail) setEmail(savedEmail);
  }, []);

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        {login || email ? (
          <div>
            <h2 style={styles.text}>
              The last registered User: <span>{login}</span>
            </h2>
            <h2 style={styles.text}>
              User's email: <span>{email}</span>
            </h2>
          </div>
        ) : (
          <h2 style={styles.text}>Nobody has registered</h2>
        )}
      </div>
    </div>
  );
}
