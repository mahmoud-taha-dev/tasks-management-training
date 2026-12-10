import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { ArrowLeft, Check } from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { supabase } from '../lib/supabase';
import {
  updatePasswordSchema,
  type UpdatePasswordFormValues,
} from '../lib/validations/auth';

interface RequirementItemProps {
  met: boolean;
  text: string;
  className?: string;
}

function RequirementItem({ met, text, className }: RequirementItemProps) {
  return (
    <div className={`flex items-center gap-2 ${className ?? ''}`}>
      <div
        className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border transition-colors ${
          met
            ? 'border-success-dark text-success-dark'
            : 'border-border text-transparent'
        }`}
      >
        <Check size={10} strokeWidth={3} />
      </div>
      <span
        className={`text-xs leading-4 transition-colors ${
          met ? 'font-medium text-primary-active' : 'text-text-placeholder'
        }`}
      >
        {text}
      </span>
    </div>
  );
}

export default function UpdatePasswordPage() {
  const navigate = useNavigate();
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<UpdatePasswordFormValues>({
    resolver: zodResolver(updatePasswordSchema),
    defaultValues: {
      password: '',
      confirmPassword: '',
    },
  });

  const passwordValue = watch('password', '');
  const hasValidLength =
    passwordValue.length >= 8 && passwordValue.length <= 64;
  const hasUppercase = /[A-Z]/.test(passwordValue);
  const hasLowercase = /[a-z]/.test(passwordValue);
  const hasDigit = /[0-9]/.test(passwordValue);
  const hasSpecialChar = /[!@#$%^&*]/.test(passwordValue);

  const onSubmit = async (values: UpdatePasswordFormValues) => {
    setServerError(null);
    const { error } = await supabase.auth.updateUser({
      password: values.password,
    });

    if (error) {
      setServerError(error.message);
      return;
    }

    navigate('/login');
  };

  return (
    <div className="relative flex min-h-full w-full flex-col items-center justify-center bg-background-subtle px-4 py-8 sm:py-12">
      <div className="w-full max-w-[448px]">
        <Card className="w-full rounded-lg border-0 bg-white px-6 py-10 shadow-lg sm:px-[41px]">
          <div className="mb-7 flex flex-col gap-1.5 text-left">
            <h1 className="text-h2 font-bold text-primary-active">
              Create a New Password
            </h1>
            <p className="text-sm leading-5 text-text-secondary">
              Create a new, strong password to secure your workstation access.
            </p>
          </div>

          <form
            onSubmit={handleSubmit(onSubmit)}
            className="flex flex-col gap-5"
            noValidate
          >
            <Input
              label="New Password"
              className="rounded-sm"
              type="password"
              placeholder="••••••••"
              error={errors.password?.message}
              {...register('password')}
            />

            <Input
              label="Confirm Password"
                className="rounded-sm"
              type="password"
              placeholder="••••••••"
              error={errors.confirmPassword?.message}
              {...register('confirmPassword')}
            />

            <div className="rounded-lg bg-primary-surface p-4">
              <p className="mb-3 border-b border-border-20 pb-2 text-[11px] font-bold text-text-secondary">
                Security Requirements
              </p>
              <div className="grid grid-cols-1 gap-x-4 gap-y-2.5 sm:grid-cols-2">
                <RequirementItem met={hasValidLength} text="8-64 characters" />
                <RequirementItem met={hasUppercase} text="Uppercase letter" />
                <RequirementItem met={hasLowercase} text="Lowercase letter" />
                <RequirementItem met={hasDigit} text="At least one digit" />
                <RequirementItem
                  met={hasSpecialChar}
                  text="Special character (e.g. !@#$)"
                  className="sm:col-span-2"
                />
              </div>
            </div>

            {serverError && (
              <div className="rounded-md bg-error-light p-3 text-body-sm text-error-dark">
                {serverError}
              </div>
            )}

            <Button
              type="submit"
              size="lg"
              isLoading={isSubmitting}
              className="mt-1 w-full rounded bg-gradient-to-b from-primary-hover to-primary py-[11px] text-base font-bold text-neutral-50"
            >
              Update Password
            </Button>

            <div className="mt-1 flex items-center justify-center">
              <Link
                to="/login"
                className="flex items-center gap-2 text-sm text-primary-active hover:underline"
              >
                <ArrowLeft size={16} />
                <span>Back to log in</span>
              </Link>
            </div>
          </form>
        </Card>
      </div>
    </div>
  );
}
