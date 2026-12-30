import type { Doctor, TeamMember } from "./types";

export const leadDoctor: Doctor = {
  name: "Dr. Donela Dede",
  href: "/clinic/dr-donela-dede",
  role: {
    sq: "Drejtuese e klinikës",
    it: "Direttrice della clinica",
    en: "Clinic director",
  },
  specialties: [
    { sq: "Kirurgji orale", it: "Chirurgia orale", en: "Oral surgery" },
    { sq: "Implantologji", it: "Implantologia", en: "Implantology" },
    { sq: "Endodonti", it: "Endodonzia", en: "Endodontics" },
    {
      sq: "Stomatologji estetike",
      it: "Odontoiatria estetica",
      en: "Aesthetic dentistry",
    },
  ],
  // TODO: clinic to confirm/extend with years of practice and memberships.
  bio: {
    sq: "Dr. Donela Dede drejton Albania Dental Clinic. Ajo ndjek personalisht çdo pacient, nga konsulta e parë dhe skanimi 3D deri te vendosja e dhëmbëve përfundimtarë.\n\nPuna e saj përqendrohet në kirurgjinë orale dhe implantologjinë — përfshirë trajtimet me dhëmbë fiks në një ditë — si dhe në endodonti dhe estetikë dentare. Falë diagnozës 3D në klinikë dhe laboratorit digjital ngjitur, ajo mund të planifikojë dhe të përfundojë trajtime komplekse me më pak seanca dhe më shumë saktësi.\n\nPër Dr. Donela Dede, një trajtim i suksesshëm fillon me dëgjimin: çdo plan shpjegohet qartë, hap pas hapi, që pacienti të ndihet i sigurt përpara se të fillojë.",
    it: "La Dr.ssa Donela Dede guida Albania Dental Clinic. Segue personalmente ogni paziente, dalla prima visita e TAC 3D fino all'applicazione dei denti definitivi.\n\nIl suo lavoro si concentra sulla chirurgia orale e l'implantologia — compresi i trattamenti di denti fissi in un giorno — oltre che su endodonzia ed estetica dentale. Grazie alla diagnosi 3D in clinica e al laboratorio digitale accanto, può pianificare e completare trattamenti complessi con meno sedute e maggiore precisione.\n\nPer la Dr.ssa Dede, un trattamento riuscito inizia dall'ascolto: ogni piano viene spiegato con chiarezza, passo dopo passo, perché il paziente si senta sicuro prima di iniziare.",
    en: "Dr. Donela Dede leads Albania Dental Clinic. She personally follows every patient, from the first consultation and 3D scan to the fitting of the final teeth.\n\nHer work focuses on oral surgery and implantology — including same-day fixed teeth — as well as endodontics and aesthetic dentistry. With 3D diagnosis on site and the digital laboratory next door, she can plan and complete complex treatments in fewer sessions and with greater precision.\n\nFor Dr. Donela Dede, a successful treatment starts with listening: every plan is explained clearly, step by step, so that patients feel confident before they begin.",
  },
  photo: "/images/team/dr-donela-dede.webp",
  certificates: [
    {
      image: "/images/team/certificate5.webp",
      title: "University Specialist in Surgery and Regeneration in Oral Implantology",
      issuer: "UCAM",
      year: 2024,
    },
    {
      image: "/images/team/certificate4.webp",
      title: "Full Digital & Personalized Workflows in Modern Implant Dentistry",
      issuer: "TRI Dental Implants",
      year: 2025,
    },
    {
      image: "/images/team/certificate2.webp",
      title: "Advanced Endodontic Workshop",
      issuer: "Technodental",
      year: 2026,
    },
    {
      image: "/images/team/certificate1.webp",
      title: "Composite Veneers Course",
      issuer: "Delta Dent Academy",
      year: 2026,
    },
    {
      image: "/images/team/certificate3.webp",
      title: "9th International Congress of Medical Sciences",
      issuer: "Brainstorm",
      year: 2026,
    },
  ],
};

export const team: TeamMember[] = [
  leadDoctor,
  {
    name: "Etnor Rina",
    role: {
      sq: "Laborant i lartë dentar",
      it: "Odontotecnico senior",
      en: "Senior dental technician",
    },
    photo: "/images/team/etnor.webp",
  },
  {
    name: "Gazmir Feimi",
    role: { sq: "Teknik", it: "Tecnico", en: "Technician" },
    photo: "/images/team/gazi.webp",
  },
  {
    name: "Elja Papa",
    role: { sq: "Asistente", it: "Assistente", en: "Assistant" },
    photo: "/images/team/elja.webp",
  },
];
