import { useEffect, useState } from 'react';

export default function InstallButton() {
  const [installPrompt, setInstallPrompt] = useState(null);
  const [installed, setInstalled] = useState(false);

  useEffect(() => {
    const isInstalled =
      window.matchMedia('(display-mode: standalone)').matches ||
      window.navigator.standalone === true;

    setInstalled(isInstalled);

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
      await installPrompt.userChoice;
      setInstallPrompt(null);
      return;
    }

    const isIOS =
      /iphone|ipad|ipod/i.test(navigator.userAgent);

    if (isIOS) {
      alert(
        'Kanda Share muri Safari, hanyuma uhitemo Add to Home Screen.'
      );
      return;
    }

    alert(
      'Kanda utudomo 3 twa browser, uhitemo Install app cyangwa Add to Home screen.'
    );
  }

  if (installed) {
    return null;
  }

  return (
    <button
      type="button"
      className="primary"
      onClick={installApp}
    >
      Shyiramo App
    </button>
  );
}
