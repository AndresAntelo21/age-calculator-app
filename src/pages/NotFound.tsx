import { Link } from "react-router";
import { useTranslation } from "react-i18next";
import ThemeSwitcher from "@/features/theme/ui/ThemeSwitcher/ThemeSwitcher";

export default function NotFound() {
  const { t } = useTranslation(["common"]);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-background px-4 text-center text-gray-900 dark:text-gray-100">
      <div className="absolute top-4 right-4">
        <ThemeSwitcher />
      </div>
      <p className="text-sm font-medium tracking-wide uppercase opacity-60">
        404
      </p>
      <h1 className="text-3xl font-bold">{t("notFound.title")}</h1>
      <p className="max-w-sm opacity-70">{t("notFound.description")}</p>
      <Link
        to="/"
        className="mt-2 underline underline-offset-4 hover:opacity-80"
      >
        {t("notFound.goHome")}
      </Link>
    </div>
  );
}
