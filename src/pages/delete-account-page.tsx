import { Link } from "react-router-dom";
import { DeletionRequestForm } from "@/features/account-deletion/request-form";

// Usa EXACTAMENTE los nombres que aparecen en tu ficha de Google Play.
const APP_NAME = "GYM+";
const DEVELOPER = "John Sánchez C";
const EMAIL = "gympluscr@gmail.com";

export default function DeleteAccountPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-16">
      <title>{`Eliminar cuenta de ${APP_NAME}`}</title>

      <p className="text-sm font-semibold uppercase tracking-wide text-primary">{APP_NAME}</p>
      <h1 className="mt-2 text-3xl font-bold">Eliminar tu cuenta y tus datos de {APP_NAME}</h1>
      <p className="mt-3 text-foreground/90">
        Esta página es para los usuarios de la aplicación móvil <strong>{APP_NAME}</strong>, desarrollada por{" "}
        {DEVELOPER}. Aquí puedes solicitar la eliminación de tu cuenta de {APP_NAME} y de los datos asociados a
        ella. También puedes iniciar el proceso desde la configuración de tu cuenta dentro de la app.
      </p>

      <div className="mt-8">
        <DeletionRequestForm />
      </div>

      <section className="mt-12 space-y-3">
        <h2 className="text-xl font-semibold">Cómo funciona</h2>
        <ol className="list-decimal space-y-2 pl-6 text-foreground/90">
          <li>Ingresa arriba el correo electrónico vinculado a tu cuenta de {APP_NAME} y envía la solicitud.</li>
          <li>
            Recibirás un correo con un enlace de confirmación. Debes abrirlo dentro de los <strong>15 minutos</strong>{" "}
            siguientes.
          </li>
          <li>Al confirmar, tu cuenta entra en un periodo de procesamiento de <strong>30 días</strong>.</li>
          <li>Al terminar ese periodo, tus datos personales se eliminan o se anonimizan de forma irreversible.</li>
        </ol>
      </section>

      <section className="mt-10 space-y-3">
        <h2 className="text-xl font-semibold">Qué datos se eliminan</h2>
        <ul className="list-disc space-y-1 pl-6 text-foreground/90">
          <li>Nombre y apellidos.</li>
          <li>Correo electrónico y contraseña.</li>
          <li>Foto de perfil.</li>
          <li>Los detalles y comentarios de tus solicitudes de rutina.</li>
          <li>Los registros de dispositivos y los tokens de notificaciones asociados a tu cuenta.</li>        </ul>
      </section>

      <section className="mt-10 space-y-3">
        <h2 className="text-xl font-semibold">Qué datos se conservan</h2>
        <p className="text-foreground/90">
          Tus datos de entrenamiento (splits, rutinas, ejercicios, series, repeticiones y pesos) y tus mediciones se
          conservan <strong>sin ningún dato que te identifique</strong>, por lo que ya no pueden vincularse contigo.
          Los usamos únicamente con fines estadísticos y de mejora del servicio. Las copias de seguridad de nuestro
          proveedor de base de datos pueden contener datos por un periodo limitado, hasta que se renuevan.
        </p>
      </section>

      <p className="mt-10 text-sm text-muted-foreground">
        ¿Dudas sobre este proceso? Escríbenos a{" "}
        <a className="text-primary underline" href={`mailto:${EMAIL}`}>
          {EMAIL}
        </a>{" "}
        o consulta nuestra{" "}
        <Link to="/privacidad" className="text-primary underline">
          política de privacidad
        </Link>
        .
      </p>
    </div>
  );
}
