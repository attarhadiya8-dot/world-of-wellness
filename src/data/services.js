// confirmed: true  → full detail on the Services page
// confirmed: false → shown only as "To be confirmed"
// pending: true    → shows a "Pending approval" tag on the page

export const services = [
  {
    title: "Occupational Therapy",
    confirmed: true,
    pending: false,
    summary:
      "Supporting children to build independence, develop functional skills and take part in everyday activities at home, at school and in the community.",
    description: [
      "Occupational therapy helps children take part in the everyday activities that matter to them, such as playing, learning, dressing, eating and managing routines.",
      "Our occupational therapists work with children and their families to build skills, support independence and make daily life more comfortable.",
    ],
    whoMayBenefit: [
      "Children who find handwriting and fine motor tasks difficult",
      "Children who respond strongly, or very little, to sensory input",
      "Children who need support with self-care and daily routines",
      "Children getting ready for school",
      "Children with developmental, learning or attention differences",
    ],
    objectives: [
      "Build independence in daily activities",
      "Support participation at home, at school and in the community",
      "Develop functional, fine motor and self-care skills",
      "Support attention, self-regulation and organisation",
      "Work in partnership with families",
    ],
    approaches: [
      {
        title: "Child-centred",
        text: "Support is planned around each child's needs and interests.",
      },
      {
        title: "Functional",
        text: "Goals focus on skills that matter in everyday life.",
      },
      {
        title: "Play-based",
        text: "Play is used to build skills in a natural, engaging way.",
      },
    ],
  },
  { title: "Speech Therapy", confirmed: false, summary: "" },
  { title: "Physiotherapy", confirmed: false, summary: "" },
];