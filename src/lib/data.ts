

export const doctors = [
  { 
    id: "1", 
    name: "Dr. Anjali Rao", 
    availability: "Available",
    photoUrl: "https://picsum.photos/seed/doc1/100/100",
    rating: 4.8,
    distance: "2.5 km",
    specialization: "General Vet, Surgery",
    experience: "Cow, Buffalo",
    resolvedCases: 124
  },
  { 
    id: "2", 
    name: "Dr. Vikram Singh", 
    availability: "Busy",
    photoUrl: "https://picsum.photos/seed/doc2/100/100",
    rating: 4.9,
    distance: "5.1 km",
    specialization: "Goat & Sheep Specialist",
    experience: "Goat, Sheep",
    resolvedCases: 210
  },
  { 
    id: "3", 
    name: "Dr. Priya Sharma", 
    availability: "Available",
    photoUrl: "https://picsum.photos/seed/doc3/100/100",
    rating: 4.7,
    distance: "1.2 km",
    specialization: "Nutrition, Dermatology",
    experience: "Cow, Goat, Buffalo",
    resolvedCases: 150
  },
  { 
    id: "4", 
    name: "Dr. Rajesh Kumar", 
    availability: "Available",
    photoUrl: "https://picsum.photos/seed/doc4/100/100",
    rating: 4.6,
    distance: "8.0 km",
    specialization: "Reproductive Health",
    experience: "Buffalo",
    resolvedCases: 98
  },
];

export type CaseStatus = "Reported" | "Assigned" | "Accepted" | "Visited" | "Completed";

const caseTimelineSteps: CaseStatus[] = ["Reported", "Assigned", "Accepted", "Visited", "Completed"];

export type ChatMessage = {
    sender: 'farmer' | 'doctor';
    message: string;
    timestamp: string;
    imageUrl?: string;
};

export const cases = [
  { 
    id: "CASE001", 
    animal: "Cow", 
    farmer: "Ramesh", 
    status: "Open", 
    symptoms: "High fever, loss of appetite, and reluctance to move. Some drooling observed.", 
    assignedDoctor: null, 
    currentStatus: "Reported" as CaseStatus, 
    timeline: caseTimelineSteps,
    details: {
        aiDiagnosis: "Suspected Foot-and-Mouth Disease (FMD) based on symptoms.",
        suggestedMedicines: "Supportive care. Isolate the animal. Consult a vet immediately for confirmation. Anti-inflammatory drugs may be needed.",
        doctorNotes: "Initial report from farmer. Awaiting vet assignment.",
        aiFoodRecommendation: "",
        chatHistory: [] as ChatMessage[],
    } 
  },
  { 
    id: "CASE002", 
    animal: "Goat", 
    farmer: "Suresh", 
    status: "In Progress", 
    symptoms: "Persistent coughing, rapid and difficulty breathing. Nasal discharge is also present.", 
    assignedDoctor: "Dr. Vikram Singh", 
    currentStatus: "Assigned" as CaseStatus, 
    timeline: caseTimelineSteps,
    details: {
        aiDiagnosis: "Indicative of Peste des Petits Ruminants (PPR) or severe pneumonia.",
        suggestedMedicines: "Antibiotics for secondary infections. Keep the animal warm and hydrated. Veterinary intervention is critical.",
        doctorNotes: "Dr. Singh has been assigned. Awaiting his acceptance of the case.",
        aiFoodRecommendation: "Offer soft, palatable, and easily digestible green fodder. Ensure constant access to clean water, possibly with electrolytes.",
        chatHistory: [
            { sender: 'doctor', message: 'Hello Suresh, I have accepted the case. I am on my way, ETA 30 mins.', timestamp: '10:30 AM' },
            { sender: 'farmer', message: 'Thank you, doctor. The goat seems to be getting weaker.', timestamp: '10:32 AM' },
            { sender: 'doctor', message: 'Keep it warm and try to offer some water. I will be there shortly.', timestamp: '10:33 AM' },
        ] as ChatMessage[],
    } 
  },
  { 
    id: "CASE003", 
    animal: "Buffalo", 
    farmer: "Meena", 
    status: "Open", 
    symptoms: "Multiple itchy skin lesions, hair loss in patches, and constant scratching against surfaces.", 
    assignedDoctor: null, 
    currentStatus: "Reported" as CaseStatus, 
    timeline: caseTimelineSteps,
    details: {
        aiDiagnosis: "Possible mange (parasitic infection) or a fungal skin disease.",
        suggestedMedicines: "Antiparasitic washes or injections. A skin scraping analysis by a vet is recommended for accurate diagnosis.",
        doctorNotes: "New case reported. Ready for doctor assignment.",
        aiFoodRecommendation: "",
        chatHistory: [] as ChatMessage[],
    }
  },
  { 
    id: "CASE004", 
    animal: "Cow", 
    farmer: "Lalita", 
    status: "Closed", 
    symptoms: "Initial complaint was limping and swollen joints. Animal was treated for a joint infection.", 
    assignedDoctor: "Dr. Anjali Rao", 
    currentStatus: "Completed" as CaseStatus, 
    timeline: caseTimelineSteps,
    details: {
        aiDiagnosis: "Bacterial joint infection.",
        suggestedMedicines: "Course of broad-spectrum antibiotics was completed.",
        doctorNotes: "Case successfully resolved by Dr. Rao. The cow has fully recovered. Follow-up in 2 weeks advised.",
        aiFoodRecommendation: "Return to normal high-quality fodder. Supplement with mineral mixture to support bone and joint health.",
        chatHistory: [
            { sender: 'farmer', message: 'Doctor, the swelling has gone down significantly.', timestamp: 'Yesterday' },
            { sender: 'doctor', message: 'Excellent. Continue the course of medicine for 2 more days and then we can stop.', timestamp: 'Yesterday' },
        ] as ChatMessage[],
    }
  },
];

export const hospitals = [
    { id: 1, name: 'City Vet Clinic', distance: '3 km', location: 'Vijayawada, Andhra Pradesh', phone: '9502561672' },
    { id: 2, name: 'Kadapa Animal Care', distance: '8 km', location: 'Kadapa, Andhra Pradesh', phone: '9949511652' },
    { id: 3, name: 'Nellore Pet Hospital', distance: '10 km', location: 'Nellore, Andhra Pradesh', phone: '+918612331656' },
    { id: 4, name: 'Eluru Veterinary Services', distance: '5 km', location: 'Eluru, Andhra Pradesh', phone: '+918812230232' },
    { id: 5, name: 'Guntur Livestock Clinic', distance: '12 km', location: 'Guntur, Andhra Pradesh', phone: '+918632220102' },
    { id: 6, name: 'Hyderabad Pet Care', distance: '15 km', location: 'Hyderabad, Telangana', phone: '+914023352636' },
];

export const diseases = [
    {
        id: "dis001",
        name: "Foot-and-Mouth Disease (FMD)",
        symptoms: "Fever, blisters on the tongue, mouth, and feet, drooling, reluctance to move.",
        treatment: "Supportive care to prevent secondary infections. No specific cure. Vaccination is key for prevention.",
        prevention: "Regular vaccination, quarantine of new animals, biosecurity measures.",
        imageUrl: "https://picsum.photos/seed/dis1/400/200",
        imageHint: "sick cow"
    },
    {
        id: "dis002",
        name: "Blackleg",
        symptoms: "Lameness, swelling with a crackling sound on pressing the affected muscle, fever, loss of appetite.",
        treatment: "High doses of penicillin if caught early, but often fatal. Vaccination is crucial.",
        prevention: "Vaccinate calves at 3-4 months of age.",
        imageUrl: "https://picsum.photos/seed/dis2/400/200",
        imageHint: "lame cow"
    },
    {
        id: "dis003",
        name: "Mastitis",
        symptoms: "Inflammation of the udder, clots or flakes in milk, swollen or hard udder, fever.",
        treatment: "Antibiotics (intramammary or systemic), frequent milking, anti-inflammatory drugs.",
        prevention: "Maintain clean and dry bedding, proper milking hygiene, post-milking teat dipping.",
        imageUrl: "https://picsum.photos/seed/dis3/400/200",
        imageHint: "cow udder"
    },
    {
        id: "dis004",
        name: "Peste des Petits Ruminants (PPR)",
        symptoms: "High fever, sores in the mouth, diarrhea, pneumonia, discharge from eyes and nose.",
        treatment: "Supportive care, antibiotics for secondary bacterial infections. Highly contagious with high mortality.",
        prevention: "Vaccination is highly effective.",
        imageUrl: "https://picsum.photos/seed/dis4/400/200",
        imageHint: "sick goat"
    },
    {
        id: "dis005",
        name: "Haemorrhagic Septicaemia (HS)",
        symptoms: "High fever, profuse salivation, swelling in the throat and neck region, respiratory distress.",
        treatment: "Antibiotics like penicillin or oxytetracycline if administered very early. Mortality rate is high.",
        prevention: "Pre-monsoon vaccination is the most effective measure.",
        imageUrl: "https://picsum.photos/seed/dis5/400/200",
        imageHint: "sick buffalo"
    },
    {
        id: "dis006",
        name: "Anthrax",
        symptoms: "Sudden death is the most common sign. Other signs include high fever, staggering, and difficulty breathing. Dark, tarry blood may ooze from body openings.",
        treatment: "Usually ineffective due to rapid progression. Penicillin can be used in early stages.",
        prevention: "Annual vaccination in endemic areas. Do not open the carcass of an animal suspected of having Anthrax.",
        imageUrl: "https://picsum.photos/seed/dis6/400/200",
        imageHint: "dead animal"
    },
    {
        id: "dis007",
        name: "Brucellosis",
        symptoms: "In females, abortion or stillbirth is the most common sign. In males, inflammation of the testicles.",
        treatment: "No practical treatment for infected animals. Culling is often recommended to control spread.",
        prevention: "Vaccination of female calves, testing and removal of infected animals.",
        imageUrl: "https://picsum.photos/seed/dis7/400/200",
        imageHint: "pregnant cow"
    }
];

export const alerts = [
  { id: 1, title: 'FMD Outbreak Warning', message: 'High risk of Foot-and-Mouth Disease reported in Vikarabad district. Please ensure your livestock vaccinations are up to date.', date: '2024-07-20', severity: 'high' },
  { id: 2, title: 'Heatwave Advisory', message: 'Extreme heat expected for the next 3 days. Provide ample water and shade for your animals.', date: '2024-07-18', severity: 'medium' },
];

export const history = [
    { id: "HIST001", date: "2024-06-15", animal: "Cow", diagnosis: "Mastitis", vet: "Dr. Anjali Rao", status: "Resolved" },
    { id: "HIST002", date: "2024--06-10", animal: "Goat", diagnosis: "Pneumonia", vet: "Dr. Vikram Singh", status: "Resolved" },
    { id: "HIST003", date: "2024-05-28", animal: "Buffalo", diagnosis: " indigestion", vet: "Self-treated", status: "Resolved" },
    { id: "HIST004", date: "2024-05-20", animal: "Cow", diagnosis: "Foot-and-Mouth Disease", vet: "Dr. Priya Sharma", status: "Resolved" },
];

export const myLivestock = [
  { id: "LIV001", name: "Bessie", species: "Cow" },
  { id: "LIV002", name: "Billy", species: "Goat" },
];

export const vaccinationReminders = [
  { id: "VAC001", animalId: "Cow - Bessie", vaccine: "FMD Vaccine", dueDate: "2024-08-15", status: "Upcoming" },
  { id: "VAC002", animalId: "Goat - Billy", vaccine: "PPR Vaccine", dueDate: "2024-07-25", status: "Due" },
  { id: "VAC003", animalId: "Buffalo - Bubba", vaccine: "Blackleg Vaccine", dueDate: "2024-07-10", status: "Overdue" },
];


    
