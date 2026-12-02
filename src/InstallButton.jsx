import { useEffect, useState } from 'react';

export default function InstallButton() {
  const [installPrompt, setInstallPrompt] = useState(null);
  const [installed, setInstalled] = useState(false);
  const [isIOS, setIsIOS] = useState(false);
  const [showIOSHelp, setShowIOSHelp] = useState(false);

  useEffect(() => {
    const iosDevice =
      /iphone|ipad|ipod/i.test(window.navigator.userAgent);

    setIsIOS(iosDevice);

    const standalone =
      window.matchMedia('(display-mode: standalone)').matches ||
      window.navigator.standalone === true;

    if (standalone) {
      setInstalled(true);
    }

    const handleInstallPrompt = (event) => {
      event.preventDefault();
      setInstallPrompt(event);
    };

    const handleInstalled = () => {
      setInstalled(true);
      setInstallPrompt(null);
    };

    window.addEventListener(
      'beforeinstallprompt',
      handleInstallPrompt
    );

    window.addEventListener(
      'appinstalled',
      handleInstalled
    );

    return () => {
      window.removeEventListener(
        'beforeinstallprompt',
        handleInstallPrompt
      );

      window.removeEventListener(
        'appinstalled',
        handleInstalled
      );
    };
  }, []);

  async function installApp() {
    if (installPrompt) {
      await installPrompt.prompt();

      const choice = await installPrompt.userChoice;

      if (choice.outcome === 'accepted') {
        setInstalled(true);
      }

      setInstallPrompt(null);
      return;
    }

    if (isIOS) {
      setShowIOSHelp(true);
    }
  }

  if (installed) {
    return null;
  }

  if (!installPrompt && !isIOS) {
    return null;
  }

  return (
    <>
      <button
        type="button"
        className="primary"
        onClick={installApp}
      >
        Shyiramo App
      </button>

      {showIOSHelp && (
        <div className="install-help">
          <div>
            <button
              type="button"
              className="x"
              onClick={() => setShowIOSHelp(false)}
            >
              ✕
            </button>

            <h2>Shyiramo Mwarimu Connect</h2>

            <p>
              Muri Safari, kanda Share, hanyuma uhitemo
              <strong> Add to Home Screen</strong>.
            </p>
          </div>
        </div>
      )}
    </>
  );
}
