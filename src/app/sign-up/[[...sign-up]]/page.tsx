import { SignUp } from '@clerk/nextjs';

export default function SignUpPage() {
  return (
    <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-4">
      <div className="mb-8 text-center">
        <div className="tricolor-bar w-24 mx-auto rounded-full mb-4" />
        <h1 className="font-display text-3xl font-bold text-white mb-1">GovAI</h1>
        <p className="text-slate-400 text-sm">Your AI assistant for Indian government schemes</p>
      </div>
      <SignUp
        routing="hash"
        afterSignUpUrl="/onboarding"
        appearance={{
          variables: {
            colorPrimary: '#1a56ff',
            colorBackground: '#1e293b',
            colorText: '#f8fafc',
            colorInputBackground: '#0f172a',
            colorInputText: '#f8fafc',
          },
        }}
      />
    </div>
  );
}
