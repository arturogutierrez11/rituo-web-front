import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Política de privacidad | Rituo",
  description:
    "Política de Privacidad de Rituo para iPhone y Android, versión 1.2.",
};

const PREVIOUS_VERSION_PDF = "/legal/politica-de-privacidad-1.1.pdf";
const Mail = () => <a href="mailto:hello@rituo.io">hello@rituo.io</a>;

function Table({ head, rows }: { head: string[]; rows: ReactNode[][] }) {
  return (
    <div className="legal-public__table">
      <table>
        <thead>
          <tr>
            {head.map((cell) => (
              <th key={cell} scope="col">
                {cell}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i}>
              {row.map((cell, j) => (
                <td key={j}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function PrivacyPolicyPage() {
  return (
    <main className="legal-public legal-public--text">
      <header className="legal-public__header">
        <Link className="admin-brand" href="/">
          <span className="admin-brand__word">rituo</span>
          <span className="admin-brand__dot" />
        </Link>
        <div>
          <span>Versión 1.2</span>
          <h1>Política de privacidad</h1>
          <p>
            App rituo para iPhone y Android, y Tarjeta NFC asociada. Publicada el
            15 de diciembre de 2026.
          </p>
        </div>
      </header>

      <article className="legal-public__article">
        <section>
          <h2>1. Responsable del tratamiento</h2>
          <p>
            El responsable del tratamiento de tus datos personales, en los
            términos de la Ley 25.326 de Protección de Datos Personales de la
            República Argentina, es:
          </p>
          <ul>
            <li>Titular: Valentín María Fernández Caride</li>
            <li>Denominación comercial: RITUO</li>
            <li>CUIT: 20-42201792-6 (monotributista)</li>
            <li>
              Domicilio: Bourdet 775, CP 1661, Bella Vista, Buenos Aires,
              Argentina
            </li>
            <li>
              Email de contacto: <Mail />
            </li>
          </ul>
          <p>
            En adelante, nos referimos al responsable como
            &ldquo;RITUO&rdquo; o &ldquo;nosotros&rdquo;.
          </p>
        </section>

        <section>
          <h2>2. Alcance y aceptación</h2>
          <p>
            Esta política describe cómo recolectamos, usamos, guardamos y
            protegemos la información de quienes usan la app rituo para iPhone y
            Android, y la Tarjeta NFC asociada (en conjunto, &ldquo;el
            Servicio&rdquo;).
          </p>
          <p>
            Al registrarte, aceptar los Términos y Condiciones y usar el
            Servicio, aceptás esta política y das tu consentimiento para el
            tratamiento de tus datos, conforme a los artículos 5 y 6 de la Ley
            25.326. Podés revocarlo en cualquier momento, sin efectos
            retroactivos, como se explica en la sección 11.
          </p>
        </section>

        <section>
          <h2>3. Datos que recolectamos</h2>

          <h3>3.1. Tu cuenta</h3>
          <ul>
            <li>Nombre, apellido y email.</li>
            <li>
              Contraseña, si te registrás con email. La guardamos con hash: no
              podemos leerla.
            </li>
            <li>
              Fecha de nacimiento, si la indicás, para validar la edad mínima de
              16 años.
            </li>
            <li>
              En iPhone, si entrás con Apple o Google, el identificador de esa
              cuenta y los datos que autorices compartir.
            </li>
          </ul>

          <h3>3.2. Tu uso del Servicio</h3>
          <ul>
            <li>
              Rituales y modos: nombre, días, horarios, duración, recreos y
              protecciones.
            </li>
            <li>
              Sesiones: inicio, fin, duración y si vinieron de un ritual o de un
              modo. Con ellas calculamos tus estadísticas y tu posición en el
              ranking.
            </li>
            <li>
              Tarjeta NFC: su identificador, que guardamos con hash, y el nombre
              que le pongas.
            </li>
          </ul>
          <p>
            En el ranking, las demás personas te ven como &ldquo;Usuario
            N&rdquo;. Tu nombre solo lo ves vos.
          </p>

          <h3>3.3. Las apps que elegís bloquear</h3>
          <p>Las guardamos en tu cuenta para poder aplicar tus rituales y modos. Lo que guardamos depende de tu teléfono:</p>
          <ul>
            <li>
              <strong>Android:</strong> el nombre y el identificador de cada app
              que elegís bloquear. No enviamos la lista del resto de las apps
              que tenés instaladas.
            </li>
            <li>
              <strong>iPhone:</strong> un código generado por Apple para cada
              app, categoría o sitio. Ese código no nos permite saber de qué app
              o sitio se trata.
            </li>
          </ul>

          <h3>3.4. Tu dispositivo y tus inicios de sesión</h3>
          <ul>
            <li>
              Un identificador del dispositivo, su marca y modelo (en iPhone, el
              nombre del dispositivo), y la versión de la app.
            </li>
            <li>
              La dirección IP desde la que iniciás sesión. Nuestros servidores
              también la registran en forma transitoria con fines de seguridad y
              diagnóstico.
            </li>
          </ul>
          <p>
            Los usamos para mantener tu sesión abierta y proteger tu cuenta, no
            para publicidad.
          </p>

          <h3>3.5. La compra de la Tarjeta</h3>
          <p>
            Si comprás la Tarjeta en rituo.io, te pedimos los datos necesarios
            para cobrarla, enviarla y facturarla. El pago lo procesa Mercado
            Pago: no accedemos a los datos de tu medio de pago ni los guardamos.
          </p>

          <h3>3.6. Lo que no recolectamos</h3>
          <p>
            No recolectamos tu ubicación, contactos, mensajes ni fotos, ni el
            contenido de las apps que usás o de los sitios que visitás. Tampoco
            pedimos documentos de identidad, datos bancarios, información médica
            ni biométrica dentro de la app.
          </p>
        </section>

        <section>
          <h2>4. Para qué usamos tus datos</h2>
          <Table
            head={["Finalidad", "Base legal (Ley 25.326)"]}
            rows={[
              ["Crear y administrar tu cuenta, e identificarte", "Relación contractual"],
              ["Verificar tu email y recuperar tu contraseña", "Relación contractual y consentimiento"],
              ["Aplicar y sincronizar tus rituales, modos, sesiones y Tarjeta", "Relación contractual"],
              ["Vender y enviar la Tarjeta", "Relación contractual"],
              ["Seguridad, prevención de fraude y diagnóstico técnico", "Interés legítimo y obligación legal"],
              ["Responder consultas, reclamos y pedidos sobre tus datos", "Consentimiento y obligación legal"],
            ]}
          />
          <p>
            No usamos tus datos para tomar decisiones automatizadas con efectos
            jurídicos, ni usamos los datos de la app para publicidad.
          </p>
        </section>

        <section>
          <h2>5. Permisos del teléfono</h2>

          <h3>5.1. Android: servicio de accesibilidad</h3>
          <p>
            rituo usa el servicio de accesibilidad de Android para bloquear las
            apps que elegís mientras un ritual o un modo está activo. Con él
            accede a:
          </p>
          <ul>
            <li>
              Qué app está abierta en la pantalla, para cubrirla si elegiste
              bloquearla.
            </li>
            <li>
              Con Modo estricto, el texto que muestran Ajustes, Play Store y el
              instalador de apps, para detectar si se intenta desinstalar rituo.
            </li>
          </ul>
          <p>
            Esa información se usa en el momento y dentro del teléfono: no se
            guarda, no se envía y no se comparte. rituo no lee tus mensajes ni
            lo que hacés dentro de tus otras apps. La app te lo explica y pide
            tu aceptación antes de llevarte a Ajustes, y podés desactivarlo ahí
            cuando quieras.
          </p>

          <h3>5.2. Android: VPN dentro del teléfono</h3>
          <p>
            El bloqueo de contenido sensible en la web es opcional y usa una VPN
            que funciona dentro del teléfono. Revisa el nombre de los sitios que
            tus navegadores quieren abrir y rechaza los que están en la lista de
            contenido adulto, apuestas deportivas y redes sociales.
          </p>
          <p>
            El tráfico no pasa por servidores de RITUO. No guardamos ni
            compartimos los sitios que visitás, y no podemos ver el contenido de
            las páginas ni tus contraseñas.
          </p>

          <h3>5.3. Android: otros permisos</h3>
          <ul>
            <li>NFC, para leer tu Tarjeta.</li>
            <li>
              Alarmas, notificaciones e inicio con el teléfono, para que los
              rituales y recreos empiecen y terminen a horario, y avisarte.
            </li>
          </ul>

          <h3>5.4. iPhone: Tiempo en pantalla y Safari</h3>
          <p>
            En iPhone, rituo usa las herramientas de Apple (Family Controls,
            Managed Settings, Device Activity, Shield Configuration y el
            bloqueador de contenido de Safari). Requieren tu autorización y no
            nos dejan saber qué apps o sitios elegiste ni qué hacés en ellos.
          </p>
        </section>

        <section>
          <h2>6. Proveedores</h2>
          <p>
            Para prestar el Servicio contratamos proveedores que tratan datos
            por nuestra cuenta y bajo nuestras instrucciones (art. 25, Ley
            25.326):
          </p>
          <Table
            head={["Proveedor", "Para qué", "Datos", "País"]}
            rows={[
              ["DigitalOcean", "Servidores y base de datos", "Los de tu cuenta y tu uso", "Estados Unidos"],
              ["Resend", "Envío de emails", "Tu email y el mensaje", "Estados Unidos"],
              ["Vercel", "Alojamiento y estadísticas de rituo.io", "Datos técnicos de la visita al sitio", "Estados Unidos"],
              ["Mercado Pago", "Cobro de la Tarjeta", "Datos del pago", "Argentina"],
              ["Fullarg", "Preparación y envío de la Tarjeta", "Datos de contacto y entrega", "Argentina"],
            ]}
          />
          <p>
            Apple y Google distribuyen la app en sus tiendas y tratan tus datos
            según sus propias políticas.
          </p>
          <p>
            El sitio rituo.io, no la app, usa el píxel de Meta para medir
            nuestras campañas. Meta puede recibir datos técnicos de tu visita al
            sitio.
          </p>
          <p>No vendemos ni alquilamos tus datos personales.</p>
        </section>

        <section>
          <h2>7. Transferencia internacional</h2>
          <p>
            Parte de tus datos se guarda y procesa en Estados Unidos, un país
            que la autoridad argentina no declaró con nivel adecuado de
            protección. La transferencia se apoya en tu consentimiento al
            aceptar esta política, en la ejecución del contrato con vos y en las
            obligaciones de confidencialidad y seguridad de cada proveedor (art.
            12 de la Ley 25.326 y Disposición 60-E/2016 de la AAIP).
          </p>
        </section>

        <section>
          <h2>8. Cuánto tiempo los conservamos</h2>
          <ul>
            <li>
              Cuenta, uso, dispositivos e inicios de sesión: mientras tu cuenta
              esté activa.
            </li>
            <li>
              Después de eliminar tu cuenta: se borran en forma definitiva
              dentro de los 30 días corridos.
            </li>
            <li>Registros técnicos del servidor: hasta 90 días.</li>
            <li>
              Datos de la compra de la Tarjeta: el plazo que exigen las normas
              fiscales.
            </li>
            <li>
              Si reportaste una Tarjeta como perdida: su identificador con hash,
              sin relación con tu cuenta, para que nadie pueda volver a usarla.
            </li>
          </ul>
          <p>
            Cómo hacerlo:{" "}
            <Link href="/legal/eliminar-cuenta">eliminar tu cuenta</Link>.
          </p>
        </section>

        <section>
          <h2>9. Seguridad</h2>
          <ul>
            <li>
              Toda la comunicación entre la app y nuestros servidores va cifrada
              (HTTPS/TLS).
            </li>
            <li>
              Las contraseñas y el identificador de la Tarjeta se guardan con
              hash.
            </li>
            <li>El acceso a la base de datos está restringido.</li>
            <li>Hacemos copias de seguridad periódicas.</li>
          </ul>
          <p>
            Ningún sistema es totalmente inviolable. Si un incidente puede
            afectar tus datos, te avisamos sin demora indebida.
          </p>
        </section>

        <section>
          <h2>10. Edad mínima</h2>
          <p>
            El Servicio es para personas de 16 años o más. Si nos enteramos de
            que una cuenta es de alguien menor, la eliminamos con todos sus
            datos. Si tenés menos de 18 años, al registrarte declarás contar con
            la autorización de tus padres, madres o representantes legales.
          </p>
        </section>

        <section>
          <h2>11. Tus derechos</h2>
          <p>
            Podés, en forma gratuita, acceder a tus datos, corregirlos, pedir
            que los eliminemos, oponerte a un tratamiento, pedir una copia en un
            formato de uso común y revocar tu consentimiento.
          </p>
          <p>
            Escribinos a <Mail /> con tu nombre completo, el email de tu cuenta y
            el derecho que querés ejercer. Respondemos dentro de los 5 días
            hábiles. También podés eliminar tu cuenta desde Perfil, en la app.
          </p>
        </section>

        <section>
          <h2>12. Incidentes de seguridad</h2>
          <p>
            Si un incidente compromete tus datos personales, lo informamos a la
            AAIP dentro de las 72 horas de conocerlo, cuando corresponda, y te
            avisamos si puede afectarte significativamente.
          </p>
        </section>

        <section>
          <h2>13. Cambios a esta política</h2>
          <p>
            Podemos actualizar esta política. La versión vigente está siempre en
            esta página y en la app. Si un cambio es sustancial y puede afectar
            tus derechos, te avisamos por email o dentro de la app con al menos
            30 días de anticipación.
          </p>
          <p>
            Versión anterior:{" "}
            <a href={PREVIOUS_VERSION_PDF}>1.1, del 8 de agosto de 2026 (PDF)</a>.
          </p>
        </section>

        <section>
          <h2>14. Contacto y reclamos</h2>
          <p>
            Para cualquier consulta, escribinos a <Mail />. Si considerás que no
            respetamos tus derechos, podés reclamar ante la Agencia de Acceso a
            la Información Pública (AAIP), Av. Pte. Gral. Julio A. Roca 710,
            Piso 2, CABA, argentina.gob.ar/aaip.
          </p>
        </section>
      </article>
    </main>
  );
}
