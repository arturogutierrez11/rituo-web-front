import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Eliminar tu cuenta | rituo",
  description:
    "Cómo pedir la eliminación de tu cuenta de rituo y qué pasa con tus datos.",
};

const MAILTO =
  "mailto:hello@rituo.io?subject=Eliminar%20mi%20cuenta%20de%20rituo";

/** Public page linked from the Google Play listing: how to have an account and its data deleted. */
export default function DeleteAccountPage() {
  return (
    <main className="legal-public legal-public--text">
      <header className="legal-public__header">
        <Link className="admin-brand" href="/">
          <span className="admin-brand__word">rituo</span>
          <span className="admin-brand__dot" />
        </Link>
        <div>
          <span>App rituo</span>
          <h1>Eliminar tu cuenta</h1>
          <p>Cómo pedirlo y qué pasa con tus datos.</p>
        </div>
      </header>

      <article className="legal-public__article">
        <section>
          <h2>Desde la app</h2>
          <ol>
            <li>Abrí rituo e iniciá sesión.</li>
            <li>Entrá a Perfil y buscá los datos de tu cuenta.</li>
            <li>Tocá &ldquo;Eliminar cuenta&rdquo; y confirmá.</li>
            <li>
              Si tenés una tarjeta rituo vinculada, la app puede pedirte que la
              apoyes para confirmar que sos vos.
            </li>
          </ol>
          <p>La eliminación es definitiva y no se puede deshacer.</p>
        </section>

        <section>
          <h2>Sin la app</h2>
          <p>
            Si ya no tenés la app, o no podés entrar a tu cuenta, escribinos a{" "}
            <a href={MAILTO}>hello@rituo.io</a>{" "}
            desde el email con el que te registraste y con el asunto &ldquo;Eliminar mi cuenta de
            rituo&rdquo;. No hace falta que expliques el motivo. Te respondemos
            dentro de los 5 días hábiles.
          </p>
        </section>

        <section>
          <h2>Qué datos se eliminan</h2>
          <ul>
            <li>Nombre, apellido, email, fecha de nacimiento y contraseña.</li>
            <li>
              Tus rituales y modos, con sus horarios y las apps que elegiste
              bloquear.
            </li>
            <li>Tu historial de sesiones, estadísticas y posición en el ranking.</li>
            <li>El vínculo con tu tarjeta rituo y el nombre que le pusiste.</li>
            <li>Las sesiones iniciadas y los datos de tus dispositivos.</li>
          </ul>
        </section>

        <section>
          <h2>Qué datos se conservan y por cuánto tiempo</h2>
          <ul>
            <li>
              Registros técnicos del servidor, que pueden incluir tu dirección
              IP: hasta 90 días.
            </li>
            <li>
              Si compraste una tarjeta, los datos de esa compra, durante el
              plazo que exigen las normas fiscales.
            </li>
            <li>
              Si reportaste una tarjeta como perdida, su identificador cifrado,
              sin relación con tu cuenta, para que nadie pueda volver a usarla.
            </li>
          </ul>
          <p>
            Cualquier otro dato se elimina en forma definitiva dentro de los 30
            días corridos.
          </p>
        </section>

        <section>
          <h2>Más información</h2>
          <p>
            Podés leer nuestra política de privacidad para{" "}
            <Link href="/legal/politica-de-privacidad-android">Android</Link> o
            para <Link href="/legal/politica-de-privacidad">iPhone</Link>, o{" "}
            <Link href="/soporte">contactar a soporte</Link>.
          </p>
        </section>
      </article>
    </main>
  );
}
