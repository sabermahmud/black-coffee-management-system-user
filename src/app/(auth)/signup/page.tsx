
"use client";

import {
  AlertCircle,
  ArrowRight,
  Building2,
  Check,
  CheckCircle2,
  Coffee,
  Eye,
  EyeOff,
  ImagePlus,
  Loader2,
  LockKeyhole,
  Mail,
  Phone,
  ShieldCheck,
  Sparkles,
  User,
  X,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { type ChangeEvent, type FormEvent, useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import { signUp } from "@/lib/auth-client";

type SignupFormData = {
  name: string;
  email: string;
  phone: string;
  password: string;
  confirmPassword: string;
};

const initialFormData: SignupFormData = {
  name: "",
  email: "",
  phone: "",
  password: "",
  confirmPassword: "",
};

const passwordRules = [
  {
    label: "At least 8 characters",
    test: (value: string) => value.length >= 8,
  },
  {
    label: "One uppercase letter",
    test: (value: string) => /[A-Z]/.test(value),
  },
  {
    label: "One lowercase letter",
    test: (value: string) => /[a-z]/.test(value),
  },
  {
    label: "One number",
    test: (value: string) => /\d/.test(value),
  },
  {
    label: "One special character (@$!%*?&)",
    test: (value: string) => /[@$!%*?&]/.test(value),
  },
];

const MAX_IMAGE_SIZE = 5 * 1024 * 1024;

export default function SignupPage() {
  const router = useRouter();

  const [formData, setFormData] = useState<SignupFormData>(initialFormData);

  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Clean up image preview URL
  useEffect(() => {
    return () => {
      if (imagePreview) {
        URL.revokeObjectURL(imagePreview);
      }
    };
  }, [imagePreview]);

  // Password validation
  const passwordChecks = passwordRules.map((rule) => ({
    label: rule.label,
    valid: rule.test(formData.password),
  }));

  const completedRules = passwordChecks.filter((item) => item.valid).length;

  const isPasswordValid = completedRules === passwordRules.length;

  // Handle input changes
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setError("");
    setSuccess("");
  };

  // Handle profile image
  const handleImageChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (!file) return;

    setError("");

    if (!file.type.startsWith("image/")) {
      setError("Please select a valid image file.");
      e.target.value = "";
      return;
    }

    if (file.size > MAX_IMAGE_SIZE) {
      setError("Image size must be less than 5MB.");
      e.target.value = "";
      return;
    }

    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
  };

  // Remove selected image
  const handleRemoveImage = () => {
    setImageFile(null);
    setImagePreview("");

    const input = document.getElementById(
      "profileImage",
    ) as HTMLInputElement | null;

    if (input) {
      input.value = "";
    }
  };

  // Upload image to Cloudinary
  const uploadToCloudinary = async (file: File): Promise<string> => {
    const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;

    const uploadPreset = process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET;

    if (!cloudName || !uploadPreset) {
      throw new Error(
        "Cloudinary configuration is missing. Please check your environment variables.",
      );
    }

    const uploadData = new FormData();

    uploadData.append("file", file);
    uploadData.append("upload_preset", uploadPreset);
    uploadData.append("folder", "black-coffee/profiles");

    const response = await fetch(
      `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
      {
        method: "POST",
        body: uploadData,
      },
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error?.message || "Image upload failed.");
    }

    return data.secure_url;
  };

  // Handle signup
  const handleSignup = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (loading) return;

    setError("");
    setSuccess("");

    // Validate password
    if (!isPasswordValid) {
      setError("Please meet all password requirements.");
      return;
    }

    // Validate password confirmation
    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    try {
      setLoading(true);

      // Upload profile image first
      let imageUrl = "";

      if (imageFile) {
        imageUrl = await uploadToCloudinary(imageFile);
      }

      // Create account using Better Auth
      const { error: signupError } = await signUp.email({
        name: formData.name.trim(),
        email: formData.email.trim().toLowerCase(),
        phone: formData.phone.trim(),
        password: formData.password,
        image: imageUrl,
        callbackURL: "/",
      });

      if (signupError) {
        setError(signupError.message || "Signup failed. Please try again.");
        return;
      }

      setSuccess("Account created successfully! Redirecting to login...");

      setFormData(initialFormData);
      setImageFile(null);
      setImagePreview("");
      setShowPassword(false);
      setShowConfirmPassword(false);

      setTimeout(() => {
        router.push("/login");
      }, 2500);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  // Features
  const features = [
    {
      icon: ShieldCheck,
      title: "Secure Access",
      description: "Secure access for every team member.",
    },
    {
      icon: Building2,
      title: "Branch Management",
      description: "Manage multiple branches from one platform.",
    },
    {
      icon: CheckCircle2,
      title: "Centralized Control",
      description: "Keep daily business operations organized.",
    },
  ];

  return (
    <main className="min-h-screen bg-[#F5F2EC] px-4 py-8 sm:px-6 lg:flex lg:items-center lg:py-12">
      <div className="mx-auto grid w-full max-w-6xl overflow-hidden rounded-3xl border border-[#E8E1D7] bg-white shadow-[0_25px_80px_-30px_rgba(65,47,25,0.18)] lg:grid-cols-2">
        {/* Branding Section */}
        <section className="relative flex flex-col justify-between overflow-hidden bg-[#F0EAE0] p-7 sm:p-10 lg:p-12">
          <div className="pointer-events-none absolute -right-28 -top-28 h-80 w-80 rounded-full border border-[#B78B52]/15" />

          <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full border border-[#B78B52]/15" />

          <div className="pointer-events-none absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-[#B78B52]/10 blur-3xl" />

          <div className="relative z-10">
            <Link
              href="/"
              className="inline-flex items-center"
              aria-label="Black Coffee home"
            >
              <Image
                src="/logo.png"
                alt="Black Coffee"
                width={320}
                height={100}
                priority
                className="h-auto w-56 object-contain object-left"
              />
            </Link>

            <div className="mt-16 lg:mt-24">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#B78B52]/25 bg-white/70 px-4 py-2">
                <Sparkles className="h-4 w-4 text-[#98703F]" />

                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#98703F]">
                  Welcome Aboard
                </span>
              </div>

              <h2 className="mt-7 text-4xl font-bold leading-[1.15] tracking-tight text-[#25231F] sm:text-5xl">
                Manage Your
                <br />
                Business With
                <br />
                <span className="text-[#98703F]">Confidence.</span>
              </h2>

              <p className="mt-6 max-w-sm text-sm leading-7 text-[#777064] sm:text-base">
                A smarter way to manage branches, products, inventory, and daily
                operations from one centralized platform.
              </p>
            </div>

            <div className="mt-10 flex items-center gap-3">
              <div className="h-px w-12 bg-[#B78B52]" />
              <Coffee className="h-4 w-4 text-[#98703F]" />
              <div className="h-px w-12 bg-[#B78B52]" />
            </div>
          </div>

          {/* Features */}
          <div className="relative z-10 mt-14 space-y-7">
            {features.map((item) => (
              <div key={item.title} className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#E3D8C8] bg-white/80 shadow-sm">
                  <item.icon className="h-5 w-5 text-[#98703F]" />
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-[#302B24]">
                    {item.title}
                  </h3>

                  <p className="mt-1 text-xs leading-5 text-[#81796D]">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}

            <div className="border-t border-[#DCD2C4] pt-6">
              <p className="text-xs text-[#918879]">
                © 2026 Black Coffee. All rights reserved.
              </p>
            </div>
          </div>
        </section>

        {/* Signup Form */}
        <section className="p-6 sm:p-10 lg:p-12">
          <Card className="border-0 p-4 shadow-none">
            <CardHeader className="px-0 pb-7">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#F2E9DC]">
                <User className="h-6 w-6 text-[#98703F]" />
              </div>

              <CardTitle className="text-3xl font-bold tracking-tight text-[#25231F]">
                Create Account
              </CardTitle>

              <CardDescription className="mt-2 leading-6 text-[#898276]">
                Enter your details to create your Black Coffee management system
                account.
              </CardDescription>
            </CardHeader>

            <CardContent className="px-0">
              <form onSubmit={handleSignup} className="space-y-5">
                {/* Profile Image */}
                <div className="space-y-3">
                  <Label htmlFor="profileImage" className="text-[#403B33]">
                    Profile Image
                    <span className="ml-1 text-xs text-[#A49A8C]">
                      (Required)
                    </span>
                  </Label>

                  <div className="flex items-center gap-4">
                    <div className="relative flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-dashed border-[#D7CBB9] bg-[#FDFCFB]">
                      {imagePreview ? (
                        <Image
                          src={imagePreview}
                          alt="Profile preview"
                          width={80}
                          height={80}
                          unoptimized
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <User className="h-8 w-8 text-[#B4ADA3]" />
                      )}

                      {imagePreview && (
                        <button
                          type="button"
                          onClick={handleRemoveImage}
                          className="absolute right-1 top-1 flex h-6 w-6 items-center justify-center rounded-full bg-black/70 text-white transition hover:bg-red-600"
                          aria-label="Remove profile image"
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>

                    <div className="min-w-0 flex-1">
                      <label
                        htmlFor="profileImage"
                        className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-lg border border-[#E8E1D7] bg-white px-4 text-sm font-medium text-[#403B33] transition hover:border-[#B78B52] hover:bg-[#FDFCFB]"
                      >
                        <ImagePlus className="h-4 w-4 text-[#98703F]" />
                        Choose Image
                      </label>

                      <Input
                        id="profileImage"
                        type="file"
                        accept="image/*"
                        required
                        onChange={handleImageChange}
                        disabled={loading}
                        className="hidden"
                      />

                      <p className="mt-2 text-xs leading-5 text-[#999083]">
                        JPG, PNG or WebP. Maximum 5MB.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Full Name */}
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-[#403B33]">
                    Full Name
                  </Label>

                  <div className="relative">
                    <User className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#A49A8C]" />

                    <Input
                      id="name"
                      name="name"
                      placeholder="Enter your full name"
                      value={formData.name}
                      onChange={handleChange}
                      className="h-12 rounded-xl border-[#E8E1D7] bg-[#FDFCFB] pl-10 text-[#302B24] placeholder:text-[#B4ADA3] focus-visible:border-[#B78B52] focus-visible:ring-[#B78B52]/20"
                      autoComplete="name"
                      disabled={loading}
                      required
                    />
                  </div>
                </div>

                {/* Email & Phone */}
                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-[#403B33]">
                      Email Address
                    </Label>

                    <div className="relative">
                      <Mail className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#A49A8C]" />

                      <Input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="name@example.com"
                        value={formData.email}
                        onChange={handleChange}
                        className="h-12 rounded-xl border-[#E8E1D7] bg-[#FDFCFB] pl-10 text-[#302B24] placeholder:text-[#B4ADA3] focus-visible:border-[#B78B52] focus-visible:ring-[#B78B52]/20"
                        autoComplete="email"
                        disabled={loading}
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone" className="text-[#403B33]">
                      Phone Number
                      <span className="ml-1 text-xs text-[#A49A8C]">
                        (Optional)
                      </span>
                    </Label>

                    <div className="relative">
                      <Phone className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#A49A8C]" />

                      <Input
                        id="phone"
                        name="phone"
                        type="tel"
                        placeholder="+966 5X XXX XXXX"
                        value={formData.phone}
                        onChange={handleChange}
                        className="h-12 rounded-xl border-[#E8E1D7] bg-[#FDFCFB] pl-10 text-[#302B24] placeholder:text-[#B4ADA3] focus-visible:border-[#B78B52] focus-visible:ring-[#B78B52]/20"
                        autoComplete="tel"
                        disabled={loading}
                      />
                    </div>
                  </div>
                </div>

                {/* Password */}
                <div className="space-y-3">
                  <Label htmlFor="password" className="text-[#403B33]">
                    Password
                  </Label>

                  <div className="relative">
                    <LockKeyhole className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#A49A8C]" />

                    <Input
                      id="password"
                      name="password"
                      type={showPassword ? "text" : "password"}
                      placeholder="Create a strong password"
                      value={formData.password}
                      onChange={handleChange}
                      className="h-12 rounded-xl border-[#E8E1D7] bg-[#FDFCFB] pl-10 pr-12 text-[#302B24] placeholder:text-[#B4ADA3] focus-visible:border-[#B78B52] focus-visible:ring-[#B78B52]/20"
                      autoComplete="new-password"
                      disabled={loading}
                      required
                    />

                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#A49A8C] transition-colors hover:text-[#98703F]"
                      aria-label={
                        showPassword ? "Hide password" : "Show password"
                      }
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </button>
                  </div>

                  {/* Password Strength */}
                  <div className="space-y-2 pt-1">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-medium text-[#898276]">
                        Password strength
                      </span>

                      <span className="text-xs font-semibold text-[#98703F]">
                        {completedRules}/5 completed
                      </span>
                    </div>

                    <div
                      className="flex gap-1.5"
                      role="progressbar"
                      aria-label="Password requirements completed"
                      aria-valuemin={0}
                      aria-valuemax={5}
                      aria-valuenow={completedRules}
                    >
                      {passwordChecks.map((item) => (
                        <div
                          key={item.label}
                          className={`h-1.5 flex-1 rounded-full transition-colors ${
                            item.valid ? "bg-[#6B9872]" : "bg-[#EAE5DC]"
                          }`}
                        />
                      ))}
                    </div>

                    <div className="grid grid-cols-1 gap-2 pt-2 sm:grid-cols-2">
                      {passwordChecks.map((item) => (
                        <div
                          key={item.label}
                          className={`flex items-center gap-2 text-xs ${
                            item.valid ? "text-[#58805E]" : "text-[#A49A8C]"
                          }`}
                        >
                          {item.valid ? (
                            <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                          ) : (
                            <div className="h-3.5 w-3.5 shrink-0 rounded-full border border-[#D7CFC2]" />
                          )}

                          {item.label}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Confirm Password */}
                <div className="space-y-2">
                  <Label htmlFor="confirmPassword" className="text-[#403B33]">
                    Confirm Password
                  </Label>

                  <div className="relative">
                    <LockKeyhole className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#A49A8C]" />

                    <Input
                      id="confirmPassword"
                      name="confirmPassword"
                      type={showConfirmPassword ? "text" : "password"}
                      placeholder="Confirm your password"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      className="h-12 rounded-xl border-[#E8E1D7] bg-[#FDFCFB] pl-10 pr-12 text-[#302B24] placeholder:text-[#B4ADA3] focus-visible:border-[#B78B52] focus-visible:ring-[#B78B52]/20"
                      autoComplete="new-password"
                      disabled={loading}
                      required
                    />

                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword((prev) => !prev)}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#A49A8C] transition-colors hover:text-[#98703F]"
                      aria-label={
                        showConfirmPassword ? "Hide password" : "Show password"
                      }
                    >
                      {showConfirmPassword ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </button>
                  </div>

                  {formData.confirmPassword.length > 0 && (
                    <p
                      className={`flex items-center gap-1.5 text-xs ${
                        formData.password === formData.confirmPassword
                          ? "text-[#58805E]"
                          : "text-red-500"
                      }`}
                    >
                      {formData.password === formData.confirmPassword ? (
                        <Check className="h-3.5 w-3.5" />
                      ) : (
                        <AlertCircle className="h-3.5 w-3.5" />
                      )}

                      {formData.password === formData.confirmPassword
                        ? "Passwords match"
                        : "Passwords do not match"}
                    </p>
                  )}
                </div>

                {/* Error */}
                {error && (
                  <div
                    role="alert"
                    className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-600"
                  >
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>{error}</span>
                  </div>
                )}

                {/* Success */}
                {success && (
                  <output className="flex items-start gap-2 rounded-xl border border-green-200 bg-green-50 p-3 text-sm text-green-700">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>{success}</span>
                  </output>
                )}

                {/* Submit */}
                <Button
                  type="submit"
                  disabled={loading || !!success}
                  className="h-12 w-full rounded-xl bg-[#25231F] font-semibold text-white shadow-sm transition-all hover:bg-[#98703F] hover:shadow-md disabled:opacity-60"
                >
                  {loading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Submitting Request...
                    </>
                  ) : success ? (
                    <>
                      Request Submitted
                      <CheckCircle2 className="ml-2 h-4 w-4" />
                    </>
                  ) : (
                    <>
                      Submit Registration
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </>
                  )}
                </Button>

                {/* Login */}
                <p className="pt-2 text-center text-sm text-[#898276]">
                  Already have an account?{" "}
                  <Link
                    href="/login"
                    className="font-semibold text-[#98703F] transition-colors hover:text-[#B78B52] hover:underline"
                  >
                    Sign In
                  </Link>
                </p>
              </form>
            </CardContent>
          </Card>
        </section>
      </div>
    </main>
  );
}
