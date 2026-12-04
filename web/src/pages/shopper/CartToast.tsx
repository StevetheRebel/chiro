import { useEffect, useState } from "react";
import { Toast } from "radix-ui";

export function CartToast() {
  const [notification, setNotification] = useState<{
    id: number;
    message: string;
  }>();

  useEffect(() => {
    function showNotification(event: Event) {
      const message = (event as CustomEvent<string>).detail;
      setNotification((current) => ({ id: (current?.id ?? 0) + 1, message }));
    }
    window.addEventListener("chiro:cart-notification", showNotification);
    window.addEventListener("chiro:shopper-notification", showNotification);
    return () => {
      window.removeEventListener("chiro:cart-notification", showNotification);
      window.removeEventListener(
        "chiro:shopper-notification",
        showNotification,
      );
    };
  }, []);

  return (
    <Toast.Provider
      label="Shopping updates"
      duration={3000}
      swipeDirection="right"
    >
      {notification && (
        <Toast.Root
          key={notification.id}
          type="foreground"
          className="rounded-full bg-ink px-5 py-3 text-center text-sm font-semibold text-market-paper shadow-lg motion-safe:data-[state=open]:animate-in motion-safe:data-[state=open]:fade-in-0 motion-safe:data-[state=open]:slide-in-from-bottom-2"
        >
          <Toast.Title>{notification.message}</Toast.Title>
        </Toast.Root>
      )}
      <Toast.Viewport
        label="Shopping notifications ({hotkey})"
        className="fixed top-[calc(5.5rem+env(safe-area-inset-top))] left-1/2 z-50 w-max max-w-[calc(100%-2rem)] -translate-x-1/2 outline-none"
      />
    </Toast.Provider>
  );
}
