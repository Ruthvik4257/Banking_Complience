import { useEffect, useRef, useState } from 'react';
import Marquee from 'react-fast-marquee';
import { maskAccount, maskIFSC } from './maskingEngine';
import { JAVA_SOURCE } from './javaSource';

interface LedgerEntry {
  id: string;
  time: string;
  message: string;
}

function formatTime(): string {
  return new Date().toTimeString().slice(0, 8);
}

export default function App() {
  const [accountInput, setAccountInput] = useState('');
  const [ifscInput, setIfscInput] = useState('');
  const [maskedAccount, setMaskedAccount] = useState('');
  const [maskedIFSC, setMaskedIFSC] = useState('');
  const [ledger, setLedger] = useState<LedgerEntry[]>([]);
  const prevAccount = useRef('');
  const prevIfsc = useRef('');

  useEffect(() => {
    const masked = maskAccount(accountInput);
    setMaskedAccount(masked);

    if (accountInput.trim() && masked !== prevAccount.current) {
      prevAccount.current = masked;
      setLedger((prev) => [
        {
          id: `acct-${Date.now()}`,
          time: formatTime(),
          message: `ACCOUNT MASKED SUCCESSFULLY -> ${masked}`,
        },
        ...prev,
      ].slice(0, 40));
    }
    if (!accountInput.trim()) {
      prevAccount.current = '';
    }
  }, [accountInput]);

  useEffect(() => {
    const masked = maskIFSC(ifscInput);
    setMaskedIFSC(masked);

    if (ifscInput.trim() && masked !== prevIfsc.current) {
      prevIfsc.current = masked;
      setLedger((prev) => [
        {
          id: `ifsc-${Date.now()}`,
          time: formatTime(),
          message: `IFSC MASKED SUCCESSFULLY -> ${masked}`,
        },
        ...prev,
      ].slice(0, 40));
    }
    if (!ifscInput.trim()) {
      prevIfsc.current = '';
    }
  }, [ifscInput]);

  return (
    <div className="min-h-screen">
      <header className="border-b border-ink bg-paper">
        <div className="mx-auto max-w-screen-xl border-x border-ink">
          <div className="grid grid-cols-3 items-end border-b border-ink px-6 py-4">
            <p className="font-mono text-xs uppercase tracking-widest text-inkSecondary">
              VOL. XIX // NO. 04
            </p>
            <h1 className="text-center font-headline text-3xl font-black uppercase tracking-tight md:text-5xl">
              THE COMPLIANCE CHRONICLE
            </h1>
            <p className="text-right font-mono text-xs uppercase tracking-widest text-inkSecondary">
              2026 EDITION
            </p>
          </div>

          <div className="border-b border-ink bg-ink text-paper">
            <Marquee speed={40} gradient={false} pauseOnHover>
              <span className="mx-8 font-mono text-xs uppercase tracking-widest">
                COMPLIANCE NOTICE: PS-19 DATA MINIMISATION ENFORCED... ACCOUNT RECORD SHIELD ACTIVATED...
              </span>
              <span className="mx-8 font-mono text-xs uppercase tracking-widest">
                COMPLIANCE NOTICE: PS-19 DATA MINIMISATION ENFORCED... ACCOUNT RECORD SHIELD ACTIVATED...
              </span>
            </Marquee>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-screen-xl border-x border-ink">
        <div className="grid lg:grid-cols-12">
          <section className="col-span-12 border-b border-ink p-6 lg:col-span-4 lg:border-b-0 lg:border-r">
            <h2 className="mb-4 font-headline text-xl font-bold uppercase tracking-wide">
              Data Minimisation Brief
            </h2>

            <p className="drop-cap mb-4 text-justify text-sm leading-relaxed text-ink">
              Under Directive PS-19, financial institutions must enforce strict data minimisation
              on customer account identifiers before any downstream display, audit export, or
              third-party transmission. Account numbers may contain formatting separators such as
              hyphens or spaces; these structural characters must remain visible while all but the
              final four alphanumeric positions are obscured with the mask character X.
            </p>

            <p className="mb-4 text-justify text-sm leading-relaxed text-inkSecondary">
              Indian Financial System Codes follow an eleven-character alphanumeric standard. The
              leading four-character bank prefix (e.g., SBIN) shall remain exposed so customers may
              confirm their destination institution. All subsequent alphanumeric positions are masked.
              Over-masking of separators is prohibited.
            </p>

            <div className="border border-ink p-4">
              <h3 className="mb-2 font-mono text-xs uppercase tracking-widest">OOP Architecture</h3>
              <ul className="space-y-2 font-mono text-xs leading-relaxed text-inkSecondary">
                <li>MaskingStrategy — interface contract</li>
                <li>AbstractMasker — shared mask character + utilities</li>
                <li>AccountNumberMasker — backward loop, tail-4 reveal</li>
                <li>IfscMasker — forward loop, prefix-4 reveal</li>
              </ul>
            </div>
          </section>

          <section className="col-span-12 lg:col-span-8">
            <div className="grid-cell panel-hover border-t-0">
              <h2 className="mb-4 font-headline text-lg font-bold uppercase">
                Live Masking Sandbox
              </h2>

              <div className="mb-6">
                <label htmlFor="account" className="mb-1 block font-mono text-xs uppercase tracking-widest text-inkSecondary">
                  Account Number
                </label>
                <input
                  id="account"
                  type="text"
                  className="editorial-input"
                  placeholder="1234-5678-9012"
                  value={accountInput}
                  onChange={(e) => setAccountInput(e.target.value)}
                  autoComplete="off"
                />
                <p className="mt-2 font-mono text-xs uppercase tracking-widest text-inkSecondary">
                  Masked Output
                </p>
                <div className="result-box mt-1">
                  {maskedAccount || '— enter account number —'}
                </div>
              </div>

              <div>
                <label htmlFor="ifsc" className="mb-1 block font-mono text-xs uppercase tracking-widest text-inkSecondary">
                  IFSC Code
                </label>
                <input
                  id="ifsc"
                  type="text"
                  className="editorial-input"
                  placeholder="SBIN0004321"
                  value={ifscInput}
                  onChange={(e) => setIfscInput(e.target.value)}
                  autoComplete="off"
                />
                <p className="mt-2 font-mono text-xs uppercase tracking-widest text-inkSecondary">
                  Masked Output
                </p>
                <div className="result-box mt-1">
                  {maskedIFSC || '— enter IFSC code —'}
                </div>
              </div>
            </div>

            <div className="grid-cell panel-hover">
              <h2 className="mb-3 font-headline text-lg font-bold uppercase">
                The Java Architecture Viewer
              </h2>
              <p className="mb-3 text-sm text-inkSecondary">
                Production-grade OOP implementation — Interface, Abstraction, Polymorphism.
              </p>
              <pre className="max-h-80 overflow-auto border border-ink bg-paper p-4 font-mono text-xs leading-relaxed">
                <code>{JAVA_SOURCE}</code>
              </pre>
            </div>

            <div className="grid-cell">
              <h2 className="mb-3 font-headline text-lg font-bold uppercase">
                Transaction Audit Ledger
              </h2>

              <div className="audit-warning mb-4">
                SECURITY AUDIT: UNMASKED CLEAR-TEXT STRINGS PURGED FROM MEMORY — ZERO LOG RETENTION ENFORCED
              </div>

              <div className="max-h-48 overflow-y-auto border border-ink bg-paper p-4 font-mono text-xs leading-relaxed">
                {ledger.length === 0 ? (
                  <p className="text-inkSecondary">
                    Awaiting masking events. Type in the sandbox above to append ledger entries.
                  </p>
                ) : (
                  ledger.map((entry) => (
                    <p key={entry.id} className="mb-1">
                      <span className="text-inkSecondary">[{entry.time}]</span>{' '}
                      {entry.message}
                    </p>
                  ))
                )}
              </div>
            </div>
          </section>
        </div>
      </main>

      <footer className="mx-auto max-w-screen-xl border border-t-0 border-ink px-6 py-3">
        <p className="text-center font-mono text-xs uppercase tracking-widest text-inkSecondary">
          PS-19 Compliance Visualizer — com.compliance.masking
        </p>
      </footer>
    </div>
  );
}
