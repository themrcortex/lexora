import { useEffect, useState } from "react";
import type { Props } from ".";
export function Offline({ t }: Pick<Props, "t">) {
  const [cache, S] = useState(false),
    [update, U] = useState(false);
  useEffect(() => {
    let live = true;
    const check = () =>
      navigator.serviceWorker?.ready.then((reg) => {
        if (live) {
          S(!!reg.active);
          U(!!reg.waiting);
        }
      });
    check();
    const i = setInterval(check, 3000);
    return () => {
      live = false;
      clearInterval(i);
    };
  }, []);
  return (
    <p>
      {cache
        ? t("کش آفلاین آماده است", "Offline cache ready")
        : t("آمادگی آفلاین تأیید نشده", "Offline status unknown")}
      {update &&
        t(
          " • برای به‌روزرسانی همه تب‌ها را ببندید",
          " • Close all tabs to update",
        )}
    </p>
  );
}
