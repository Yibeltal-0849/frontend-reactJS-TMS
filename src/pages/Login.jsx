import API from "../api";

const Login = async () => {
   alert("API RESPONSE RECEIVED");
  const res = await API.post("auth/login/", {
    
    username: "hp",
    password: "1234",
  });

  debugger; // ✅ inspect res, res.data, tokens
 alert("API RESPONSE RECEIVED");
  localStorage.setItem("access", res.data.access);
  localStorage.setItem("refresh", res.data.refresh);
};

export default Login;
