"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { images, icons } from "@/constant";
import { routes } from "@/constant/routes";
import { Loader2, ArrowLeft, CheckCircle2 } from "lucide-react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useMutation } from "@tanstack/react-query";
import Input from "@/components/forms/Input";
import toast from "react-hot-toast";

const SignupSchema = Yup.object().shape({
  firstName: Yup.string().trim().required("First name is required"),
  lastName: Yup.string().trim().required("Last name is required"),
  email: Yup.string().trim().email("Invalid email").required("Email is required"),
  phone_number: Yup.string()
    .trim()
    .matches(/^\+?[0-9]+$/, "Invalid phone number format")
    .min(10, "Must be at least 10 digits")
    .required("Phone number is required"),
  password: Yup.string()
    .min(6, "Password must be at least 6 characters")
    .required("Password is required"),
});

const highlights = [
  "Free for vehicle owners — pay only for bookings",
  "Verified mechanics with arrival safety codes",
  "Genuine OEM parts, inspected cars & free VIN checks",
];

function extractErrorMessage(data: unknown): string {
  if (!data || typeof data !== "object") return "Registration failed";
  const record = data as Record<string, unknown>;
  if (typeof record.message === "string" && record.message) return record.message;
  if (typeof record.detail === "string" && record.detail) return record.detail;
  for (const val of Object.values(record)) {
    if (Array.isArray(val) && typeof val[0] === "string") return val[0];
    if (typeof val === "string") return val;
  }
  return "Registration failed. Please check your details.";
}

const SignupPage = () => {
  const router = useRouter();

  const mutation = useMutation({
    mutationFn: async (values: {
      firstName: string;
      lastName: string;
      email: string;
      phone_number: string;
      password: string;
    }) => {
      const payload = {
        first_name: values.firstName.trim(),
        last_name: values.lastName.trim(),
        email: values.email.trim(),
        phone_number: values.phone_number.trim(),
        password: values.password,
        confirm_password: values.password,
        role: "primary_user",
      };

      const baseUrl = process.env.NEXT_PUBLIC_API_URL;
      const response = await fetch(`${baseUrl}/users/register/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(extractErrorMessage(data));
      }
      return data;
    },
    onSuccess: (_data, variables) => {
      localStorage.setItem("signup_email", variables.email.trim());
      router.push(routes.verifyOtp);
    },
    onError: (error: Error) => {
      toast.error(error.message || "Something went wrong. Please try again.");
    },
  });

  const formik = useFormik({
    initialValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone_number: "",
      password: "",
    },
    validationSchema: SignupSchema,
    onSubmit: (values) => {
      mutation.mutate(values);
    },
  });

  return (
    <div className="flex min-h-screen bg-white">
      {/* Left Side - Editorial Cover */}
      <div className="hidden lg:flex lg:w-[44%] relative overflow-hidden bg-[#0B0F17] flex-col justify-between p-12">
        <Image
          src={images.signup}
          alt="Oga Mechanic vehicle care"
          fill
          sizes="44vw"
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-black/35" />

        {/* Top Brand Lockup */}
        <Link href="/" className="relative z-10 inline-flex items-center gap-2.5 w-fit">
          <Image
            src={icons.logo2}
            alt="Oga Mechanic"
            width={32}
            height={40}
            className="h-8 w-auto object-contain"
            priority
          />
          <span className="text-lg font-bold tracking-tight text-white">
            Oga<span className="text-[#D30309]">Mechanic</span>
          </span>
        </Link>

        {/* Bottom Copy + Highlights */}
        <div className="relative z-10 text-white max-w-md">
          <h2 className="text-3xl xl:text-4xl font-bold mb-3 leading-tight tracking-tight">
            Trusted car care, right from your phone.
          </h2>
          <p className="text-gray-300 text-sm xl:text-base leading-relaxed mb-6">
            Create your free account to book verified mechanics, shop genuine OEM parts, and verify any VIN in seconds.
          </p>

          <ul className="space-y-2.5">
            {highlights.map((item) => (
              <li key={item} className="flex items-center gap-2.5 text-sm text-white/85">
                <CheckCircle2 className="w-4 h-4 text-red-400 shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Right Side - Clean Form */}
      <div className="w-full lg:w-[56%] flex flex-col justify-center items-center px-6 py-10 lg:px-14 relative bg-white">
        {/* Top Navigation Row */}
        <div className="w-full max-w-md flex items-center justify-between mb-8 lg:mb-10">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-gray-950 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>

          {/* Mobile Brand Mark */}
          <Link href="/" className="lg:hidden inline-flex items-center gap-2">
            <Image
              src={icons.logo2}
              alt="Oga Mechanic"
              width={26}
              height={32}
              className="h-7 w-auto object-contain"
              priority
            />
            <span className="text-base font-bold tracking-tight text-gray-950">
              Oga<span className="text-[#D30309]">Mechanic</span>
            </span>
          </Link>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="w-full max-w-md"
        >
          <div className="mb-7">
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-950 tracking-tight mb-2">
              Create your account
            </h1>
            <p className="text-gray-500 text-sm sm:text-base">
              Join Oga Mechanic today. It takes less than a minute.
            </p>
          </div>

          <form onSubmit={formik.handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                label="First name"
                id="firstName"
                type="text"
                placeholder="First name"
                autoComplete="given-name"
                {...formik.getFieldProps("firstName")}
                error={formik.errors.firstName}
                touched={formik.touched.firstName}
              />

              <Input
                label="Last name"
                id="lastName"
                type="text"
                placeholder="Last name"
                autoComplete="family-name"
                {...formik.getFieldProps("lastName")}
                error={formik.errors.lastName}
                touched={formik.touched.lastName}
              />
            </div>

            <Input
              label="Phone Number"
              id="phone_number"
              type="tel"
              placeholder="+234 800 000 0000"
              autoComplete="tel"
              {...formik.getFieldProps("phone_number")}
              error={formik.errors.phone_number}
              touched={formik.touched.phone_number}
            />

            <Input
              label="Email address"
              id="email"
              type="email"
              placeholder="name@example.com"
              autoComplete="email"
              {...formik.getFieldProps("email")}
              error={formik.errors.email}
              touched={formik.touched.email}
            />

            <div>
              <Input
                label="Password"
                id="password"
                type="password"
                placeholder="At least 6 characters"
                autoComplete="new-password"
                {...formik.getFieldProps("password")}
                error={formik.errors.password}
                touched={formik.touched.password}
              />
            </div>

            <button
              type="submit"
              disabled={mutation.isPending}
              className="w-full bg-[#D30309] hover:bg-[#b50208] cursor-pointer text-white font-semibold py-3.5 rounded-xl transition-colors shadow-sm mt-2 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {mutation.isPending ? (
                <>
                  <Loader2 className="animate-spin w-5 h-5" />
                  <span>Creating account...</span>
                </>
              ) : (
                "Create Account"
              )}
            </button>

            <p className="text-xs text-gray-500 text-center leading-relaxed pt-2">
              By creating an account, you agree to our{" "}
              <Link
                href={routes.terms}
                className="text-gray-800 font-medium hover:text-[#D30309] underline underline-offset-2"
              >
                Terms of Service
              </Link>{" "}
              and{" "}
              <Link
                href={routes.privacy}
                className="text-gray-800 font-medium hover:text-[#D30309] underline underline-offset-2"
              >
                Privacy Policy
              </Link>
              .
            </p>
          </form>
        </motion.div>
      </div>
    </div>
  );
};

export default SignupPage;