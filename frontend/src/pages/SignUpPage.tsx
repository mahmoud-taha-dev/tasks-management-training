import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { Check } from 'lucide-react';
<<<<<<< Updated upstream
import { signUpSchema, type SignUpFormValues, DEPARTMENTS } from '../lib/validations/auth';
=======
import { signUpSchema, type SignUpFormValues } from '../lib/validations/auth';
>>>>>>> Stashed changes
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { supabase } from '../lib/supabase';
<<<<<<< Updated upstream
import { Logo } from '../components/shared/Logo';
 
=======
import { Logo } from '../components/shared/Logo'; // Import the Logo

const Requirement = ({ met, text }: { met: boolean; text: string }) => (
  <div className="flex items-center gap-2">
    <div
      className={`flex h-[11.67px] w-[11.67px] items-center justify-center rounded-full border ${
        met
          ? 'border-[#004E32] border-[#004E32] text-[#004E32]'
          : 'border-[#737685] bg-transparent text-transparent'
      }`}
    >
      <Check size={8} strokeWidth={3} />
    </div>
    <span className="text-[11px] leading-[16px] text-text-secondary">
      {text}
    </span>
  </div>
);
>>>>>>> Stashed changes

export default function SignUpPage() {
  const navigate = useNavigate();
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<SignUpFormValues>({
    resolver: zodResolver(signUpSchema),
    defaultValues: {
      name: '',
      jobTitle: '',
      email: '',
      password: '',
      confirmPassword: '',
   
    },
  });

  const passwordValue = watch('password', '');
 
  const hasMinLength = passwordValue.length >= 8;
  const hasUppercase = /[A-Z]/.test(passwordValue);
  const hasLowercase = /[a-z]/.test(passwordValue);
  const hasNumber = /[0-9]/.test(passwordValue);
  const hasMixedCaseAndNumber = hasUppercase && hasLowercase && hasNumber;
  const hasSpecialChar = /[^A-Za-z0-9]/.test(passwordValue);

async function onSubmit(values: SignUpFormValues) {
     console.log('🚀 onSubmit called with:', values); 
  setServerError(null);

<<<<<<< Updated upstream
  const { data, error } = await supabase.auth.signUp({
    email: values.email,
    password: values.password,
    options: {
      data: {
        name: values.name,
        department: values.department,
=======
    const { error } = await supabase.auth.signUp({
      email: values.email,
      password: values.password,
      options: {
        data: {
          name: values.name,
          jobTitle: values.jobTitle,
        },
>>>>>>> Stashed changes
      },
    },
  });

 
  console.log('SignUp Data:', data);
  console.log('Saved Metadata:', data.user?.user_metadata);

  if (error) {
    setServerError(error.message);
    return;
  }
  navigate('/login');
}

<<<<<<< Updated upstream
  const Requirement = ({ met, text }: { met: boolean; text: string }) => (
    <div className="flex items-center gap-3">
      <div
        className={`flex h-5 w-5 items-center justify-center rounded-full border-2 ${
          met
            ? 'border-success bg-primary-subtle text-success'
            : 'border-text-muted bg-transparent text-transparent'
        }`}
      >
        <Check size={12} strokeWidth={3} />
      </div>
      <span className={`text-body-sm ${met ? 'text-text-secondary' : 'text-text-muted'}`}>
        {text}
      </span>
    </div>
  );

 return (
 
    <div className="bg-white sm:bg-background-subtle relative flex min-h-screen flex-col items-center justify-center px-4 py-8 sm:py-12">
      
   
      <div className="absolute top-6 left-6 sm:top-8 sm:left-8 z-10">
        <Logo />
      </div>
 
      <Card className="w-full max-w-[576px] mt-16 sm:mt-0 px-2 sm:px-12 sm:py-12 rounded-lg shadow-none sm:shadow-lg border-0 overflow-hidden bg-white z-20">
        
          
      <div className="mb-8 flex flex-col items-center text-center">
 <h1 className="text-[30px] leading-[36px] tracking-[-0.4px] font-semibold text-primary-active text-center">
  Create your workspace
</h1>
 
  <p className="text-text-tertiary mt-2 text-body-sm max-w-full ">
    Join the editorial approach to task management.
  </p>
</div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6" noValidate>
          
=======
  return (
    <div className="relative flex min-h-screen w-full flex-col items-center justify-center bg-background-subtle py-10">
      
      {/* Logo positioned top-left */}
      <div className="absolute top-6 left-6 z-10 sm:top-10 sm:left-10">
        <Logo size="md" />
      </div>

      {/* Card Container */}
      <Card className="w-full max-w-[576px] rounded-[8px] border-0 bg-[#FAFAFA] p-12 shadow-[0px_24px_48px_rgba(4,27,60,0.06)] mx-4">
        
        <div className="flex flex-col items-center pb-10 text-center">
          <h1 className="text-[30px] leading-[36px] font-semibold tracking-[-0.4px] text-[#001848]">
            Create your workspace
          </h1>
          <p className="mt-2 text-[14px] leading-[20px] text-[#4F5F7B]">
            Join the editorial approach to task management.
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-6" noValidate>
>>>>>>> Stashed changes
          <Input
            label="Name"
            placeholder="Enter your full name"
            hint="3-50 characters, letters only."
            error={errors.name?.message}
            {...register('name')}
          />

          <Input
            label="Email"
            type="email"
            placeholder="yourname@company.com"
            error={errors.email?.message}
            {...register('email')}
          />

<<<<<<< Updated upstream
   <div className="w-full">
  <Controller
    name="department"
    control={control}
    render={({ field }) => (
      <Select
        label="Department"
        placeholder="Select a department"
        options={DEPARTMENTS}
        error={errors.department?.message}
        {...field}
      />
    )}
  />
</div>
 

          <div className="flex flex-col gap-6 sm:flex-row sm:gap-4">
=======
          <Input
            label="Job Title (Optional)"
            placeholder="e.g. Project Manager"
            error={errors.jobTitle?.message}
            {...register('jobTitle')}
          />

          <div className="flex flex-row gap-4">
>>>>>>> Stashed changes
            <div className="flex-1">
              <Input
                label="Password"
                type="password"
                placeholder="Password"
                error={errors.password?.message}
                {...register('password')}
              />
            </div>
            <div className="flex-1">
              <Input
                label="Confirm Password"
                type="password"
                placeholder="Repeat your password"
                error={errors.confirmPassword?.message}
                {...register('confirmPassword')}
              />
            </div>
          </div>

<<<<<<< Updated upstream
          <div className="bg-primary-subtle rounded-lg p-4 flex flex-col gap-3">
=======
          <div className="flex flex-col gap-[7.5px] rounded-[8px] bg-[#E8EDFF] p-4">
>>>>>>> Stashed changes
            <Requirement met={hasMinLength} text="At least 8 characters" />
            <Requirement met={hasMixedCaseAndNumber} text="One uppercase, lowercase, and digit" />
            <Requirement met={hasSpecialChar} text="One special character" />
          </div>

          {serverError && (
<<<<<<< Updated upstream
            <div className="bg-error-light text-error-dark rounded-md p-3 text-body-sm">
=======
            <div className="rounded-md bg-error-light p-3 text-sm text-error-dark">
>>>>>>> Stashed changes
              {serverError}
            </div>
          )}

<<<<<<< Updated upstream
 
=======
>>>>>>> Stashed changes
          <Button
            type="submit"
            isLoading={isSubmitting}
<<<<<<< Updated upstream
            className="w-full rounded-lg bg-gradient-to-r from-[#003D9B] to-[#0052CC] text-neutral-50 shadow-[0_1px_2px_rgba(0,0,0,0.05)]"
=======
            className="h-12 w-full rounded-[8px] bg-gradient-to-r from-[#003D9B] to-[#0052CC] text-[16px] font-bold text-[#FAFAFA] shadow-[0px_1px_2px_rgba(0,0,0,0.05)]"
>>>>>>> Stashed changes
          >
            Create Account
          </Button>
        </form>

<<<<<<< Updated upstream
        <div className="mt-8 flex items-center justify-center gap-2">
          <span className="text-body-sm text-text-secondary">Already have an account?</span>
          <Link to="/login" className="text-body-sm text-primary-active font-bold hover:underline">
=======
        <div className="mt-8 flex items-center justify-center gap-[3.99px]">
          <span className="text-[14px] leading-[20px] text-[#4F5F7B]">
            Already have an account?
          </span>
          <Link
            to="/login"
            className="text-[14px] leading-[20px] font-semibold text-[#001848] hover:underline"
          >
>>>>>>> Stashed changes
            Log in
          </Link>
        </div>
      </Card>
    </div>
  );
}