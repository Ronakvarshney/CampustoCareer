"use client";
import React, { useActionState } from "react";
import { Register } from "../../../../actions/register_action";
import { toast } from "sonner";

export default function RegisterPage() {
  const [state, formAction, isPending] = useActionState (
    async (prevState, formData) => {
      return Register(formData);
    }
  );
  if(state?.success){
    toast.success(<div className="bg-green-800 font-bold text-xs">Student Register</div>)
  }


  return (
    <div className="min-h-screen bg-[rgb(17,33,33)] flex gap-10 items-center justify-center ">
      
      <div className=" shadow-lg rounded-xl p-8 w-full max-w-md bg-gray-950">
        <h2 className="text-2xl font-bold text-center mb-6 text-orange-400">
          Create Your Account
        </h2>
        <form action={formAction} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-yellow-600">
              Name
            </label>
            <input
              type="text"
              name="name"
              placeholder="Enter your name"
              className="mt-1 w-full px-4 text-white py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
             {state?.errors?.properties?.name?.errors && (
              <p className="text-red-500 text-xs mt-1">
                {state.errors.properties.name.errors}
              </p>
            )}
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-yellow-600">
              Email
            </label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              className="mt-1 w-full px-4 text-white py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            {state?.errors?.properties?.email?.errors && (
              <p className="text-red-500 text-xs mt-1">
                {state.errors.properties.email.errors}
              </p>
            )}

          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-medium text-yellow-600">
              Password
            </label>
            <input
              type="password"
              name="password"
              placeholder="Enter your password"
              className="mt-1 w-full px-4 text-white py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            {state?.errors?.properties?.password?.errors && (
              <p className="text-red-500 text-xs mt-1">
                {state.errors.properties.password.errors}
              </p>
            )}
          </div>

          {/* Confirm Password */}
          <div>
            <label className="block text-sm font-medium text-yellow-600">
              Confirm Password
            </label>
            <input
              type="password"
              name="confirmpassword"
              placeholder="Re-enter your password"
              className="mt-1 w-full px-4 text-white py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
             {state?.errors?.properties?.confirmpassword?.errors && (
              <p className="text-red-500 text-xs mt-1">
                {state.errors.properties.confirmpassword.errors}
              </p>
            )}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isPending}
            className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition disabled:opacity-50"
          >
            {isPending ? "Creating Account..." : "Register"}
          </button>
        </form>

        {/* Already have an account */}
        <p className="text-center text-sm text-green-600 mt-4">
          Already have an account?{" "}
          <a href="/login" className="text-blue-600 hover:underline">
            Login here
          </a>
        </p>
      </div>
      
    </div>
  );
}
