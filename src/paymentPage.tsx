
import { useEffect, useState } from 'react'
import {
  Check,
  Copy,
  Heart,
  ShieldCheck,
  Smartphone,
} from 'lucide-react'

type PaymentMethod = {
  id: string
  name: string
  number: string
  image: string
  logo: string
  accent: string
}

type Language = 'my' | 'en'

const copy = {
  my: {
    securePayment: 'လုံခြုံသော ငွေပေးချေမှု',
    eyebrow: 'အိမ်မွေးတိရစ္ဆာန်လေးများအတွက် ချစ်ခြင်းဖြင့်',
    title: 'ငွေပေးချေမည်',
    intro: 'Paws Cloud Pet Show ကို အားပေးရန် သင်နှစ်သက်ရာ ငွေပေးချေမှုနည်းလမ်းကို ရွေးချယ်ပါ။',
    selectMethod: 'ငွေပေးချေမှုနည်းလမ်း ရွေးချယ်ပါ',
    chooseOption: 'အောက်ပါနည်းလမ်းများထဲမှ တစ်ခုကို ရွေးချယ်ပါ',
    paymentMethods: 'ငွေပေးချေမှုနည်းလမ်းများ',
    accountDetails: 'အကောင့်အချက်အလက်',
    verifyRecipient: 'ငွေလွှဲမီ လက်ခံသူအချက်အလက် မှန်ကန်ကြောင်း စစ်ဆေးပါ',
    accountName: 'အကောင့်အမည်',
    bankAccount: 'AYA ဘဏ်အကောင့်',
    mobileNumber: 'ဖုန်းနံပါတ်',
    copied: 'ကူးယူပြီးပါပြီ',
    copy: 'ကူးယူမည်',
    accountNumber: 'အကောင့်နံပါတ်',
    phoneNumber: 'ဖုန်းနံပါတ်',
    help: 'ငွေပေးချေမှုအက်ပ်ကို ဖွင့်ပြီး QR ကုဒ်ကို စကင်ဖတ်ပါ။ ငွေမပေးမီ လက်ခံသူအချက်အလက်ကို အတည်ပြုပါ။',
    scanToPay: 'စကင်ဖတ်၍ ငွေပေးချေပါ',
    alwaysVerify: 'ငွေပေးချေမှုကို အတည်မပြုမီ လက်ခံသူအချက်အလက်ကို အမြဲစစ်ဆေးပါ။',
    thanks: 'Paws Cloud ကို အားပေးသည့်အတွက် ကျေးဇူးတင်ပါသည်',
    questions: 'မေးမြန်းလိုပါက ဖုန်းခေါ်ဆိုပါ',
    methods: {
      aya: 'AYA Pay ဖြင့် စကင်ဖတ်ပါ',
      kpay: 'KBZPay ဖြင့် စကင်ဖတ်ပါ',
      bank: 'AYA Mobile Banking ဖြင့် စကင်ဖတ်ပါ',
    },
    notes: {
      aya: 'Shwe Aein San · 9739 ဖြင့်ဆုံးသည်',
      kpay: 'Shwe Aein San · 9739 ဖြင့်ဆုံးသည်',
      bank: 'Shwe Aein San · AYA Bank PCL',
    },
  },
  en: {
    securePayment: 'Secure payment',
    eyebrow: 'MADE WITH LOVE FOR PETS',
    title: 'Make a payment',
    intro: 'Choose your preferred payment method to support Paws Cloud Pet Show.',
    selectMethod: 'Select payment method',
    chooseOption: 'Choose one of the options below',
    paymentMethods: 'Payment methods',
    accountDetails: 'Account details',
    verifyRecipient: 'Make sure the recipient matches before sending',
    accountName: 'Account name',
    bankAccount: 'AYA Bank account',
    mobileNumber: 'Mobile number',
    copied: 'Copied',
    copy: 'Copy',
    accountNumber: 'account number',
    phoneNumber: 'phone number',
    help: 'Open your payment app, scan the QR code, and confirm the recipient details before paying.',
    scanToPay: 'Scan to pay',
    alwaysVerify: 'Always verify the recipient before confirming your payment.',
    thanks: 'Thank you for supporting Paws Cloud',
    questions: 'Questions? Call',
    methods: {
      aya: 'Scan with AYA Pay',
      kpay: 'Scan with KBZPay',
      bank: 'Scan with AYA Mobile Banking',
    },
    notes: {
      aya: 'Shwe Aein San · ending in 9739',
      kpay: 'Shwe Aein San · ending in 9739',
      bank: 'Shwe Aein San · AYA Bank PCL',
    },
  },
} as const

const methods: PaymentMethod[] = [
  {
    id: 'aya',
    name: 'AYA Pay',
    number: '09784759739',
    image:
      'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202026-11-12%20at%2012.28.22%E2%80%AFPM-ojG9UgiPfr17wXPboezx0jscwiv9yY.png',
    logo:
      'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-OAyBSFRuicRFWFXvpm1iL37cnUpwOr.png',
    accent: 'aya',
  },
  {
    id: 'kpay',
    name: 'KBZPay',
    number: '09784759739',
    image:
      'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/telegram-cloud-photo-size-5-6318981814499873932-y-NpprMZslp8v29Zh0jeeW26Cdwqmv3l.jpg',
    logo:
      'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-F00a8lk5Br7rVdoC2QEeA8A9fPrVzg.png',
    accent: 'kpay',
  },
  {
    id: 'bank',
    name: 'AYA Banking',
    number: '40032601633',
    image:
      'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202026-11-12%20at%2012.27.46%E2%80%AFPM-2JkDTJQHjkf53YPx36DFaSL8BgDOVi.png',
    logo:
      'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-Z4KERZKsq0MPj8Txs3FygxhRHTyLXM.png',
    accent: 'bank',
  },
]

export default function Page() {
  const [language, setLanguage] = useState<Language>('my')
  const [selected, setSelected] = useState(methods[0])
  const [copied, setCopied] = useState(false)
  const t = copy[language]

  useEffect(() => {
    document.documentElement.lang = language === 'my' ? 'my' : 'en'
  }, [language])

  async function copyNumber() {
    try {
      await navigator.clipboard.writeText(selected.number)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false)
    }
  }

  return (
    <main className="payment-page">
      <header className="topbar">
        <a className="brand" href="#top" aria-label="Paws Cloud home">
          <img
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/telegram-peer-photo-size-5-6237702891317695246-1-0-0-kHSb2ERD19B8GiT1fmPkhW5QFj1Uii.jpg"
            alt="Paws Cloud Pet Supplies & Accessories"
            className="brand-logo"
          />
          <span>
            <strong>PAWS CLOUD</strong>
            <small>Pet Supplies & Accessories</small>
          </span>
        </a>

        <div className="topbar-actions">
          <div className="language-switcher" role="group" aria-label="Language">
            <button
              type="button"
              className={language === 'my' ? 'is-active' : ''}
              onClick={() => setLanguage('my')}
              aria-pressed={language === 'my'}
            >
              မြန်မာ
            </button>
            <button
              type="button"
              className={language === 'en' ? 'is-active' : ''}
              onClick={() => setLanguage('en')}
              aria-pressed={language === 'en'}
            >
              EN
            </button>
          </div>

          <span className="secure-label">
            <ShieldCheck aria-hidden="true" />
            {t.securePayment}
          </span>
        </div>
      </header>

      <section className="checkout-shell" id="top">
        <div className="intro">
          <img
            className="intro-sticker intro-wallet"
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-9U8EfirwLT4TRFnmztXvXKl0NTCoox.png"
            alt=""
          />

          <img
            className="intro-sticker intro-thanks"
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-FlzY9aqQ9n67Jyk4rZ8e4o54xKpGY8.png"
            alt=""
          />

          <span className="eyebrow">
            <Heart aria-hidden="true" />
            {t.eyebrow}
          </span>

          <h1>{t.title}</h1>
          <p>{t.intro}</p>
        </div>

        <div className="checkout-grid">
          <section className="payment-panel" aria-labelledby="method-heading">
            <div className="section-heading">
              <span className="step-number">01</span>
              <div>
                <h2 id="method-heading">{t.selectMethod}</h2>
                <p>{t.chooseOption}</p>
              </div>
            </div>

            <div
              className="method-list"
              role="group"
              aria-label={t.paymentMethods}
            >
              {methods.map((method) => (
                <button
                  key={method.id}
                  type="button"
                  className={`method-option ${
                    selected.id === method.id ? 'is-selected' : ''
                  }`}
                  onClick={() => {
                    setSelected(method)
                    setCopied(false)
                  }}
                  aria-pressed={selected.id === method.id}
                >
                  <span className={`method-mark ${method.accent}`}>
                    <img
                      src={method.logo}
                      alt=""
                      className="method-logo"
                    />
                  </span>

                  <span className="method-copy">
                    <strong>{method.name}</strong>
                    <small>{t.methods[method.id as keyof typeof t.methods]}</small>
                  </span>

                  <span
                    className={`radio-indicator ${
                      selected.id === method.id ? 'checked' : ''
                    }`}
                  >
                    {selected.id === method.id && (
                      <Check aria-hidden="true" />
                    )}
                  </span>
                </button>
              ))}
            </div>

            <div className="account-box">
              <div className="account-heading">
                <span className="step-number">02</span>
                <div>
                  <h2>{t.accountDetails}</h2>
                  <p>{t.verifyRecipient}</p>
                </div>
              </div>

              <div className="account-row">
                <span>{t.accountName}</span>
                <strong>Shwe Aein San</strong>
              </div>

              <div className="account-row">
                <span>
                  {selected.id === 'bank'
                    ? t.bankAccount
                    : t.mobileNumber}
                </span>
                <strong>{selected.number}</strong>
              </div>

              <button
                className="copy-button"
                type="button"
                onClick={copyNumber}
                aria-live="polite"
              >
                {copied ? (
                  <Check aria-hidden="true" />
                ) : (
                  <Copy aria-hidden="true" />
                )}
                {copied
                  ? t.copied
                  : `${t.copy} ${selected.name} ${
                      selected.id === 'bank'
                        ? t.accountNumber
                        : t.phoneNumber
                    }`}
              </button>
            </div>

            <div className="help-note">
              <Smartphone aria-hidden="true" />
              <p>
                {t.help}
              </p>

              <img
                className="note-sticker"
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-UhF2TVi5Smx1LbXXfQtK0wGg566Rsi.png"
                alt=""
              />
            </div>
          </section>

          <aside
            className="qr-panel"
            aria-label={`${selected.name} payment QR code`}
          >
            <div className="qr-topline">
              <span className="step-number light">03</span>
              <div>
                <h2>{t.scanToPay}</h2>
                <p>{t.methods[selected.id as keyof typeof t.methods]}</p>
              </div>
            </div>

            <div className="qr-frame">
              <img
                key={selected.image}
                src={selected.image}
                alt={`${selected.name} QR code for Shwe Aein San`}
                className="qr-image"
              />
            </div>

            <div className="qr-recipient">
              <span className="recipient-avatar">S</span>
              <div>
                <strong>Shwe Aein San</strong>
                <small>{t.notes[selected.id as keyof typeof t.notes]}</small>
              </div>
            </div>

            <div className="qr-footnote">
              <ShieldCheck aria-hidden="true" />
              <span>
                {t.alwaysVerify}
              </span>
            </div>
          </aside>
        </div>

        <footer className="page-footer">
          <span>{t.thanks}</span>
          <span>
            {t.questions} <a href="tel:09784759739">09784759739</a>
          </span>
        </footer>
      </section>
    </main>
  )
}
