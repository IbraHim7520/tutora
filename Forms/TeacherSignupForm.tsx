"use client";

import { Spinner } from "@/components/ui/spinner";
import { ISignupTutorForm } from "@/Interfaces/forms.interface";
import authClient from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { Eye, EyeOff, Camera, MapPin, Phone, GraduationCap, Briefcase, User, Mail, Lock, Sparkles } from "lucide-react";
import { uploadImage } from "@/Utils/uploadImage";

const TeacherSignupForm = () => {
  const { register, handleSubmit, reset, watch } = useForm<ISignupTutorForm>();
  const [loading, setLoading] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter();

  const watchImage = watch("image");

  // Handle Image Preview
  useEffect(() => {
    if (watchImage && (watchImage as unknown as FileList).length > 0) {
      const file = (watchImage as unknown as FileList)[0];
      const reader = new FileReader();
      reader.onloadend = () => setPreview(reader.result as string);
      reader.readAsDataURL(file);
    } else {
      setPreview(null);
    }
  }, [watchImage]);

  const onSubmit = async (data: ISignupTutorForm) => {
    setLoading(true);
    try {
      // 1. Password Match Validation
      if (data.password !== data.ConfirmPassword) {
        toast.error("Passwords do not match!");
        setLoading(false);
        return;
      }

      let imageUrl = "";
      const fileList = data.image as unknown as FileList;
      if (fileList && fileList.length > 0) {
        imageUrl = await uploadImage(fileList[0]);
      }
      const tutorSignupData = {
        name: data.name,
        email: data.email,
        password: data.password,
        image: imageUrl,
      };

      const signupResponse = await authClient.signUp.email(tutorSignupData);

      if (signupResponse.error || !signupResponse.data || !signupResponse.data.user) {
        toast.error(signupResponse.error?.message || "Failed to create account.");
        return;
      }
      const tutorProfileData = {
        userId: signupResponse.data.user.id,
        designation: data.designation,
        degree: data.degree,
        experience: data.experience,
        contact: data.contact,
        address: data.address,
      };

      const profileRes = await fetch(
        `${process.env.NEXT_PUBLIC_BACKKEND_URL}/teachers/create-tutor`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify(tutorProfileData),
        }
      );

      const response = await profileRes.json();

      if (!response.success || !profileRes.ok) {
        await authClient.deleteUser({ token: signupResponse.data.token as string });
        toast.error("Profile creation failed. Please try again.");
        return;
      }

      toast.success(response.message || "Tutor account created successfully!");
      reset();
      router.push("/login");
    } catch (error: any) {
      console.error(error);
      toast.error(error.message ||"Something went wrong. Please check your connection.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="max-w-5xl mx-auto">
      <div className="bg-white border border-slate-200 rounded-3xl p-4 md:p-6 shadow-sm flex flex-col md:flex-row gap-8">

        {/* Left Side: Profile Identity */}
        <div className="flex flex-col items-center justify-center md:border-r border-slate-100 md:pr-8 pt-4 md:pt-0">
          <div className="relative group">
            <input
              type="file"
              {...register("image")}
              accept="image/*"
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-20"
            />
            <div className="w-32 h-32 rounded-full border-4 border-slate-50 shadow-inner bg-slate-100 flex flex-col items-center justify-center overflow-hidden transition-all group-hover:border-sky-100 group-hover:bg-white relative">
              {preview ? (
                <img src={preview} alt="Preview" className="w-full h-full object-cover" />
              ) : (
                <div className="flex flex-col items-center text-slate-400 group-hover:text-sky-500">
                  <User size={40} strokeWidth={1.5} />
                  <span className="text-[10px] font-bold mt-1 uppercase tracking-widest">Add Photo</span>
                </div>
              )}
              <div className="absolute inset-0 bg-sky-600/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <Camera className="text-sky-600" size={24} />
              </div>
            </div>
            <div className="absolute bottom-1 right-1 bg-sky-600 text-white p-2 rounded-full shadow-lg border-2 border-white z-10 group-hover:scale-110 transition-transform">
              <Sparkles size={14} />
            </div>
          </div>
          <div className="mt-4 text-center">
            <h3 className="text-sm font-bold text-slate-800">Tutor Profile</h3>
            <p className="text-[11px] text-slate-400 uppercase tracking-tighter">Professional Identity</p>
          </div>
        </div>

        {/* Right Side: Data Grid */}
        <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-4">

          <InputField label="Username" icon={<User size={16} />}>
            <input {...register("name", { required: true })} placeholder="johndoe" className="form-input-styled" />
          </InputField>

          <InputField label="Email" icon={<Mail size={16} />}>
            <input type="email" {...register("email", { required: true })} placeholder="name@mail.com" className="form-input-styled" />
          </InputField>

          <InputField label="Password" icon={<Lock size={16} />}>
            <div className="relative">
              <input type={showPassword ? "text" : "password"} {...register("password", { required: true })} placeholder="••••••••" className="form-input-styled" />
              <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-2.5 text-slate-400">
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </InputField>

          <InputField label="Confirm Password" icon={<Lock size={16} />}>
            <input type="password" {...register("ConfirmPassword", { required: true })} placeholder="••••••••" className="form-input-styled" />
          </InputField>

          <InputField label="Designation" icon={<Briefcase size={16} />}>
            <select {...register("designation", { required: true })} className="form-input-styled appearance-none bg-no-repeat bg-[right_0.5rem_center]">
              <option value="">Select...</option>
              <option value="Lecturer">Lecturer</option>
              <option value="Assistant Professor">Assistant Professor</option>
              <option value="Senior Teacher">Senior Teacher</option>
              <option value="Private Tutor">Private Tutor</option>
            </select>
          </InputField>

          <InputField label="Last Degree" icon={<GraduationCap size={16} />}>
            <input {...register("degree", { required: true })} placeholder="MSc in CSE" className="form-input-styled" />
          </InputField>

          <InputField label="Experience" icon={<Sparkles size={16} />}>
            <input {...register("experience")} placeholder="e.g. 5 Years" className="form-input-styled" />
          </InputField>

          <InputField label="Contact" icon={<Phone size={16} />}>
            <input {...register("contact", { required: true })} placeholder="+8801..." className="form-input-styled" />
          </InputField>

          <InputField label="Address" icon={<MapPin size={16} />}>
            <input {...register("address", { required: true })} placeholder="Dhaka, BD" className="form-input-styled" />
          </InputField>

          <div className="sm:col-span-2 lg:col-span-4 pt-2">
            <button
              disabled={loading}
              type="submit"
              className="w-full bg-slate-900 hover:bg-sky-600 text-white font-bold py-3 px-6 rounded-2xl shadow-xl shadow-slate-200 transition-all active:scale-[0.98] disabled:opacity-70 flex justify-center items-center gap-2 group"
            >
              {loading ? <Spinner className="size-5" /> : (
                <>
                  <span>Create Tutor Account</span>
                  <Sparkles size={18} className="group-hover:rotate-12 transition-transform text-sky-400" />
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      <style jsx>{`
        .form-input-styled {
          width: 100%;
          padding: 0.625rem 0.75rem 0.625rem 2.5rem;
          border-radius: 0.85rem;
          border: 1px solid #e2e8f0;
          background-color: #f8fafc;
          font-size: 0.875rem;
          transition: all 0.2s ease;
          outline: none;
        }
        .form-input-styled:focus {
          border-color: #0ea5e9;
          background-color: #ffffff;
          box-shadow: 0 0 0 4px rgba(14, 165, 233, 0.1);
        }
      `}</style>
    </form>
  );
};

const InputField = ({ label, icon, children }: any) => (
  <div className="flex flex-col space-y-1.5">
    <label className="text-[10px] font-black text-slate-400 ml-1 uppercase tracking-[0.1em]">{label}</label>
    <div className="relative">
      <div className="absolute left-3 top-3 text-slate-400 z-10 pointer-events-none">
        {icon}
      </div>
      {children}
    </div>
  </div>
);

export default TeacherSignupForm;