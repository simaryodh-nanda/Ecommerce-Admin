"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { AuthSwitch } from "./auth-layout";
import { GoogleButton, OrDivider } from "./google-button";
import { OtpInput } from "./otp-input";

type Step = "mobile" | "otp" | "details" | "done";
type Profile = { name: string; email: string; store: string; role: string };

// Design-phase mock. Replace with real API calls:
//  POST /auth/otp/send {mobile}  ·  POST /auth/otp/verify {mobile, otp}  ·  GET /me
const MOCK_PROFILE: Profile = { name: "Kiara F.", email: "kiara@fallensaints.in", store: "Fallen Saints", role: "Store admin" };

const input = "h-11 w-full rounded-[10px] border border-bd2 bg-menu px-3 text-[14px] text-tx1 outline-none transition placeholder:text-tx3 focus:border-pr focus:ring-2 focus:ring-pr/20";
const primary = "h-11 w-full cursor-pointer rounded-[14px] border-0 bg-pr text-[14px] font-semibold text-prt transition hover:bg-prh disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pr";

export function MobileFlow({ mode }: { mode: "login" | "signup" }) {
  const isSignup = mode === "signup";
  const router = useRouter();

  const enter = async () => {
    await fetch("/api/session", { method: "POST" });
    router.replace("/");
  };

  const [step, setStep] = useState<Step>("mobile");
  const [mobile, setMobile] = useState("");
  const [otp, setOtp] = useState("");
  const [otpError, setOtpError] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [profile, setProfile] = useState<Profile>({ name: "", email: "", store: "", role: "Store admin" });

  useEffect(() => {
    if (seconds <= 0) return;
    const t = setTimeout(() => setSeconds((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [seconds]);

  const validMobile = /^[6-9]\d{9}$/.test(mobile);
  const sendOtp = () => { setOtp(""); setOtpError(false); setSeconds(30); setStep("otp"); };

  const verify = () => {
    // mock: any 6 digits except 000000 passes
    if (otp === "000000") return setOtpError(true);
    if (isSignup) setStep("details");
    else { setProfile(MOCK_PROFILE); setStep("done"); }
  };

  const google = () => {
    setProfile(isSignup ? { name: "Kiara F.", email: "kiara@gmail.com", store: "", role: "Store admin" } : MOCK_PROFILE);
    setStep(isSignup ? "details" : "done");
  };

  return (
    <>
      {step === "mobile" && (
        <>
          <h1 className="m-0 text-[26px] font-normal leading-[1.15] tracking-[-.025em] text-tx1">{isSignup ? "Create your account" : "Welcome back"}</h1>
          <p className="mb-6 mt-1 text-[13.5px] text-tx2">{isSignup ? "Set up admin access for your store." : "Sign in to manage your store."}</p>
          <GoogleButton label={isSignup ? "Sign up with Google" : "Continue with Google"} onClick={google} />
          <OrDivider>or use your mobile number</OrDivider>
          <form onSubmit={(e) => { e.preventDefault(); if (validMobile) sendOtp(); }} className="space-y-4">
            <label className="block">
              <span className="mb-1.5 block text-[13px] font-medium text-tx1">Mobile number</span>
              <div className="flex gap-2">
                <span className="grid h-11 place-items-center rounded-[10px] border border-bd2 bg-sf px-3 font-medium text-tx1">+91</span>
                <input
                  className={input}
                  inputMode="numeric"
                  autoComplete="tel-national"
                  placeholder="98765 43210"
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value.replace(/\D/g, "").slice(0, 10))}
                />
              </div>
              {mobile.length === 10 && !validMobile && <span className="mt-1 block text-xs text-dgt">Enter a valid 10-digit Indian mobile number.</span>}
            </label>
            <button type="submit" disabled={!validMobile} className={primary}>Send OTP</button>
          </form>
          <p className="mt-4 text-xs text-tx3">By continuing you agree to the Terms and Privacy Policy.</p>
          <AuthSwitch mode={mode} />
        </>
      )}

      {step === "otp" && (
        <>
          <button onClick={() => setStep("mobile")} className="mb-6 text-tx2 hover:text-tx1">← Back</button>
          <h1 className="m-0 text-[26px] font-normal leading-[1.15] tracking-[-.025em] text-tx1">Verify your number</h1>
          <p className="mb-6 mt-1 text-[13.5px] text-tx2">
            Enter the 6-digit code sent to <b className="text-tx1">+91 {mobile}</b>{" "}
            <button onClick={() => setStep("mobile")} className="font-semibold text-prx hover:underline">Change</button>
          </p>
          <form onSubmit={(e) => { e.preventDefault(); if (otp.length === 6) verify(); }} className="space-y-4">
            <OtpInput value={otp} onChange={(v) => { setOtp(v); setOtpError(false); }} error={otpError} />
            {otpError && <p role="alert" className="m-0 text-xs text-dgt">That code isn&apos;t right. Try again.</p>}
            <button type="submit" disabled={otp.length < 6} className={primary}>Verify &amp; continue</button>
          </form>
          <p className="mt-4 text-center text-tx2">
            {seconds > 0 ? `Resend code in 0:${String(seconds).padStart(2, "0")}` : (
              <button onClick={sendOtp} className="font-semibold text-prx hover:underline">Resend OTP</button>
            )}
          </p>
        </>
      )}

      {step === "details" && (
        <>
          <h1 className="m-0 text-[26px] font-normal leading-[1.15] tracking-[-.025em] text-tx1">Tell us about you</h1>
          <p className="mb-6 mt-1 text-[13.5px] text-tx2">Mobile verified ✓ — just a few details to finish.</p>
          <form onSubmit={(e) => { e.preventDefault(); setStep("done"); }} className="space-y-4">
            {([["name", "Full name", "text", "Kiara F."], ["email", "Work email", "email", "you@fallensaints.in"], ["store", "Store name", "text", "Fallen Saints"]] as const).map(([k, label, type, ph]) => (
              <label key={k} className="block">
                <span className="mb-1.5 block text-[13px] font-medium text-tx1">{label}</span>
                <input required type={type} placeholder={ph} className={input} value={profile[k]} onChange={(e) => setProfile({ ...profile, [k]: e.target.value })} />
              </label>
            ))}
            <label className="block">
              <span className="mb-1.5 block text-[13px] font-medium text-tx1">Role</span>
              <select className={input} value={profile.role} onChange={(e) => setProfile({ ...profile, role: e.target.value })}>
                <option>Store admin</option><option>Manager</option><option>Inventory</option><option>Support</option>
              </select>
            </label>
            <button type="submit" className={primary}>Create account</button>
          </form>
        </>
      )}

      {step === "done" && (
        <>
          <div className="mb-5 grid h-12 w-12 place-items-center rounded-full bg-oks text-xl text-okt">✓</div>
          <h1 className="m-0 text-[26px] font-normal leading-[1.15] tracking-[-.025em] text-tx1">{isSignup ? "You're all set" : `Welcome back, ${profile.name.split(" ")[0]}`}</h1>
          <p className="mb-6 mt-1 text-[13.5px] text-tx2">{isSignup ? "Your account is ready." : "We found your account."}</p>
          <dl className="m-0 divide-y divide-bd2 rounded-[14px] border border-bd2 bg-menu">
            {([["Name", profile.name], ["Email", profile.email], ["Mobile", mobile ? `+91 ${mobile}` : "—"], ["Store", profile.store], ["Role", profile.role]] as const).map(([k, v]) => (
              <div key={k} className="flex justify-between gap-4 px-4 py-3">
                <dt className="text-tx2">{k}</dt>
                <dd className="m-0 truncate font-medium text-tx1">{v}</dd>
              </div>
            ))}
          </dl>
          <button onClick={enter} className={`${primary} mt-6`}>Go to dashboard</button>
        </>
      )}
    </>
  );
}
