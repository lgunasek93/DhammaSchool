import React, { useState } from 'react';
import { supabase } from '../lib/supabase';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { ArrowLeft, Loader2, CheckCircle, Eye, EyeOff } from 'lucide-react';
import { UserRole } from '../contexts/AuthContext';

export default function AuthPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/portal';

  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Form states
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [role, setRole] = useState<UserRole>('parent');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const passwordsMatch = password.length > 0 && confirmPassword.length > 0 && password === confirmPassword;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    if (!isLogin && password !== confirmPassword) {
      setError("Passwords do not match.");
      setLoading(false);
      return;
    }

    try {
      if (isLogin) {
        const { error: signInError } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (signInError) throw signInError;
        navigate(from, { replace: true });
      } else {
        // Sign Up
        const { data: signUpData, error: signUpError } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: {
              full_name: fullName,
              role: role,
            }
          }
        });

        if (signUpError) throw signUpError;

        if (!signUpData.session) {
          setError('Success! Please check your email to confirm your account before logging in.');
          setLoading(false);
          return;
        }

        // After sign up, redirect based on role or to portal
        if (role === 'teacher') navigate('/teacher', { replace: true });
        else navigate('/parent', { replace: true });
      }
    } catch (err: any) {
      setError(err.message || 'An error occurred during authentication.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-surface-container-lowest flex flex-col justify-center relative overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute inset-0 z-0">
        <img
          alt="Peaceful Temple"
          className="w-full h-full object-cover opacity-10 filter grayscale-50"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuCCE1zqa0JDBOrkm-7Dl0_OXzBNl28ClNtefTZCEngnldat-FiPG8QZ8f6u9PA_PG3W5gX9268GvfRKuFT2n_J1rU6Dwdw4qKzjkwebdl9KLKVXE_I0tm9PkxD416JQofW_b_5O3vtT_YuGT6Q5fTukqs0u6aiPGHu5zTHWYEZR3gurRRJShroG-Mcg25THjp5OgxArNcldiLzbR4Z1Sux1gyeo2nZiIu5oYEHgbeHUmYf-NibH4oB9ebUDPsbQ5GlRQRgHrGXj-HU"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent z-0"></div>
      </div>

      <div className="relative z-10 max-w-md w-full mx-auto px-6">
        <Link to="/" className="inline-flex items-center text-on-surface-variant hover:text-primary transition-colors mb-8">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Home
        </Link>
        <div className="bg-white/80 backdrop-blur-xl p-8 rounded-3xl shadow-xl border border-outline-variant/20">
          <div className="text-center mb-8">
            <h1 className="font-headline text-3xl text-primary mb-2">
              {isLogin ? 'Welcome Back' : 'Begin Your Journey'}
            </h1>
            <p className="text-on-surface-variant">
              {isLogin ? 'Sign in to access your sanctuary.' : 'Register to connect with the Dhamma School.'}
            </p>
          </div>

          {error && (
            <div className="bg-error-container text-error p-4 rounded-xl mb-6 text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            {!isLogin && (
              <>
                <div>
                  <label className="block text-sm font-medium text-on-surface mb-1">Full Name</label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-surface-container-low border-transparent focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all outline-none"
                    placeholder="Enter your full name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-on-surface mb-1">Role</label>
                  <div className="grid grid-cols-2 gap-4">
                    <button
                      type="button"
                      onClick={() => setRole('parent')}
                      className={`py-3 rounded-xl font-medium transition-all ${
                        role === 'parent' 
                          ? 'bg-secondary text-on-secondary shadow-md' 
                          : 'bg-surface-container-low text-on-surface-variant hover:bg-surface-container'
                      }`}
                    >
                      Parent
                    </button>
                    <button
                      type="button"
                      onClick={() => setRole('teacher')}
                      className={`py-3 rounded-xl font-medium transition-all ${
                        role === 'teacher' 
                          ? 'bg-primary text-on-primary shadow-md' 
                          : 'bg-surface-container-low text-on-surface-variant hover:bg-surface-container'
                      }`}
                    >
                      Teacher
                    </button>
                  </div>
                </div>
              </>
            )}

            <div>
              <label className="block text-sm font-medium text-on-surface mb-1">Email</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-surface-container-low border-transparent focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all outline-none"
                placeholder="Enter your email"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-on-surface mb-1">Password</label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 pr-16 rounded-xl bg-surface-container-low border-transparent focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all outline-none"
                  placeholder="••••••••"
                />
                <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1.5">
                  {!isLogin && passwordsMatch && (
                    <CheckCircle className="w-5 h-5 text-green-500" />
                  )}
                  <button type="button" onClick={() => setShowPassword(!showPassword)} className="text-on-surface-variant hover:text-primary transition-colors">
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>
            </div>

            {!isLogin && (
              <div>
                <label className="block text-sm font-medium text-on-surface mb-1">Confirm Password</label>
                <div className="relative">
                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    required
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="w-full px-4 py-3 pr-16 rounded-xl bg-surface-container-low border-transparent focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all outline-none"
                    placeholder="••••••••"
                  />
                  <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1.5">
                    {passwordsMatch && (
                      <CheckCircle className="w-5 h-5 text-green-500" />
                    )}
                    <button type="button" onClick={() => setShowConfirmPassword(!showConfirmPassword)} className="text-on-surface-variant hover:text-primary transition-colors">
                      {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                </div>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-primary text-on-primary py-3.5 rounded-xl font-bold mt-4 hover:opacity-90 transition-opacity disabled:opacity-50 flex justify-center items-center"
            >
              {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : (isLogin ? 'Sign In' : 'Sign Up')}
            </button>
          </form>

          <div className="mt-8 text-center">
            <button
              onClick={() => {
                setIsLogin(!isLogin);
                setError(null);
              }}
              className="text-primary hover:underline font-medium text-sm transition-all"
            >
              {isLogin ? "Don't have an account? Sign up" : 'Already have an account? Sign in'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
