import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  Copy,
  Eye,
  EyeOff,
  KeyRound,
  RefreshCw,
  ShieldAlert,
  ShieldCheck,
  Timer,
} from "lucide-react";
import "./otp.css";

const LENGTH_OPTIONS = [4, 6, 8];
const EXPIRY_OPTIONS = [30, 60, 120];
const MAX_ATTEMPTS = 3;

function createOtpCode(length) {
  const bytes = new Uint32Array(length);
  crypto.getRandomValues(bytes);
  return Array.from(bytes, (value) => value % 10).join("");
}

export default function OTP() {
  const [step, setStep] = useState("generate"); // generate | verify
  const [length, setLength] = useState(6);
  const [expirySeconds, setExpirySeconds] = useState(60);
  const [otp, setOtp] = useState("");
  const [showOtp, setShowOtp] = useState(true);
  const [copied, setCopied] = useState(false);
  const [timeLeft, setTimeLeft] = useState(0);
  const [digits, setDigits] = useState(() => Array(6).fill(""));
  const [attemptsLeft, setAttemptsLeft] = useState(MAX_ATTEMPTS);
  const [status, setStatus] = useState("idle"); // idle | active | verified | invalid | expired | locked
  const [feedback, setFeedback] = useState("");
  const [shakeKey, setShakeKey] = useState(0);

  const inputRefs = useRef([]);
  const copyTimerRef = useRef(null);

  useEffect(() => {
    if (step !== "verify") return undefined;
    if (status !== "active" && status !== "invalid") return undefined;

    const timer = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setStatus("expired");
          setFeedback("This OTP has expired. Click Resend OTP to generate a new code.");
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [step, status]);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
    };
  }, []);

  const resetVerifierInputs = (nextLength) => {
    setDigits(Array(nextLength).fill(""));
  };

  const handleLengthChange = (nextLength) => {
    if (nextLength === length) return;
    setLength(nextLength);
    resetVerifierInputs(nextLength);
  };

  const handleGenerate = () => {
    const nextOtp = createOtpCode(length);
    setOtp(nextOtp);
    setTimeLeft(expirySeconds);
    setAttemptsLeft(MAX_ATTEMPTS);
    setStatus("active");
    setFeedback("");
    setCopied(false);
    setShowOtp(true);
    resetVerifierInputs(length);
    setStep("verify");
    window.requestAnimationFrame(() => inputRefs.current[0]?.focus());
  };

  const handleBackToGenerate = () => {
    setStep("generate");
    setOtp("");
    setTimeLeft(0);
    setAttemptsLeft(MAX_ATTEMPTS);
    setStatus("idle");
    setFeedback("");
    setCopied(false);
    resetVerifierInputs(length);
  };

  const handleCopy = async () => {
    if (!otp) return;
    try {
      await navigator.clipboard.writeText(otp);
      setCopied(true);
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setFeedback("Unable to copy automatically. Please copy the code manually.");
    }
  };

  const handleDigitChange = (index, rawValue) => {
    if (status === "verified" || status === "locked" || status === "expired") {
      return;
    }
    const onlyDigits = rawValue.replace(/\D/g, "");

    if (!onlyDigits) {
      setDigits((prev) => {
        const next = [...prev];
        next[index] = "";
        return next;
      });
      return;
    }

    setDigits((prev) => {
      const next = [...prev];
      const chars = onlyDigits.slice(0, length - index).split("");
      chars.forEach((char, offset) => {
        next[index + offset] = char;
      });
      return next;
    });

    const nextFocusIndex = Math.min(index + onlyDigits.length, length - 1);
    inputRefs.current[nextFocusIndex]?.focus();
  };

  const handleKeyDown = (index, event) => {
    if (event.key === "Backspace" && !digits[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    } else if (event.key === "ArrowLeft" && index > 0) {
      inputRefs.current[index - 1]?.focus();
    } else if (event.key === "ArrowRight" && index < length - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handlePaste = (event) => {
    if (status === "verified" || status === "locked" || status === "expired") {
      return;
    }
    const pasted = event.clipboardData.getData("text").replace(/\D/g, "");
    if (!pasted) return;
    event.preventDefault();

    const chars = pasted.slice(0, length).split("");
    setDigits(Array.from({ length }, (_, idx) => chars[idx] ?? ""));
    const focusIndex = Math.min(chars.length, length - 1);
    inputRefs.current[focusIndex]?.focus();
  };

  const handleClear = () => {
    resetVerifierInputs(length);
    if (status === "invalid") {
      setStatus("active");
      setFeedback("");
    }
    inputRefs.current[0]?.focus();
  };

  const handleVerify = (event) => {
    event.preventDefault();
    if (!otp || status === "verified" || status === "locked") return;
    if (status === "expired" || timeLeft <= 0) {
      setStatus("expired");
      setFeedback("This OTP has expired. Click Resend OTP to generate a new code.");
      return;
    }

    const entered = digits.join("");
    if (entered.length !== length) {
      setFeedback(`Please enter all ${length} digits.`);
      setShakeKey((k) => k + 1);
      return;
    }

    if (entered === otp) {
      setStatus("verified");
      setFeedback("OTP verified successfully.");
      return;
    }

    const remaining = attemptsLeft - 1;
    setAttemptsLeft(remaining);
    setShakeKey((k) => k + 1);

    if (remaining <= 0) {
      setStatus("locked");
      setFeedback("Maximum attempts reached. Click Resend OTP to generate a new code.");
    } else {
      setStatus("invalid");
      setFeedback(
        `Incorrect OTP. ${remaining} ${remaining === 1 ? "attempt" : "attempts"} remaining.`,
      );
    }
  };

  const progress =
    otp && expirySeconds > 0
      ? Math.max(0, Math.min(100, (timeLeft / expirySeconds) * 100))
      : 0;
  const enteredCount = digits.filter(Boolean).length;
  const inputsDisabled =
    status === "verified" || status === "locked" || status === "expired";
  const canVerify = !inputsDisabled && enteredCount === length;
  const showResend = status === "expired" || status === "locked";
  const displayedOtp = showOtp ? otp : "•".repeat(otp.length);

  const badgeLabel = {
    idle: "Ready",
    active: "Active",
    invalid: "Retry",
    verified: "Verified",
    expired: "Expired",
    locked: "Locked",
  }[status];

  return (
    <section className="otp-app" aria-label="OTP generator and verifier">
      <div className="otp-page-head">
        <h1>OTP generator &amp; verifier</h1>
        <p className="otp-intro">
          Generate a one-time passcode using <code>crypto.getRandomValues</code>
          , then verify it before the timer expires. Everything runs locally in
          your browser.
        </p>
      </div>

      <div className="otp-shell">
        <ol className="otp-stepper" aria-label="OTP steps">
          <li
            className={`otp-step ${step === "generate" ? "is-current" : "is-done"}`}
            aria-current={step === "generate" ? "step" : undefined}
          >
            <span className="otp-step-num">
              {step === "verify" ? <Check size={12} aria-hidden="true" /> : "01"}
            </span>
            <span>Generate OTP</span>
          </li>
          <li className="otp-step-line" aria-hidden="true" />
          <li
            className={`otp-step ${step === "verify" ? "is-current" : ""}`}
            aria-current={step === "verify" ? "step" : undefined}
          >
            <span className="otp-step-num">02</span>
            <span>Verify OTP</span>
          </li>
        </ol>

        {step === "generate" ? (
          <div className="otp-card">
            <div className="otp-card-head">
              <div>
                <span className="otp-kicker">STEP 01 / GENERATOR</span>
                <h2>
                  <KeyRound size={17} strokeWidth={1.8} aria-hidden="true" />{" "}
                  Create OTP
                </h2>
              </div>
              <span className="otp-badge is-idle">Ready</span>
            </div>

            <p className="otp-helper">
              Choose the passcode length and validity window, then generate your
              code to move to verification.
            </p>

            <div className="otp-controls">
              <div className="otp-control-group">
                <span className="otp-control-label">Length</span>
                <div className="otp-segments" role="group" aria-label="OTP length">
                  {LENGTH_OPTIONS.map((option) => (
                    <button
                      key={option}
                      type="button"
                      className={
                        length === option
                          ? "otp-segment is-active"
                          : "otp-segment"
                      }
                      aria-pressed={length === option}
                      onClick={() => handleLengthChange(option)}
                    >
                      {option} digits
                    </button>
                  ))}
                </div>
              </div>

              <div className="otp-control-group">
                <span className="otp-control-label">Expiry</span>
                <div
                  className="otp-segments"
                  role="group"
                  aria-label="OTP expiry duration"
                >
                  {EXPIRY_OPTIONS.map((seconds) => (
                    <button
                      key={seconds}
                      type="button"
                      className={
                        expirySeconds === seconds
                          ? "otp-segment is-active"
                          : "otp-segment"
                      }
                      aria-pressed={expirySeconds === seconds}
                      onClick={() => setExpirySeconds(seconds)}
                    >
                      {seconds}s
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <button
              type="button"
              className="otp-primary-btn"
              onClick={handleGenerate}
            >
              <RefreshCw size={15} aria-hidden="true" />
              Generate OTP
            </button>
          </div>
        ) : (
          <form className="otp-card" onSubmit={handleVerify} noValidate>
            <div className="otp-card-head">
              <div>
                <span className="otp-kicker">STEP 02 / VERIFIER</span>
                <h2>
                  <ShieldCheck size={17} strokeWidth={1.8} aria-hidden="true" />{" "}
                  Verify OTP
                </h2>
              </div>
              <span className={`otp-badge is-${status}`}>{badgeLabel}</span>
            </div>

            <div className="otp-display has-code">
              <div className="otp-display-meta">
                <span className="otp-code-label">Generated demo code</span>
                <span
                  className="otp-code"
                  aria-live="polite"
                  aria-label={
                    showOtp ? `Generated OTP ${otp}` : "Generated OTP hidden"
                  }
                >
                  {displayedOtp}
                </span>
              </div>
              <div className="otp-display-actions">
                <button
                  type="button"
                  className="otp-icon-btn"
                  onClick={() => setShowOtp((prev) => !prev)}
                  aria-label={showOtp ? "Hide OTP" : "Show OTP"}
                  title={showOtp ? "Hide OTP" : "Show OTP"}
                >
                  {showOtp ? (
                    <EyeOff size={15} aria-hidden="true" />
                  ) : (
                    <Eye size={15} aria-hidden="true" />
                  )}
                </button>
                <button
                  type="button"
                  className="otp-icon-btn"
                  onClick={handleCopy}
                  aria-label={copied ? "OTP copied" : "Copy OTP"}
                  title={copied ? "Copied" : "Copy OTP"}
                >
                  {copied ? (
                    <Check size={15} aria-hidden="true" />
                  ) : (
                    <Copy size={15} aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>

            <div className="otp-timer-row">
              <span className="otp-timer-label">
                <Timer size={13} aria-hidden="true" />
                {status === "verified"
                  ? "Used and verified"
                  : status === "expired"
                    ? "Code expired"
                    : `Expires in ${timeLeft}s`}
              </span>
              <span className="otp-attempts-label">
                {MAX_ATTEMPTS - attemptsLeft}/{MAX_ATTEMPTS} failed
              </span>
            </div>
            <div className="otp-progress" aria-hidden="true">
              <div
                className={`otp-progress-bar is-${status}`}
                style={{ width: `${status === "verified" ? 100 : progress}%` }}
              />
            </div>

            <p className="otp-helper">
              Enter or paste the {length}-digit code below to validate it.
            </p>

            <div
              key={shakeKey}
              className={`otp-inputs ${status === "invalid" && shakeKey > 0 ? "is-shaking" : ""}`}
              style={{ "--otp-cols": length }}
              onPaste={handlePaste}
            >
              {digits.map((digit, index) => (
                <input
                  key={`${length}-${index}`}
                  ref={(el) => {
                    inputRefs.current[index] = el;
                  }}
                  type="text"
                  inputMode="numeric"
                  autoComplete="one-time-code"
                  maxLength={length}
                  value={digit}
                  disabled={inputsDisabled}
                  aria-label={`OTP digit ${index + 1} of ${length}`}
                  onChange={(event) =>
                    handleDigitChange(index, event.target.value)
                  }
                  onKeyDown={(event) => handleKeyDown(index, event)}
                />
              ))}
            </div>

            {feedback && (
              <div className={`otp-feedback is-${status}`} role="status">
                {status === "verified" ? (
                  <CheckCircle2 size={15} aria-hidden="true" />
                ) : (
                  <ShieldAlert size={15} aria-hidden="true" />
                )}
                <span>{feedback}</span>
              </div>
            )}

            <div className="otp-verify-actions">
              {showResend ? (
                <button
                  type="button"
                  className="otp-primary-btn"
                  onClick={handleBackToGenerate}
                >
                  <RefreshCw size={15} aria-hidden="true" />
                  Resend OTP
                </button>
              ) : status === "verified" ? (
                <button
                  type="button"
                  className="otp-primary-btn"
                  onClick={handleBackToGenerate}
                >
                  <ArrowLeft size={15} aria-hidden="true" />
                  Generate new OTP
                </button>
              ) : (
                <>
                  <button
                    type="submit"
                    className="otp-primary-btn"
                    disabled={!canVerify}
                  >
                    <ShieldCheck size={15} aria-hidden="true" />
                    Verify code
                  </button>
                  <button
                    type="button"
                    className="otp-secondary-btn"
                    onClick={handleClear}
                    disabled={enteredCount === 0}
                  >
                    Clear
                  </button>
                </>
              )}
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
