import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { Check } from 'lucide-react';
import { signUpSchema, type SignUpFormValues, DEPARTMENTS } from '../lib/validations/auth';
import { Input } from '../components/ui/Input';
import { Select } from '../components/ui/Select';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { supabase } from '../lib/supabase';
import { Logo } from '../components/shared/Logo';
 

export default function SignUpPage() {
  const navigate = useNavigate();
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    control,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<SignUpFormValues>({
    resolver: zodResolver(signUpSchema),
    defaultValues: {
      name: '',
      department: 'Frontend',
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

  const { data, error } = await supabase.auth.signUp({
    email: values.email,
    password: values.password,
    options: {
      data: {
        name: values.name,
        department: values.department,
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

          <div className="bg-primary-subtle rounded-lg p-4 flex flex-col gap-3">
            <Requirement met={hasMinLength} text="At least 8 characters" />
            <Requirement met={hasMixedCaseAndNumber} text="One uppercase, lowercase, and digit" />
            <Requirement met={hasSpecialChar} text="One special character" />
          </div>

          {serverError && (
            <div className="bg-error-light text-error-dark rounded-md p-3 text-body-sm">
              {serverError}
            </div>
          )}

 
          <Button
            type="submit"
            size="lg"
            isLoading={isSubmitting}
            className="w-full rounded-lg bg-gradient-to-r from-[#003D9B] to-[#0052CC] text-neutral-50 shadow-[0_1px_2px_rgba(0,0,0,0.05)]"
          >
            Create Account
          </Button>
        </form>

        <div className="mt-8 flex items-center justify-center gap-2">
          <span className="text-body-sm text-text-secondary">Already have an account?</span>
          <Link to="/login" className="text-body-sm text-primary-active font-bold hover:underline">
            Log in
          </Link>
        </div>
      </Card>
    </div>
  );
}