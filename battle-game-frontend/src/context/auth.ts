// import {authServiceURL} from '@/utils';

// type SuccessResponse = {message: string;};

// const login = async(formData):Promise<SuccessResponse> => {
//   const res = await fetch(`${authServiceURL}/login`, {
//     method: 'POST',
//     headers: {
//       'Content-Type': 'application/json',
//     },
//     credentials:'include'
//     body: JSON.stringify(formData_LoginData)
//   });

//   if(!res.ok) {
//     throw new Error('Login failed');
//   };
//   const data = await res.json() as SuccessResponse;
//     return data;
// };

// const me = async():Promise<User> => {
//   const res = await fetch(`${authServiceURL}/me`, {

//     credentials:'include'

//   });

//   if(!res.ok) {
//     throw new Error('Login failed');
//   };
//   const {user}= {await res.json() as SuccessResponse & {user:User}};
//     return user;
// };

// const logout = async():Promise<SuccessRes> => {
//   const res = await fetch(`${authServiceURL}/logout`, {

//    method: 'DELETE',

//   });

//   if(!res.ok) {
//     throw new Error('Login failed');
//   };
//   const data= {await res.json() as SuccessResponse };
//     return user;
// };

// export {login,me,logout}
