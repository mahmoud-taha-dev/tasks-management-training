import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { loginSchema, type LoginFormValues } from '../lib/validations/auth';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { Checkbox } from '../components/ui/Checkbox';
import { Card } from '../components/ui/Card';
import { supabase } from '../lib/supabase';
import { Logo } from '../components/shared/Logo';

export default function LoginPage() {
  const navigate = useNavigate();
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
      rememberMe: false,
    },
  });

  async function onSubmit(values: LoginFormValues) {
    setServerError(null);

    const { error } = await supabase.auth.signInWithPassword({
      email: values.email,
      password: values.password,
    });

    if (error) {
      if (error.message.toLowerCase().includes('invalid')) {
        setServerError('Invalid email or password.');
      } else {
        setServerError(error.message);
      }
      return;
    }

    if (values.rememberMe) {
      localStorage.setItem('rememberMe', 'true');
    } else {
      localStorage.removeItem('rememberMe');
    }

    navigate('/project');
  }

    return (
    <div className="bg-white sm:bg-[#F9F9FF] relative flex min-h-screen items-center justify-center px-4 py-8 sm:py-12">
      
      
      <div className="absolute top-6 left-6 sm:top-8 sm:left-8 z-10">
        <Logo />
      </div>

    
      <Card className="w-full max-w-[480px] px-4 py-8 sm:px-12 sm:py-12 rounded-lg shadow-none sm:shadow-lg border-0 bg-white z-20">
        
        {/* Header */}
        <div className="mb-8 flex flex-col items-center text-center">
         <h1 className="text-[24px] leading-[32px] tracking-[-0.3px] font-semibold text-primary-active text-center">
  Welcome Back
</h1>
          <p className="text-text-tertiary mt-2 text-body-sm max-w-full">
            Please enter your details to access your workspace.
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6" noValidate>
          
          <Input
            label="Email"
            type="email"
            placeholder="yourname@company.com"
            error={errors.email?.message}
            {...register('email')}
          />

          <Input
            label="Password"
            type="password"
            placeholder="Enter your password"
            error={errors.password?.message}
            labelRight={
              <button 
                type="button" 
                className="text-[11px] font-bold text-primary-hover hover:underline leading-[16px]"
              >
                Forgot?
              </button>
            }
            {...register('password')}
          />

          <div className="flex items-center justify-between">
            <Checkbox label="Remember Me" {...register('rememberMe')} />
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
            Log In
          </Button>
        </form>

        {/* Footer */}
        <div className="mt-8 flex items-center justify-center gap-2">
          <span className="text-body-sm text-text-secondary">
            Don't have an account?
          </span>
          <Link 
            to="/sign-up" 
            className="text-body-sm text-primary-active font-bold hover:underline"
          >
            Sign Up
          </Link>
        </div>
      </Card>
    </div>
  );
}