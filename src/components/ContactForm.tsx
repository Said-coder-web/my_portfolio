import {useEffect, useState, type FormEvent} from "react";
import emailjs from "@emailjs/browser";
import {useLanguage} from "../hooks/useLanguage";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {
  faCircleExclamation,
  faCircleNotch,
  faPaperPlane,
} from "@fortawesome/free-solid-svg-icons";

type Status = "idle" | "sending" | "success" | "error";

const COOLDOWN_MS = 60_000; // دقيقة
const STORAGE_KEY = "last-sent-at";

const getRemainingSeconds = (): number => {
  const last = Number(localStorage.getItem(STORAGE_KEY));
  if (!last) return 0;
  const remaining = COOLDOWN_MS - (Date.now() - last);
  return remaining > 0 ? Math.ceil(remaining / 1000) : 0;
};

const text = {
  en: {
    name: "Enter name...",
    email: "Enter email...",
    message: "Enter message...",
    send: "Send",
    sending: "Sending...",
    wait: (s: number) => `Wait ${s}s`,
    success: "Message sent successfully!",
    error: "Something went wrong, please try again.",
    emailInvalid: "Please enter a valid Gmail address (e.g. name@gmail.com).",
  },
  ar: {
    name: "اسمك",
    email: "بريدك الإلكتروني",
    message: "رسالتك",
    send: "إرسال",
    sending: "جاري الإرسال...",
    wait: (s: number) => `انتظر ${s} ثانية`,
    success: "تم إرسال الرسالة بنجاح!",
    error: "حصل خطأ، حاول مرة تانية.",
    emailInvalid: "من فضلك أدخل بريد جيميل صحيح (مثال: name@gmail.com).",
  },
};

function ContactForm() {
  const {languageMood} = useLanguage();
  const t = text[languageMood];
  const [status, setStatus] = useState<Status>("idle");
  const [cooldown, setCooldown] = useState<number>(getRemainingSeconds);
  const isCoolingDown = cooldown > 0;
  const [email, SetEmail] = useState<string>("");
  const matchEmail = /^[\w.+-]+@gmail\.com$/i;
  const emailValid = matchEmail.test(email);

  useEffect(() => {
    if (!isCoolingDown) return;
    const timer = setInterval(() => {
      setCooldown(getRemainingSeconds());
    }, 1000);
    return () => clearInterval(timer);
  }, [isCoolingDown]);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!emailValid) return;

    if (getRemainingSeconds() > 0) {
      setCooldown(getRemainingSeconds());
      return;
    }

    const form = e.currentTarget;
    const data = new FormData(form);

    if (data.get("website")) return; // honeypot

    setStatus("sending");

    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          name: data.get("name"),
          email: data.get("email"),
          message: data.get("message"),
        },
        {publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY},
      );

      localStorage.setItem(STORAGE_KEY, String(Date.now()));
      setCooldown(getRemainingSeconds());
      setStatus("success");
      form.reset();
    } catch (err) {
      console.error(err);
      setStatus("error");
    }
  };

  const inputClass =
    "w-full p-3 rounded-lg bg-(--bg-900) text-(--text) border-2 border-(--bg-600)/40 outline-none focus:border-(--text) transition";

  const isDisabled = status === "sending" || cooldown > 0;

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-3 max-w-full flex-1/2">
      <input name="name" required placeholder={t.name} className={inputClass} />
      <div className="email">
        <input
          name="email"
          type="email"
          value={email}
          onChange={(e) => SetEmail(e.target.value)}
          required
          placeholder={t.email}
          data-invalid={(!emailValid && email !== "") || undefined}
          className={`${inputClass} data-invalid:border-red-600`}
        />
        {email !== "" && !emailValid && (
          <i className="text-red-600 text-[12px] font-bold">{t.emailInvalid}</i>
        )}
      </div>

      <textarea
        name="message"
        required
        rows={8}
        placeholder={t.message}
        className={`resize-none ${inputClass}`}
      />

      <input
        name="website"
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
      />

      <button
        type="submit"
        disabled={isDisabled}
        className="p-3 rounded-lg bg-(--text) text-(--bg-900) disabled:opacity-50 disabled:cursor-not-allowed transition duration-300 flex items-center justify-center gap-1.25 hover:bg-(--text)/80">
        <span className="font-bold">
          {status === "sending"
            ? t.sending
            : cooldown > 0
              ? t.wait(cooldown)
              : t.send}
        </span>
        {status === "sending" && (
          <FontAwesomeIcon icon={faCircleNotch} color="#0593ffff" spin />
        )}
        {status === "error" && (
          <FontAwesomeIcon icon={faCircleExclamation} color="#ff5252ff" />
        )}
        {status !== "sending" && status !== "error" && status === "idle" && (
          <FontAwesomeIcon icon={faPaperPlane} />
        )}
      </button>

      {status === "success" && <p role="status">{t.success}</p>}
      {status === "error" && <p role="alert">{t.error}</p>}
    </form>
  );
}

export default ContactForm;
