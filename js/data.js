// [id, identifier, title, description, color]
const COLLECTIONS=[
["tos","TOS","Table of Specifications","Official PNLE Examination Coverage","#f3dfae"],
["np1","I","Community Health Nursing","Individuals, Families, Population Groups and Community","#f4cfda"],
["np2","II","Care of Healthy and At-Risk Mother and Child","Maternal Care, Human Growth and Development, Neonatal and Pediatric Care","#ddccf0"],
["np3","III","Care of Clients with Physiologic and Psychosocial Alteration — Part A","Surgery, Oxygenation, Fluids and Electrolytes, Infection, Immunity and Cellular Aberrations","#c8d6f0"],
["np4","IV","Care of Clients with Physiologic and Psychosocial Alteration — Part B","Nutrition, Gastrointestinal, Metabolic and Endocrine Disorders, Perception and Coordination","#c9e2d5"],
["np5","V","Care of Clients with Physiologic and Psychosocial Alteration — Part C","Mental Health, Maladaptive Behavior, Life-Threatening Conditions and Emergency Situations","#f8d3c3"],
["foundationals","F","Foundational Sciences","Foundational Nursing Sciences","#c6e3e4"]
];
// FOLDERS: one line each:  folder path | name shown on the website
// The path is the same as inside /references. Parent lines must exist.
// A name of - means: keep the folder, but skip its page (its contents show one level up).
const FOLDERS=`
np1/community-health-nursing | -
np1/community-health-nursing/care-of-individuals-in-the-community | Care of Individuals in the Community
np1/community-health-nursing/care-of-individuals-in-the-community/non-communicable-diseases | Non-Communicable Diseases
np1/community-health-nursing/care-of-individuals-in-the-community/communicable-diseases | Communicable Diseases
np1/community-health-nursing/care-of-families-in-the-community | Care of Families in the Community
np1/community-health-nursing/care-of-families-in-the-community/normal-families | Normal Families
np1/community-health-nursing/care-of-families-in-the-community/families-at-risk | Families at Risk
np1/community-health-nursing/care-of-population-groups-in-the-community | Care of Population Groups in the Community
np1/community-health-nursing/community-health-nursing-practice | Community Health Nursing Practice
np1/community-health-nursing/community-health-nursing-practice/philippine-health-care-delivery-system | Philippine Health Care Delivery System
np1/community-health-nursing/community-health-nursing-practice/universal-health-care-and-sustainable-development-goals | Universal Health Care and Sustainable Development Goals
np1/community-health-nursing/community-health-nursing-practice/primary-health-care-and-primary-care | Primary Health Care and Primary Care
np1/community-health-nursing/community-health-nursing-practice/community-assessment-and-diagnosis | Community Assessment and Diagnosis
np1/community-health-nursing/community-health-nursing-practice/epidemiology-vital-statistics-and-demography | Epidemiology, Vital Statistics and Demography
np1/community-health-nursing/community-health-nursing-practice/disaster-nursing | Disaster Nursing
np1/community-health-nursing/community-health-nursing-practice/school-nursing | School Nursing
np1/community-health-nursing/community-health-nursing-practice/occupational-health-and-safety-nursing | Occupational Health and Safety Nursing
np1/community-health-nursing/community-health-nursing-practice/community-organizing-and-participatory-action-research | Community Organizing and Participatory Action Research
np1/community-health-nursing/community-health-nursing-practice/recording-reporting-and-referral-systems | Recording, Reporting and Referral Systems
np2/maternal-and-child-health-nursing | -
np2/maternal-and-child-health-nursing/maternal-nursing | Maternal Nursing
np2/maternal-and-child-health-nursing/maternal-nursing/care-of-mother-before-birth-antepartum | Care of Mother Before Birth (Antepartum)
np2/maternal-and-child-health-nursing/maternal-nursing/care-of-mother-during-labor-and-birth-intrapartum | Care of Mother During Labor and Birth (Intrapartum)
np2/maternal-and-child-health-nursing/maternal-nursing/care-of-mother-following-birth-postpartum | Care of Mother Following Birth (Postpartum)
np2/maternal-and-child-health-nursing/maternal-nursing/complications-of-childbearing | Complications of Childbearing
np2/maternal-and-child-health-nursing/maternal-nursing/reproductive-health | Reproductive Health
np2/maternal-and-child-health-nursing/maternal-nursing/care-of-male-and-female-clients-with-reproductive-health-problems | Care of Male and Female Clients with Reproductive Health Problems
np2/maternal-and-child-health-nursing/pediatric-nursing | Pediatric Nursing
np2/maternal-and-child-health-nursing/pediatric-nursing/human-growth-and-development | Human Growth and Development
np2/maternal-and-child-health-nursing/pediatric-nursing/care-of-the-neonate | Care of the Neonate
np2/maternal-and-child-health-nursing/pediatric-nursing/care-of-the-infant | Care of the Infant
np2/maternal-and-child-health-nursing/pediatric-nursing/care-of-the-toddler | Care of the Toddler
np2/maternal-and-child-health-nursing/pediatric-nursing/care-of-the-preschool-child | Care of the Preschool Child
np2/maternal-and-child-health-nursing/pediatric-nursing/care-of-the-school-age-child | Care of the School-Age Child
np2/maternal-and-child-health-nursing/pediatric-nursing/care-of-the-adolescent | Care of the Adolescent
np2/maternal-and-child-health-nursing/pediatric-nursing/care-of-well-and-at-risk-children | Care of Well and At-Risk Children
np2/maternal-and-child-health-nursing/pediatric-nursing/care-of-sick-children-with-acute-and-chronic-conditions | Care of Sick Children with Acute and Chronic Conditions
np3/surgical-nursing-and-physiological-responses | -
np3/surgical-nursing-and-physiological-responses/perioperative-nursing | Perioperative Nursing
np3/surgical-nursing-and-physiological-responses/perioperative-nursing/preoperative-care | Preoperative Care
np3/surgical-nursing-and-physiological-responses/perioperative-nursing/intraoperative-care | Intraoperative Care
np3/surgical-nursing-and-physiological-responses/perioperative-nursing/postoperative-care | Postoperative Care
np3/surgical-nursing-and-physiological-responses/oxygenation | Oxygenation
np3/surgical-nursing-and-physiological-responses/oxygenation/upper-and-lower-airway-problems | Upper and Lower Airway Problems
np3/surgical-nursing-and-physiological-responses/oxygenation/ventilation-disorders | Ventilation Disorders
np3/surgical-nursing-and-physiological-responses/oxygenation/gas-exchange-disorders | Gas Exchange Disorders
np3/surgical-nursing-and-physiological-responses/oxygenation/perfusion-problems | Perfusion Problems
np3/surgical-nursing-and-physiological-responses/fluids-electrolytes-and-acid-base-balance | Fluids, Electrolytes and Acid-Base Balance
np3/surgical-nursing-and-physiological-responses/fluids-electrolytes-and-acid-base-balance/fluid-imbalances | Fluid Imbalances
np3/surgical-nursing-and-physiological-responses/fluids-electrolytes-and-acid-base-balance/electrolyte-imbalances | Electrolyte Imbalances
np3/surgical-nursing-and-physiological-responses/fluids-electrolytes-and-acid-base-balance/acid-base-imbalances | Acid-Base Imbalances
np3/surgical-nursing-and-physiological-responses/fluids-electrolytes-and-acid-base-balance/urinary-elimination-imbalances | Urinary Elimination Imbalances
np3/surgical-nursing-and-physiological-responses/infectious-inflammatory-and-immunologic-disorders | Infectious, Inflammatory and Immunologic Disorders
np3/surgical-nursing-and-physiological-responses/cellular-aberrations | Cellular Aberrations
np3/surgical-nursing-and-physiological-responses/cellular-aberrations/reproductive-system | Reproductive System
np3/surgical-nursing-and-physiological-responses/cellular-aberrations/hematologic-system | Hematologic System
np3/surgical-nursing-and-physiological-responses/cellular-aberrations/respiratory-system | Respiratory System
np3/surgical-nursing-and-physiological-responses/cellular-aberrations/gastrointestinal-system | Gastrointestinal System
np4/nutrition-gastrointestinal-endocrine-and-perception-coordination | -
np4/nutrition-gastrointestinal-endocrine-and-perception-coordination/nutrition-and-gastrointestinal-disorders | Nutrition and Gastrointestinal Disorders
np4/nutrition-gastrointestinal-endocrine-and-perception-coordination/nutrition-and-gastrointestinal-disorders/malnutrition | Malnutrition
np4/nutrition-gastrointestinal-endocrine-and-perception-coordination/nutrition-and-gastrointestinal-disorders/oral-and-esophageal-disorders | Oral and Esophageal Disorders
np4/nutrition-gastrointestinal-endocrine-and-perception-coordination/nutrition-and-gastrointestinal-disorders/absorption-and-elimination | Absorption and Elimination
np4/nutrition-gastrointestinal-endocrine-and-perception-coordination/nutrition-and-gastrointestinal-disorders/intestinal-motility | Intestinal Motility
np4/nutrition-gastrointestinal-endocrine-and-perception-coordination/nutrition-and-gastrointestinal-disorders/malabsorption | Malabsorption
np4/nutrition-gastrointestinal-endocrine-and-perception-coordination/nutrition-and-gastrointestinal-disorders/structural-and-obstructive-bowel-disorders | Structural and Obstructive Bowel Disorders
np4/nutrition-gastrointestinal-endocrine-and-perception-coordination/metabolism-and-endocrine-disorders | Metabolism and Endocrine Disorders
np4/nutrition-gastrointestinal-endocrine-and-perception-coordination/perception-and-coordination | Perception and Coordination
np4/nutrition-gastrointestinal-endocrine-and-perception-coordination/perception-and-coordination/neurologic-disorders | Neurologic Disorders
np4/nutrition-gastrointestinal-endocrine-and-perception-coordination/perception-and-coordination/musculoskeletal-disorders | Musculoskeletal Disorders
np4/nutrition-gastrointestinal-endocrine-and-perception-coordination/perception-and-coordination/vision-disorders | Vision Disorders
np4/nutrition-gastrointestinal-endocrine-and-perception-coordination/perception-and-coordination/hearing-and-balance-disorders | Hearing and Balance Disorders
np5/mental-health-nursing-and-acute-emergency-care | -
np5/mental-health-nursing-and-acute-emergency-care/concepts-of-mental-health-and-mental-illness | Concepts of Mental Health and Mental Illness
np5/mental-health-nursing-and-acute-emergency-care/concepts-of-mental-health-and-mental-illness/mental-health-in-the-philippines | Mental Health in the Philippines
np5/mental-health-nursing-and-acute-emergency-care/concepts-of-mental-health-and-mental-illness/mental-health-care-delivery-system | Mental Health Care Delivery System
np5/mental-health-nursing-and-acute-emergency-care/concepts-of-mental-health-and-mental-illness/psychobiologic-bases-of-behavior | Psychobiologic Bases of Behavior
np5/mental-health-nursing-and-acute-emergency-care/concepts-of-mental-health-and-mental-illness/therapeutic-models | Therapeutic Models
np5/mental-health-nursing-and-acute-emergency-care/mental-health-nursing-care | Mental Health Nursing Care
np5/mental-health-nursing-and-acute-emergency-care/mental-health-nursing-care/therapeutic-relationships | Therapeutic Relationships
np5/mental-health-nursing-and-acute-emergency-care/mental-health-nursing-care/mental-health-assessment-and-evaluation | Mental Health Assessment and Evaluation
np5/mental-health-nursing-and-acute-emergency-care/mental-health-nursing-care/mental-health-disorders-and-maladaptive-patterns-of-behavior | Mental Health Disorders and Maladaptive Patterns of Behavior
np5/mental-health-nursing-and-acute-emergency-care/mental-health-nursing-care/treatment-modalities | Treatment Modalities
np5/mental-health-nursing-and-acute-emergency-care/mental-health-nursing-care/psychopharmacology | Psychopharmacology
np5/mental-health-nursing-and-acute-emergency-care/acute-biologic-crisis | Acute Biologic Crisis
np5/mental-health-nursing-and-acute-emergency-care/acute-biologic-crisis/altered-ventilatory-function | Altered Ventilatory Function
np5/mental-health-nursing-and-acute-emergency-care/acute-biologic-crisis/altered-tissue-perfusion | Altered Tissue Perfusion
np5/mental-health-nursing-and-acute-emergency-care/acute-biologic-crisis/altered-elimination | Altered Elimination
np5/mental-health-nursing-and-acute-emergency-care/acute-biologic-crisis/altered-perception | Altered Perception
np5/mental-health-nursing-and-acute-emergency-care/acute-biologic-crisis/multisystem-problems | Multisystem Problems
np5/mental-health-nursing-and-acute-emergency-care/life-threatening-conditions | Life Threatening Conditions
np5/mental-health-nursing-and-acute-emergency-care/acutely-ill-and-multi-organ-problems | Acutely Ill and Multi-Organ Problems
np5/mental-health-nursing-and-acute-emergency-care/high-acuity-and-emergency-situations | High-Acuity and Emergency Situations
foundationals/anatomy-and-physiology | Anatomy and Physiology
foundationals/pharmacology-nursing | Pharmacology Nursing
foundationals/theoretical-foundation-of-nursing | Theoretical Foundation of Nursing
foundationals/fundamentals-of-nursing-practice | Fundamentals of Nursing Practice
foundationals/health-assessment | Health Assessment
foundationals/microbiology-and-parasitology | Microbiology and Parasitology
foundationals/nutrition-and-diet-therapy | Nutrition and Diet Therapy
foundationals/pathophysiology | Pathophysiology
foundationals/nursing-skills-and-procedures | Nursing Skills and Procedures
`;

// FILES: one line each:  folder path | file name | title
// Example (remove the two slashes only when pasting INSIDE the backticks):
// np3/surgical-nursing-and-physiological-responses/perioperative-nursing/preoperative-care | checklist.html | Preoperative Checklist
// TOS example:  tos | my-tos.html | Table of Specifications
const FILES=`
tos | pnle-table-of-specifications.html | PNLE Table of Specifications
foundationals/anatomy-and-physiology | AnaPhy 01 Anatomical Terminology (NursesLab).html | AnaPhy 01 Anatomical Terminology (NursesLab)
foundationals/anatomy-and-physiology | AnaPhy 02 Cells and Tissues (NursesLab).html | AnaPhy 02 Cells and Tissues (NursesLab)
`;
