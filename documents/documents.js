// ─────────────────────────────────────────────────────────────────────────────
//  DOCUMENTS LIST — Personal Document Vault
//
//  Naya document add karna ho to:
//  1. File ko docs/coca/<Category>/ folder mein GitHub pe upload karo
//  2. Neeche ek entry add karo
//
//  driveLink  = Google Drive share link  (optional)
//  file       = coca/<Category>/filename  (agar GitHub pe upload ki ho)
// ─────────────────────────────────────────────────────────────────────────────

const DOCUMENTS = [

  // ── Resume ──────────────────────────────────────────────────────────────
  {
    id: 36,
    name: "Resume",
    file: "coca/Education/Resume.pdf",
    category: "Education",
    type: "PDF",
    date: "2025-07-12",
    size: "~500 KB"
  },

  // ── Education — 10th ────────────────────────────────────────────────────
  {
    id: 1,
    name: "10th Admit Card",
    file: "coca/Education/10th_Admit_card.jpg",
    category: "Education",
    type: "Image",
    date: "2020-01-01",
    size: "~200 KB"
  },
  {
    id: 2,
    name: "10th Provisional Certificate",
    file: "coca/Education/10th_provisional_certificate.jpg",
    category: "Education",
    type: "Image",
    date: "2020-06-01",
    size: "~200 KB"
  },
  {
    id: 3,
    name: "10th Registration Certificate",
    file: "coca/Education/10th_registration_certificate.jpg",
    category: "Education",
    type: "Image",
    date: "2020-01-01",
    size: "~200 KB"
  },
  {
    id: 4,
    name: "10th Marksheet",
    file: "coca/Education/marksheet_10th.jpg",
    category: "Education",
    type: "Image",
    date: "2020-06-01",
    size: "~200 KB"
  },

  // ── Education — 12th ────────────────────────────────────────────────────
  {
    id: 5,
    name: "12th Admit Card",
    file: "coca/Education/12th_AdmitCard.jpg",
    category: "Education",
    type: "Image",
    date: "2022-01-01",
    size: "~200 KB"
  },
  {
    id: 6,
    name: "12th Character Certificate",
    file: "coca/Education/12th_Character_Certificate.jpg",
    category: "Education",
    type: "Image",
    date: "2022-06-01",
    size: "~200 KB"
  },
  {
    id: 7,
    name: "12th Provisional Certificate",
    file: "coca/Education/12th_provisional_certificate.jpg",
    category: "Education",
    type: "Image",
    date: "2022-06-01",
    size: "~200 KB"
  },
  {
    id: 8,
    name: "12th Registration Certificate",
    file: "coca/Education/12th_Registration_Certificate.jpg",
    category: "Education",
    type: "Image",
    date: "2022-01-01",
    size: "~200 KB"
  },
  {
    id: 9,
    name: "12th Marksheet",
    file: "coca/Education/marksheet_12th.jpg",
    category: "Education",
    type: "Image",
    date: "2022-06-01",
    size: "~200 KB"
  },

  // ── Education — BCA ─────────────────────────────────────────────────────
  {
    id: 10,
    name: "BCA Registration Slip",
    file: "coca/Education/bca_RegistrationSlip.jpg",
    category: "Education",
    type: "Image",
    date: "2022-08-01",
    size: "~200 KB"
  },
  {
    id: 11,
    name: "BCA Admission Receipt 1st Sem",
    file: "coca/Education/bca_ad_1st.jpg",
    category: "Education",
    type: "Image",
    date: "2022-08-01",
    size: "~200 KB"
  },
  {
    id: 12,
    name: "BCA Admission Receipt 2nd Sem",
    file: "coca/Education/bca_ad_2nd.jpg",
    category: "Education",
    type: "Image",
    date: "2023-01-01",
    size: "~200 KB"
  },
  {
    id: 13,
    name: "BCA Admission Receipt 3rd Sem",
    file: "coca/Education/bca_ad_3rd.jpg",
    category: "Education",
    type: "Image",
    date: "2023-08-01",
    size: "~200 KB"
  },
  {
    id: 14,
    name: "BCA Admission Receipt 5th Sem",
    file: "coca/Education/bca_ad_5th.jpg",
    category: "Education",
    type: "Image",
    date: "2024-08-01",
    size: "~200 KB"
  },
  {
    id: 15,
    name: "BCA Admission Receipt 6th Sem",
    file: "coca/Education/bca_ad_6th.jpg",
    category: "Education",
    type: "Image",
    date: "2025-01-01",
    size: "~200 KB"
  },
  {
    id: 16,
    name: "BCA Marksheet 1st Sem",
    file: "coca/Education/bca_marksheet_1st.jpg",
    category: "Education",
    type: "Image",
    date: "2023-01-01",
    size: "~200 KB"
  },
  {
    id: 17,
    name: "BCA Marksheet 3rd Sem",
    file: "coca/Education/bca_marksheet_3rd.jpg",
    category: "Education",
    type: "Image",
    date: "2024-01-01",
    size: "~200 KB"
  },
  {
    id: 18,
    name: "BCA Marksheet 4th Sem",
    file: "coca/Education/bca_marksheet_4rth.jpg",
    category: "Education",
    type: "Image",
    date: "2024-06-01",
    size: "~200 KB"
  },
  {
    id: 19,
    name: "BCA Marksheet 5th Sem",
    file: "coca/Education/bca_Marksheet_5th.jpg",
    category: "Education",
    type: "Image",
    date: "2025-01-01",
    size: "~200 KB"
  },
  {
    id: 20,
    name: "BCA Marksheet 6th Sem",
    file: "coca/Education/bca_marksheet_6th.jpg",
    category: "Education",
    type: "Image",
    date: "2025-06-01",
    size: "~200 KB"
  },
  {
    id: 21,
    name: "BCA Bonafide Certificate",
    file: "coca/Education/bca_bornafide.jpg",
    category: "Education",
    type: "Image",
    date: "2024-01-01",
    size: "~200 KB"
  },
  {
    id: 22,
    name: "BCA Character Certificate",
    file: "coca/Education/bca_character_certificate.jpg",
    category: "Education",
    type: "Image",
    date: "2025-06-01",
    size: "~200 KB"
  },
  {
    id: 23,
    name: "BCA Provisional Certificate",
    file: "coca/Education/bca_provisional_certificate.jpg",
    category: "Education",
    type: "Image",
    date: "2025-06-01",
    size: "~200 KB"
  },
  {
    id: 24,
    name: "BCA College Leaving Certificate",
    file: "coca/Education/bca-college_leaving_certificate.jpg",
    category: "Education",
    type: "Image",
    date: "2025-06-01",
    size: "~200 KB"
  },

  // ── Identity ─────────────────────────────────────────────────────────────
  {
    id: 25,
    name: "Aadhar Card (Front)",
    file: "coca/Identity/Adhar_front.jpg",
    category: "Identity",
    type: "Image",
    date: "2018-01-01",
    size: "~200 KB"
  },
  {
    id: 26,
    name: "Aadhar Card (Back)",
    file: "coca/Identity/Adhar_back.jpg",
    category: "Identity",
    type: "Image",
    date: "2018-01-01",
    size: "~200 KB"
  },
  {
    id: 27,
    name: "PAN Card",
    file: "coca/Identity/pan_card.jpg",
    category: "Identity",
    type: "Image",
    date: "2020-01-01",
    size: "~200 KB"
  },
  {
    id: 28,
    name: "Caste Certificate",
    file: "coca/Identity/Castcertificate.jpg",
    category: "Identity",
    type: "Image",
    date: "2019-01-01",
    size: "~200 KB"
  },
  {
    id: 29,
    name: "Residence Certificate",
    file: "coca/Identity/ResidanceCertificate.jpg",
    category: "Identity",
    type: "Image",
    date: "2019-01-01",
    size: "~200 KB"
  },
  {
    id: 30,
    name: "DRCC Certificate",
    file: "coca/Identity/drcc.jpg",
    category: "Identity",
    type: "Image",
    date: "2020-01-01",
    size: "~200 KB"
  },

  // ── Finance ──────────────────────────────────────────────────────────────
  {
    id: 31,
    name: "JIO Debit Card (Front)",
    file: "coca/Finance/jio_debitcard_front.jpg",
    category: "Finance",
    type: "Image",
    date: "2023-01-01",
    size: "~200 KB"
  },
  {
    id: 32,
    name: "JIO Debit Card (Back)",
    file: "coca/Finance/jio_debitcard_back.jpg",
    category: "Finance",
    type: "Image",
    date: "2023-01-01",
    size: "~200 KB"
  },
  {
    id: 33,
    name: "Kotak Bank",
    file: "coca/Finance/kotak.jpg",
    category: "Finance",
    type: "Image",
    date: "2023-01-01",
    size: "~200 KB"
  },
  {
    id: 34,
    name: "Punjab National Bank",
    file: "coca/Finance/punjab_national_bank.jpg",
    category: "Finance",
    type: "Image",
    date: "2022-01-01",
    size: "~200 KB"
  },

  // ── Personal ─────────────────────────────────────────────────────────────
  {
    id: 35,
    name: "Laptop Purchase Receipt",
    file: "coca/Personal/1st_laptop_reciept.jpg",
    category: "Personal",
    type: "Image",
    date: "2023-01-01",
    size: "~200 KB"
  }

];
