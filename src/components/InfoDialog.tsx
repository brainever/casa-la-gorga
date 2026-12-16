import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import type { Copy, Language } from "@/content";

const privacyText: Record<Language, string> = {
  it: "I dati inseriti nel modulo di prenotazione sono utilizzati esclusivamente per gestire la richiesta, il soggiorno e gli adempimenti amministrativi e fiscali. Non vengono venduti né usati per pubblicità. Questo sito non installa cookie analitici o di profilazione. La scelta della lingua viene salvata solo sul dispositivo. Per accesso, modifica o cancellazione dei dati puoi rivolgerti al gestore di Casa La Gorga. I pagamenti con carta, quando attivi, sono elaborati da Stripe; il sito non memorizza i dati completi della carta.",
  en: "The details entered in the booking form are used solely to manage your request, stay and administrative or tax obligations. They are never sold or used for advertising. This site does not set analytics or profiling cookies. Your language choice is stored only on your device. To access, correct or delete your data, contact the Casa La Gorga manager. Card payments, when enabled, are processed by Stripe; this site does not store full card details.",
  de: "Die im Buchungsformular eingegebenen Daten werden ausschließlich zur Bearbeitung der Anfrage, des Aufenthalts sowie gesetzlicher Verwaltungs- und Steuerpflichten verwendet. Sie werden nicht verkauft oder für Werbung genutzt. Diese Website setzt keine Analyse- oder Profiling-Cookies. Die Sprachauswahl wird nur auf deinem Gerät gespeichert. Für Auskunft, Berichtigung oder Löschung wende dich an den Betreiber von Casa La Gorga. Kartenzahlungen werden, sofern aktiviert, von Stripe verarbeitet; vollständige Kartendaten werden hier nicht gespeichert.",
  nl: "De gegevens in het boekingsformulier worden uitsluitend gebruikt om je aanvraag, verblijf en administratieve of fiscale verplichtingen te beheren. Ze worden niet verkocht of voor reclame gebruikt. Deze site plaatst geen analytische of profileringscookies. Je taalkeuze wordt alleen op je apparaat opgeslagen. Neem contact op met de beheerder van Casa La Gorga voor inzage, wijziging of verwijdering. Kaartbetalingen worden, indien actief, door Stripe verwerkt; volledige kaartgegevens worden hier niet opgeslagen.",
  fr: "Les informations saisies dans le formulaire servent uniquement à gérer votre demande, votre séjour et les obligations administratives ou fiscales. Elles ne sont ni vendues ni utilisées à des fins publicitaires. Ce site ne dépose aucun cookie d’analyse ou de profilage. Votre choix de langue est conservé uniquement sur votre appareil. Pour accéder à vos données, les rectifier ou les supprimer, contactez le gestionnaire de Casa La Gorga. Les paiements par carte, lorsqu’ils sont activés, sont traités par Stripe ; le site ne conserve pas les données complètes de la carte.",
};

export function InfoDialog({ kind, onClose, copy: text, language }: { kind: "privacy" | "terms" | null; onClose: () => void; copy: Copy; language: Language }) {
  return (
    <Dialog open={kind !== null} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="info-dialog">
        <DialogHeader>
          <span className="section-label">Casa La Gorga</span>
          <DialogTitle>{kind === "privacy" ? text.footer.privacy : text.footer.terms}</DialogTitle>
          <DialogDescription>{text.footer.address}</DialogDescription>
        </DialogHeader>
        {kind === "privacy" ? <p className="legal-copy">{privacyText[language]}</p> : (
          <dl className="legal-terms">{text.practical.items.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
        )}
      </DialogContent>
    </Dialog>
  );
}
