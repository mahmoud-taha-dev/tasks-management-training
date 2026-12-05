import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { Check } from 'lucide-react';
import {
  signUpSchema,
  type SignUpFormValues,
  DEPARTMENTS,
} from '../lib/validations/auth';
import { Input } from '../components/ui/Input';
import { Select } from '../components/ui/Select';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { supabase } from '../lib/supabase';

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
    setServerError(null);

    const { error } = await supabase.auth.signUp({
      email: values.email,
      password: values.password,
      options: {
        data: {
          name: values.name,
          department: values.department,
        },
      },
    });

    if (error) {
      setServerError(error.message);
      return;
    }
    navigate('/login');
  }

  const Requirement = ({ met, text }: { met: boolean; text: string }) => (
    <div className="flex items-center gap-3">
      <div
        className={`flex h-4 w-4 items-center justify-center rounded-full border ${
          met
            ? 'border-[#004E32] bg-transparent text-[#004E32]'
            : 'border-[#737685] bg-transparent text-transparent'
        }`}
      >
        <Check size={10} strokeWidth={3} />
      </div>
      <span
        className={`text-[11px] leading-[16px] ${met ? 'text-[#434654]' : 'text-[#434654]'}`}
      >
        {text}
      </span>
    </div>
  );

  return (
    // Outer wrapper handles the scroll and horizontal padding
    <div className="flex min-h-full w-full justify-center px-4 py-8 sm:py-12">
      {/* Card matches Figma exactly: 576px width, #FAFAFA background, custom shadow */}
      <Card className="w-full max-w-[576px] rounded-lg border-0 bg-white p-6 shadow-[0px_24px_48px_rgba(4,27,60,0.06)] sm:p-12">
        {/* Header Section */}
        <div className="flex flex-col items-center pb-10 text-center">
          <h1 className="text-[30px] leading-[36px] font-semibold tracking-[-0.4px] text-[#001848]">
            Create your workspace
          </h1>
          <p className="mt-2 text-[14px] leading-[20px] text-[#4F5F7B]">
            Join the editorial approach to task management.
          </p>
        </div>

        {/* Form Section */}
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="flex flex-col gap-6"
          noValidate
        >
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

          {/* Password Grid: 2 columns on desktop, stacked on mobile */}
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

          {/* Validation Hints */}
          <div className="flex flex-col gap-3 rounded-lg bg-[#E8EDFF] p-4">
            <Requirement met={hasMinLength} text="At least 8 characters" />
            <Requirement
              met={hasMixedCaseAndNumber}
              text="One uppercase, lowercase, and digit"
            />
            <Requirement met={hasSpecialChar} text="One special character" />
          </div>

          {serverError && (
            <div className="rounded-md bg-[#FFDAD6] p-3 text-sm text-[#93000A]">
              {serverError}
            </div>
          )}

          {/* Submit Button */}
          <Button
            type="submit"
            size="lg"
            isLoading={isSubmitting}
            className="h-12 w-full rounded-lg bg-gradient-to-r from-[#003D9B] to-[#0052CC] text-[16px] font-bold text-[#FAFAFA] shadow-[0px_1px_2px_rgba(0,0,0,0.05)]"
          >
            Create Account
          </Button>
        </form>

        {/* Footer */}
        <div className="mt-8 flex items-center justify-center gap-1">
          <span className="text-sm text-[#4F5F7B]">
            Already have an account?
          </span>
          <Link
            to="/login"
            className="text-sm font-semibold text-[#001848] hover:underline"
          >
            Log in
          </Link>
        </div>
      </Card>
    </div>
  );
}
