// import React from 'react';
// import useApi from "../components/Utils/api";
// import toast from "react-hot-toast";
// import { setLoggedIn, setUser, setToken, useMaterialUIController } from "../context";
// import { useNavigate } from "react-router-dom";

// function login(form) {
//     const api = useApi();
//     const [dispatch] = useMaterialUIController();
//     const navigate = useNavigate();


//     form.preventDefault();
//     const data = {
//         username: form.target.username.value,
//         password: form.target.password.value
//     }
//     api.post('auth/admin/authenticate', data)
//         .then(response => {
//             if(response.data.token) {
//                 toast.success("Welcome "+response.data.user.firstName);
//                 setLoggedIn(dispatch, true);
//                 setUser(dispatch, response.data.user);
//                 setToken(dispatch, response.data.token);
//                 navigate("/dashboard");
               
//             }
//         })
//         .catch(error => {
//             const response = error.response;
//             if(response) toast.error(response.data.message);
//         });
//     return <></>;
// }
// export {login};