import React from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";

interface SubmitProps {
  onClose: () => void;
}


const validationSchema = Yup.object().shape({
  name: Yup.string()
    .required("Name is required")
    .min(2, "Name must be at least 2 characters"),
  email: Yup.string()
    .required("Email is required")
    .email("Invalid email address"),
  comment: Yup.string()
    .required("Comment is required")
    .min(10, "Comment must be at least 10 characters")

    .test(
      "no-curse-words",
      "Comment contains inappropriate language",
      (value) => {
        const curseWords = ["fuck", "bitch", "bastard"]; 
        return !curseWords.some((word) => value?.toLowerCase().includes(word));
      }
    ),

});

const Submit: React.FC<SubmitProps> = ({ onClose }) => {

  const {register,handleSubmit,formState: { errors }, } = useForm({
    resolver: yupResolver(validationSchema),
  });

  

  const onSubmit = (data: any) => {
    console.log("Form Submitted:", data);
  
  };

  return (

    <div className="fixed inset-0 flex justify-center items-center">

      <div className="bg-white p-6 rounded-lg shadow-lg w-196 h-196 flex flex-col justify-between">
        <h2 className="text-xl font-bold mb-4 text-center">
          Fill in and submit the form and we will contact you
        </h2>
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col justify-between h-full">
          <div className="flex flex-col gap-4 h-full">
            {/* Name */}
            <div className="flex flex-col">
              <label
                htmlFor="name"
                className="block text-sm font-medium text-white"
              >
                Name
              </label>
              <input
                type="text"
                id="name"
                className="mt-1 block w-full h-10 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm p-2"
                placeholder="Your Name"
                {...register("name")}
              />
              {errors.name && (
                <p className="text-red-500 text-sm">{errors.name.message}</p>
              )}
            </div>

            {/* Email */}
            <div className="flex flex-col py-8">
              <label
                htmlFor="email"
                className="block text-sm font-medium text-black"
              >
                Email
              </label>
              <input
                type="email"
                id="email"
                className="mt-1 block w-full h-10 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm p-2"
                placeholder="Your Email"
                {...register("email")}
              />
              {errors.email && (
                <p className="text-red-500 text-sm">{errors.email.message}</p>
              )}
            </div>

            {/* Comment */}
            <div className="flex flex-col h-100 py-16">
              <label
                htmlFor="comment"
                className="block text-sm font-medium text-gray-700"
              >
                Comment
              </label>
              <textarea
                id="comment"
                className="mt-1 block w-full h-full border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm p-2"
                placeholder="Your Comment"
                {...register("comment")}
              ></textarea>
              {errors.comment && (
                <p className="text-red-500 text-sm">{errors.comment.message}</p>
              )}
            </div>
          </div>

          {/* Buttons */}
          <div className="flex justify-end mt-4">
            <button
              type="button"
              onClick={onClose}
              className="mr-2 px-4 py-2 bg-gray-300 text-black rounded-md hover:bg-gray-400"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-orange-500 text-white rounded-md hover:bg-orange-600"
            >
              Submit
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Submit;