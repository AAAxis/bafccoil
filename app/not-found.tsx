import { routes } from "@/content/nav";
import { ButtonLink } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="container-site section flex min-h-[60vh] flex-col items-center justify-center text-center">
      <p className="text-7xl font-extrabold text-primary">404</p>
      <h1 className="mt-4">העמוד לא נמצא</h1>
      <p className="mt-3 max-w-md text-muted">הקישור שהגעתם אליו אינו קיים יותר. נשמח לעזור לכם למצוא את מה שחיפשתם.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <ButtonLink href={routes.home} arrow>
          חזרה לדף הבית
        </ButtonLink>
        <ButtonLink href={routes.services} variant="outline">
          לשירותי המשרד
        </ButtonLink>
      </div>
    </section>
  );
}
