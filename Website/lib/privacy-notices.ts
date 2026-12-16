import { COMPANY, companyLocalityLine } from "@/lib/company";

/**
 * Public privacy notices.
 * Source: PC-IG-FRM-001 v1.0 (3 December 2026), PC-IG-NOT-001 and PC-IG-NOT-003.
 * The employee notice (PC-IG-NOT-002) is internal and is not published here.
 *
 * Differences from the source: current phone and address, and the sentence that data
 * is never sent out of Denmark is left out until it has been confirmed for the mail provider.
 * The notice for website enquiries is based on PC-IG-002 §3.1 and §4.3 (P-14).
 */
export type PrivacyBlock = {
  heading: string;
  paragraphs?: string[];
  items?: string[];
  purposes?: { purpose: string; basis: string }[];
};

export type PrivacyNotice = {
  id: string;
  title: string;
  intro: string;
  blocks: PrivacyBlock[];
};

const CONTACT_LINE = `${COMPANY.legalName} · CVR ${COMPANY.cvr} · ${companyLocalityLine()} · ${COMPANY.email} · ${COMPANY.phone.display}`;

const DATATILSYNET =
  "Datatilsynet, Carl Jacobsens Vej 35, 2500 Valby, dt@datatilsynet.dk, telefon 33 19 32 00";

export const PRIVACY_NOTICES: PrivacyNotice[] = [
  {
    id: "borgere",
    title: "Borgere og pårørende",
    intro:
      "Når PremiumCare kommer i dit hjem, skriver og læser vi oplysninger om dig. Her står, hvad vi gør med dem, og hvad du kan forlange",
    blocks: [
      {
        heading: "To ansvarlige",
        paragraphs: [
          "Det meste af det, vi skriver om dig, skriver vi i Ikast-Brande Kommunes omsorgsjournal. Dér er det kommunen, der har ansvaret for dine oplysninger, og kommunen har sin egen information om det",
          "PremiumCare har et selvstændigt ansvar for de oplysninger, vi opbevarer hos os selv - for eksempel til at planlægge besøgene og til vores egen dokumentation af sundhedsfaglige opgaver. Denne tekst handler om dem",
        ],
      },
      {
        heading: "Hvem vi er",
        paragraphs: [
          CONTACT_LINE,
          "Spørgsmål om dine oplysninger kan stilles til vores databeskyttelsesansvarlige samme sted",
        ],
      },
      {
        heading: "Hvilke oplysninger vi har om dig",
        items: [
          "Navn, adresse, telefonnummer og personnummer",
          "Hvad kommunen har bevilget dig, og hvornår vi kommer",
          "Oplysninger om nøgle eller dørlås",
          "Navne på pårørende eller værge, hvis du har oplyst dem",
          "Oplysninger om dit helbred i det omfang, de er nødvendige for at hjælpe dig - for eksempel hvad du kan selv, hvordan du har det, medicin vi hjælper med, og hvad vi har observeret",
        ],
      },
      {
        heading: "Hvorfor vi må det",
        purposes: [
          {
            purpose: "At levere den hjælp, kommunen har bevilget dig, og at dokumentere den",
            basis:
              "Databeskyttelsesforordningens artikel 6, stk. 1, litra c og e, og artikel 9, stk. 2, litra h, sammen med databeskyttelseslovens § 7, stk. 3",
          },
          {
            purpose: "At føre den journal, loven kræver af os, når vi udfører sundhedsfaglige opgaver",
            basis:
              "Bekendtgørelse nr. 1361 af 24. november 2025 om autoriserede sundhedspersoners patientjournaler",
          },
          {
            purpose: "At planlægge besøgene, så du så vidt muligt møder de samme medarbejdere",
            basis: "Artikel 6, stk. 1, litra c og f",
          },
          {
            purpose: "At bruge dit personnummer, så vi ikke forveksler dig med en anden",
            basis: "Databeskyttelseslovens § 11",
          },
          {
            purpose: "At registrere og lære af fejl og utilsigtede hændelser",
            basis: "Sundhedslovens § 198 og artikel 9, stk. 2, litra h og i",
          },
        ],
        paragraphs: [
          "Vi beder dig ikke om samtykke til dette, fordi vi ikke bygger på samtykke. Vi beder om samtykke, hvis vi vil noget, du frit kan sige nej til - for eksempel tage et billede, der ikke er nødvendigt for plejen",
        ],
      },
      {
        heading: "Hvem der kan se oplysningerne",
        items: [
          "De af vores medarbejdere, der har en opgave hos dig. Ikke de andre",
          "Ikast-Brande Kommune, som har bevilget hjælpen og fører tilsyn med den",
          "Andre sundhedspersoner, der behandler dig - din læge, hjemmesygeplejen, hospitalet - når det er nødvendigt for din behandling, og efter sundhedslovens regler",
          "Myndigheder, når loven kræver det, for eksempel Styrelsen for Patientsikkerhed i en tilsynssag",
          "Dine pårørende, hvis du ønsker det. Vi fortæller ikke noget til din familie, fordi de spørger. Vi fortæller det, fordi du har sagt, at vi må",
        ],
        paragraphs: [
          "Vi bruger ikke dine oplysninger til reklame, salg eller statistik om dig",
        ],
      },
      {
        heading: "Hvor længe vi gemmer dem",
        items: [
          "Sundhedsfaglig journal: mindst 5 år efter den sidste optegnelse, fordi loven kræver det",
          "Planlægnings- og nøgleoplysninger: så længe du modtager hjælp fra os, og derefter kun så længe vi har et sagligt behov",
          "Oplysninger i kommunens omsorgsjournal: det bestemmer kommunen",
        ],
      },
      {
        heading: "Hvad du kan forlange",
        items: [
          "At få at vide, hvilke oplysninger vi har om dig, og få en kopi",
          "At få rettet noget, der er forkert",
          "At få slettet noget, vi ikke længere har lov eller grund til at have",
          "At gøre indsigelse mod, at vi behandler bestemte oplysninger",
          "At få behandlingen begrænset, mens en uenighed afklares",
        ],
        paragraphs: [
          "Nogle oplysninger må vi ikke slette, selv om du beder om det, fordi loven kræver, at vi gemmer dem - det gælder især journalen. Siger vi nej, skal vi begrunde det skriftligt",
          "Angår din henvendelse oplysninger i kommunens omsorgsjournal, sender vi den videre til Ikast-Brande Kommune, som besvarer den. Det gør vi samme hverdag, og vi siger det til dig",
        ],
      },
      {
        heading: "Hvis du er utilfreds",
        paragraphs: [
          `Sig det til os først - vi vil hellere rette op end lade være. Du kan også klage til ${DATATILSYNET}. Angår klagen kommunens behandling af dine oplysninger, klages der over kommunen`,
        ],
      },
    ],
  },
  {
    id: "ansoegere",
    title: "Ansøgere",
    intro:
      "Vi behandler din ansøgning, dit CV, dine beviser og vores notater fra samtalen for at kunne vurdere, om vi skal ansætte dig",
    blocks: [
      {
        heading: "Hvorfor vi må det",
        paragraphs: [
          "Grundlaget er databeskyttelsesforordningens artikel 6, stk. 1, litra b, om foranstaltninger truffet på din anmodning forud for en ansættelse",
          "Vi indhenter kun reference efter aftale med dig, og vi siger, hvem vi kontakter",
          "Vi beder først om straffeattest, når vi er ved at tilbyde dig stillingen - ikke af alle ansøgere",
          "Vi beder ikke om helbredsoplysninger ud over det, loven tillader os at spørge om",
        ],
      },
      {
        heading: "Hvor længe vi gemmer dem",
        paragraphs: [
          "Får du ikke stillingen, sletter vi din ansøgning efter 6 måneder. Vil du have, at vi gemmer den længere, skal du sige ja til det, og du kan trække det tilbage igen",
          "Får du stillingen, overgår oplysningerne til din personalemappe, og du får vores privatlivspolitik for medarbejdere",
        ],
      },
      {
        heading: "Dine rettigheder",
        paragraphs: [
          `Dataansvarlig er ${CONTACT_LINE}`,
          `Du har ret til indsigt, berigtigelse, sletning, begrænsning og indsigelse, og du kan klage til ${DATATILSYNET}`,
        ],
      },
    ],
  },
  {
    id: "henvendelser",
    title: "Henvendelser via hjemmesiden",
    intro:
      "Når du skriver til os i kontaktformularen eller på mail, bruger vi kun dine oplysninger til at vende tilbage",
    blocks: [
      {
        heading: "Hvilke oplysninger vi får",
        paragraphs: [
          "Det navn, telefonnummer og den besked, du selv skriver, tidspunktet og hvilken type browser du bruger. Skriv ikke CPR-nummer, helbredsoplysninger eller andre følsomme oplysninger",
        ],
      },
      {
        heading: "Hvorfor vi må det",
        paragraphs: [
          "Grundlaget er databeskyttelsesforordningens artikel 6, stk. 1, litra f. Vores legitime interesse er at kunne besvare dig",
        ],
      },
      {
        heading: "Hvem der kan se oplysningerne",
        paragraphs: [
          "De medarbejdere hos os, der besvarer henvendelser. Beskeden går gennem vores leverandører af hjemmeside og mail, Vercel og Hostinger",
        ],
      },
      {
        heading: "Hvor længe vi gemmer dem",
        paragraphs: [
          "Vi sletter din henvendelse, når den er besvaret, og vi ikke længere har brug for den",
        ],
      },
      {
        heading: "Dine rettigheder",
        paragraphs: [
          `Dataansvarlig er ${CONTACT_LINE}`,
          `Du har ret til indsigt, berigtigelse, sletning, begrænsning og indsigelse, og du kan klage til ${DATATILSYNET}`,
        ],
      },
    ],
  },
];
