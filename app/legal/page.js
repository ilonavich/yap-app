import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import ClientDate from "../../components/ClientDate";

export const metadata = {
  title: "Rechtliches — YAP",
  description:
    "Impressum, Datenschutzerklärung und Nutzungsbedingungen für YAP.",
};

const sections = [
  { id: "impressum", label: "Impressum" },
  { id: "datenschutz", label: "Datenschutz" },
  { id: "nutzungsbedingungen", label: "Nutzungsbedingungen" },
];

function LegalSection({ id, title, children }) {
  return (
    <section id={id} className="scroll-mt-28 border-t border-zinc-200 pt-12 first:border-t-0 first:pt-0 dark:border-zinc-800">
      <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">{title}</h2>
      <div className="prose-legal mt-6 space-y-4 text-zinc-700 dark:text-zinc-300">{children}</div>
    </section>
  );
}

export default function LegalPage() {
  return (
    <div className="flex min-h-full flex-col bg-zinc-50 dark:bg-zinc-950">
      <Header />

      <main className="flex-1 px-4 py-10 sm:px-6 sm:py-12 md:py-16">
        <div className="mx-auto max-w-3xl">
          <p className="text-sm font-medium text-orange-600 dark:text-orange-400">
            Rechtliche Informationen
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-zinc-900 md:text-4xl dark:text-zinc-50">
            Impressum, Datenschutz & Nutzungsbedingungen
          </h1>
          <p className="mt-4 text-zinc-600 dark:text-zinc-400">
            Stand: <ClientDate locale="de-DE" />
          </p>

          <nav
            aria-label="Inhaltsverzeichnis"
            className="mt-8 rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900"
          >
            <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">Inhalt</p>
            <ul className="mt-3 space-y-2 text-sm">
              {sections.map(({ id, label }) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    className="text-orange-600 hover:text-orange-500 dark:text-orange-400"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="mt-12 space-y-12">
            <LegalSection id="impressum" title="Impressum">
              <p>
                Angaben gemäß § 5 Digitale-Dienste-Gesetz (DDG) und § 18 Abs. 2
                Medienstaatsvertrag (MStV):
              </p>
              <p>
                <strong>Ilona Vichnevskaia</strong>
                <br />
                13086 Berlin
                <br />
                Deutschland
              </p>
              <p>
                <strong>Verantwortlich für den Inhalt</strong> nach § 18 Abs. 2 MStV:
                <br />
                Ilona Vichnevskaia, Anschrift wie oben.
              </p>
              <p>
                <strong>Plattform / Angebot:</strong> YAP — kostenlose Vokabel-Lernplattform
                für Deutsch als Fremdsprache (Web-Anwendung).
              </p>
              <p className="text-sm text-zinc-500 dark:text-zinc-400">
                Hinweis: Streitbeilegung — Die Europäische Kommission stellt eine Plattform
                zur Online-Streitbeilegung (OS) bereit:{" "}
                <a
                  href="https://ec.europa.eu/consumers/odr"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-orange-600 hover:underline dark:text-orange-400"
                >
                  https://ec.europa.eu/consumers/odr
                </a>
                . Wir sind nicht verpflichtet und nicht bereit, an
                Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle
                teilzunehmen.
              </p>
            </LegalSection>

            <LegalSection id="datenschutz" title="Datenschutzerklärung">
              <p>
                Der Schutz Ihrer personenbezogenen Daten ist uns wichtig. Diese
                Datenschutzerklärung informiert Sie gemäß Art. 13 und 14
                Datenschutz-Grundverordnung (DSGVO) über die Verarbeitung
                personenbezogener Daten bei der Nutzung von YAP.
              </p>

              <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
                1. Verantwortliche Stelle
              </h3>
              <p>
                Ilona Vichnevskaia, 13086 Berlin, Deutschland
                <br />
                (Kontaktformular:{" "}
                <Link href="/contact" className="text-orange-600 hover:underline dark:text-orange-400">
                  /contact
                </Link>
                ).
              </p>

              <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
                2. Zweck und Umfang der Datenverarbeitung
              </h3>
              <p>
                YAP ist eine Lernanwendung für Vokabeln. Beim Besuch der Website
                werden technisch notwendige Daten durch Ihren Browser übermittelt
                (z. B. IP-Adresse, Datum/Uhrzeit, Browsertyp), soweit dies für den
                Betrieb des Servers erforderlich ist.
              </p>
              <p>
                <strong>Lernfortschritt und eigene Karten:</strong> Fortschritt
                (gelernte Karten, Wiederholungen) und von Ihnen erstellte Vokabeln
                werden lokal in Ihrem Browser gespeichert (
                <em>localStorage</em>). Diese Daten werden nicht an unsere Server
                übertragen und verbleiben auf Ihrem Gerät, bis Sie sie löschen
                (Browser-Daten leeren oder Website-Daten entfernen).
              </p>
              <p>
                <strong>Sprachausgabe:</strong> Wenn Sie die Aussprache-Funktion
                nutzen, kann Ihr Browser Text-to-Speech-Dienste des Betriebssystems
                oder des Browser-Herstellers verwenden. Dabei können je nach
                Einstellung Daten an Drittanbieter (z. B. Google, Apple, Microsoft)
                übermittelt werden. Bitte beachten Sie die Datenschutzhinweise Ihres
                Browsers bzw. Betriebssystems.
              </p>

              <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
                3. Rechtsgrundlage
              </h3>
              <p>
                Die Verarbeitung erfolgt auf Grundlage von Art. 6 Abs. 1 lit. b DSGVO
                (Bereitstellung der von Ihnen gewünschten Lernfunktion) sowie Art. 6
                Abs. 1 lit. f DSGVO (berechtigtes Interesse am sicheren Betrieb der
                Website), soweit technische Logdaten anfallen.
              </p>

              <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
                4. Speicherdauer
              </h3>
              <p>
                Lokal gespeicherte Lerninhalte bleiben bestehen, bis Sie diese in
                Ihrem Browser löschen. Server-Logdaten werden, sofern erhoben, nur so
                lange gespeichert, wie es für Betrieb und Sicherheit erforderlich ist.
              </p>

              <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
                5. Ihre Rechte
              </h3>
              <p>Sie haben gegenüber uns folgende Rechte:</p>
              <ul className="list-disc space-y-1 pl-6">
                <li>Auskunft (Art. 15 DSGVO)</li>
                <li>Berichtigung (Art. 16 DSGVO)</li>
                <li>Löschung (Art. 17 DSGVO)</li>
                <li>Einschränkung der Verarbeitung (Art. 18 DSGVO)</li>
                <li>Datenübertragbarkeit (Art. 20 DSGVO)</li>
                <li>Widerspruch (Art. 21 DSGVO)</li>
                <li>Beschwerde bei einer Aufsichtsbehörde (Art. 77 DSGVO)</li>
              </ul>
              <p>
                Zuständige Aufsichtsbehörde in Berlin: Berliner Beauftragte für
                Datenschutz und Informationsfreiheit, Friedrichstraße 219, 10969
                Berlin,{" "}
                <a
                  href="https://www.datenschutz-berlin.de"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-orange-600 hover:underline dark:text-orange-400"
                >
                  www.datenschutz-berlin.de
                </a>
                .
              </p>

              <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
                6. Cookies
              </h3>
              <p>
                YAP setzt derzeit keine Tracking- oder Marketing-Cookies ein. Soweit
                technisch notwendige Speicherungen im Browser (localStorage) verwendet
                werden, dienen diese ausschließlich Ihrer Lernfunktion auf dem Gerät.
              </p>

              <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
                7. Kontaktformular
              </h3>
              <p>
                Wenn Sie uns über das{" "}
                <Link href="/contact" className="text-orange-600 hover:underline dark:text-orange-400">
                  Kontaktformular
                </Link>{" "}
                schreiben, verarbeiten wir die von Ihnen angegebenen Daten (Name,
                E-Mail, Betreff, Nachricht) ausschließlich zur Bearbeitung Ihrer
                Anfrage. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO. Die Daten
                werden gelöscht, sobald die Anfrage abschließend bearbeitet ist, sofern
                keine gesetzlichen Aufbewahrungspflichten entgegenstehen.
              </p>
            </LegalSection>

            <LegalSection id="nutzungsbedingungen" title="Allgemeine Nutzungsbedingungen">
              <p>
                Mit der Nutzung von YAP akzeptieren Sie die folgenden Bedingungen.
                Bitte lesen Sie diese sorgfältig.
              </p>

              <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
                1. Geltungsbereich
              </h3>
              <p>
                Diese Nutzungsbedingungen gelten für die kostenlose Nutzung der
                Web-Anwendung YAP unter der Verantwortung von Ilona Vichnevskaia.
              </p>

              <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
                2. Leistungsbeschreibung
              </h3>
              <p>
                YAP bietet digitale Lernkarten (Theme Packs) zum Erlernen deutscher
                Vokabeln für englischsprachige Nutzerinnen und Nutzer. Funktionen
                umfassen u. a. Kartenstapel, Lernfortschritt, Aussprache und
                benutzerdefinierte Vokabeln. Ein Anspruch auf bestimmte Inhalte,
                Verfügbarkeit oder fehlerfreie Funktion besteht nicht.
              </p>

              <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
                3. Nutzungsrechte
              </h3>
              <p>
                Die Inhalte (Texte, Gestaltung, Software) sind urheberrechtlich
                geschützt. Ihnen wird ein einfaches, nicht übertragbares Recht zur
                privaten, nicht-kommerziellen Nutzung eingeräumt. Eine Vervielfältigung,
                Weitergabe oder kommerzielle Nutzung ohne vorherige Zustimmung ist
                untersagt.
              </p>

              <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
                4. Pflichten der Nutzerinnen und Nutzer
              </h3>
              <ul className="list-disc space-y-1 pl-6">
                <li>Keine missbräuchliche oder rechtswidrige Nutzung der Plattform</li>
                <li>Keine Störung des technischen Betriebs (z. B. automatisierte Angriffe)</li>
                <li>Eigene Inhalte bei Custom Cards nur mit entsprechenden Rechten anlegen</li>
              </ul>

              <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
                5. Haftung
              </h3>
              <p>
                YAP dient ausschließlich Lernzwecken. Wir übernehmen keine Gewähr für
                die inhaltliche Richtigkeit, Vollständigkeit oder Aktualität der
                Vokabeln und Beispielsätze. Die Nutzung erfolgt auf eigene
                Verantwortung.
              </p>
              <p>
                Für leichte Fahrlässigkeit haften wir nur bei Verletzung wesentlicher
                Vertragspflichten und begrenzt auf den vorhersehbaren, typischen
                Schaden. Die Haftung für Schäden aus der Verletzung des Lebens, des
                Körpers oder der Gesundheit sowie nach zwingenden gesetzlichen
                Vorschriften bleibt unberührt.
              </p>

              <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
                6. Änderungen
              </h3>
              <p>
                Wir können diese Bedingungen und das Angebot anpassen, wenn sachliche
                Gründe dies erfordern (z. B. neue Funktionen, rechtliche
                Anforderungen). Die jeweils aktuelle Fassung ist auf dieser Seite
                abrufbar.
              </p>

              <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
                7. Anwendbares Recht
              </h3>
              <p>
                Es gilt das Recht der Bundesrepublik Deutschland unter Ausschluss des
                UN-Kaufrechts. Gegenüber Verbrauchern mit Wohnsitz in der EU gelten
                zwingende Verbraucherschutzvorschriften des jeweiligen Aufenthaltslandes,
                sofern diese günstiger sind.
              </p>
            </LegalSection>
          </div>

          <p className="mt-12 text-center text-sm text-zinc-500">
            <Link href="/" className="text-orange-600 hover:underline dark:text-orange-400">
              ← Zurück zur Startseite
            </Link>
          </p>
        </div>
      </main>

      <Footer />
    </div>
  );
}
