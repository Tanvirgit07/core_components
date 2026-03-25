// <<---------------------- simple form ---------------------->>

// "use client"
// import React, { FormEvent, useState } from "react";

// function FormComponent() {
//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");

//   const handleSubmit = (e:FormEvent<HTMLFormElement>) => {
//     e.preventDefault()
//     console.log({name , email, password});
//   }

//   return (
//     <div className="h-screen flex items-center justify-center bg-gray-100">
//       <form onSubmit={handleSubmit} className="bg-white p-8 rounded-lg shadow-md w-full max-w-sm space-y-4">
//         <h2 className="text-2xl font-semibold text-gray-700 text-center">Sign Up</h2>

//         <input
//           value={name}
//           onChange={(e) => setName(e.target.value)}
//           name="name"
//           type="text"
//           placeholder="Name"
//           className="w-full px-4 py-2 border rounded-md text-black"
//         />

//         <input
//           value={email}
//           onChange={(e) => setEmail(e.target.value)}
//           name="email"
//           type="email"
//           placeholder="Email"
//           className="w-full px-4 py-2 border rounded-md text-black"
//         />

//         <input
//           value={password}
//           onChange={(e) => setPassword(e.target.value)}
//           name="password"
//           type="password"
//           placeholder="Password"
//           className="w-full px-4 py-2 border rounded-md text-black"
//         />

//         <button
//           type="submit"
//           className="w-full bg-blue-500 text-white py-2 rounded-md hover:bg-blue-600 transition-colors"
//         >
//           Submit
//         </button>
//       </form>
//     </div>
//   );
// }

// export default FormComponent;



// <<------------------------ simple form with zod validation -------------------------->>

// "use client";
// import { zodResolver } from "@hookform/resolvers/zod";
// import React, { useState } from "react";
// import { useForm } from "react-hook-form";
// import z from "zod";

// function FormComponent() {
//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");

//   const formSubmit = (data: z.infer<typeof formSchema>) => {
//     console.log("formData", data);
//   };

//   const formSchema = z.object({
//     name: z.string().min(2, "Name must be at least 2 characters !"),
//     email: z.string().email("Invalid email address !"),
//     password: z.string().min(6, "Password must be at least 6 characters !"),
//   });

//   const {
//     register,
//     handleSubmit,
//     formState: { errors },
//   } = useForm({ resolver: zodResolver(formSchema) });

//   return (
//     <div className="h-screen flex items-center justify-center bg-gray-100">
//       <form
//         onSubmit={handleSubmit(formSubmit)}
//         className="bg-white p-8 rounded-lg shadow-md w-full max-w-sm space-y-4"
//       >
//         <h2 className="text-2xl font-semibold text-gray-700 text-center">
//           Sign Up
//         </h2>

//         <div>
//           <input
//             {...register("name")}
//             value={name}
//             onChange={(e) => setName(e.target.value)}
//             name="name"
//             type="text"
//             placeholder="Name"
//             className="w-full px-4 py-2 border rounded-md text-black"
//           />
//           {errors.name && <p>{errors?.name?.message}</p>}
//         </div>

//         <div>
//           <input
//             {...register("email")}
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//             name="email"
//             type="email"
//             placeholder="Email"
//             className="w-full px-4 py-2 border rounded-md text-black"
//           />
//           {errors.name && <p>{errors?.email?.message}</p>}
//         </div>
//         <div>
//           <input
//             {...register("password")}
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//             name="password"
//             type="password"
//             placeholder="Password"
//             className="w-full px-4 py-2 border rounded-md text-black"
//           />
//           {errors.name && <p>{errors?.password?.message}</p>}
//         </div>

//         <button
//           type="submit"
//           className="w-full bg-blue-500 text-white py-2 rounded-md hover:bg-blue-600 transition-colors"
//         >
//           Submit
//         </button>
//       </form>
//     </div>
//   );
// }

// export default FormComponent;



