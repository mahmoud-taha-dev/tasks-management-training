import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { ArrowLeft } from 'lucide-react';
import { Logo } from '../components/shared/Logo';
import { Card } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { supabase } from '../lib/supabase';
import { forgotPasswordSchema, type ForgotPasswordFormValues } from '../lib/validations/auth';

export default function ForgotPasswordPage() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [countdown, setCountdown] = useState(0);
  const [isResending, setIsResending] = useState(false);

  const {
    register,
    handleSubmit,
    getValues,
    formState: { errors, isSubmitting },
  } = useForm<ForgotPasswordFormValues>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: { email: '' },
  });

  useEffect(() => {
    if (countdown > 0) {
      const timerId = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timerId);
    }
  }, [countdown]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const onSubmit = async (values: ForgotPasswordFormValues) => {
    setServerError(null);
    const { error } = await supabase.auth.resetPasswordForEmail(values.email, {
      redirectTo: `${window.location.origin}/update-password`,
    });
    if (error) {
      setServerError(error.message);
      return;
    }
    setIsSubmitted(true);
    setCountdown(300);
  };

  const handleResend = async () => {
    if (countdown > 0 || isResending) return;
    setIsResending(true);
    setServerError(null);
    const email = getValues('email');
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/update-password`,
    });
    setIsResending(false);
    if (error) {
      setServerError(error.message);
      return;
    }
    setCountdown(300);
  };

  return (
    <div className="bg-background-subtle relative flex min-h-screen flex-col items-center justify-center px-4 py-8 sm:py-12">
      {/* Logo */}
      <div className="absolute top-6 left-6 sm:top-8 sm:left-8 z-10">
        <Logo />
      </div>

      <div className="w-full max-w-[448px] flex flex-col gap-[26px] mt-16 sm:mt-0">
        <Card className="w-full px-6 py-10 sm:px-[41px] sm:py-10 rounded-lg shadow-lg border-0 bg-white z-20">
          <div className="mb-8 flex flex-col gap-1.5 text-left">
            <h1 className="text-primary-active text-3xl font-bold">Forgot password?</h1>
            <p className="text-text-secondary text-sm">No worries, we'll send you reset instructions.</p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col" noValidate>
            <div className="mb-6">
              <Input
                label="Email address"
                type="email"
                placeholder="Enter your email"
                error={errors.email?.message}
                {...register('email')}
              />
            </div>

            {serverError && (
              <div className="bg-error-light text-error-dark rounded-md p-3 text-body-sm mb-4">
                {serverError}
              </div>
            )}

            <Button
              type="submit"
              size="lg"
              isLoading={isSubmitting}
              className="w-full rounded bg-gradient-to-b from-primary-hover to-primary text-neutral-50 font-bold text-base py-[11px] mb-[23px]"
            >
              Send Reset Link
            </Button>

            <div className="flex items-center justify-center gap-[3px] mt-2">
              <Link to="/login" className="flex items-center gap-2 text-primary-active text-sm hover:underline">
                <ArrowLeft size={16} />
                <span>Back to log in</span>
              </Link>
            </div>
          </form>
        </Card>

        {isSubmitted && (
          <div className="flex flex-col self-stretch bg-success-light-30 p-4 gap-3 rounded-md">
            <div className="flex items-start gap-3">
              {/* Inline SVG matching Figma's solid check icon */}
              <svg 
                width="20" 
                height="20" 
                viewBox="0 0 20 20" 
                fill="none" 
                xmlns="http://www.w3.org/2000/svg"
                className="shrink-0 mt-0.5"
              >
                <circle cx="10" cy="10" r="10" fill="currentColor" className="text-success-hover" />
                <path 
                  d="M6 10L9 13L14 7" 
                  stroke="#82f9be" 
                  strokeWidth="2" 
                  strokeLinecap="round" 
                  strokeLinejoin="round"
                />
              </svg>

              <p className="text-success-hover text-xs leading-5">
                If an account exists with this email, we've sent a password reset link.
              </p>
            </div>

            <div className="flex justify-between items-center self-stretch pt-[13px] border-t border-solid border-success-hover-10">
              <span className="text-success-hover text-[11px] font-bold">Didn't receive email?</span>

              <button
                type="button"
                onClick={handleResend}
                disabled={countdown > 0 || isResending}
                className={`text-[11px] font-bold transition-colors ${
                  countdown > 0 || isResending
                    ? 'text-success-hover/50 cursor-not-allowed'
                    : 'text-primary-active hover:underline'
                }`}
              >
                {isResending
                  ? 'Sending...'
                  : countdown > 0
                    ? `Resend in ${formatTime(countdown)}`
                    : 'Resend Email'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}