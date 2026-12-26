
const saqQuestions = {

virology: [
    {
        question: "Describe the general structure of a typical enveloped virus.",
        marks: 5,
        modelAnswer: `
1. Viral genome: Contains either DNA or RNA, which carries the genetic information.
2. Capsid: A protein coat composed of capsomeres that surrounds and protects the viral genome.
3. Nucleocapsid: The combination of the viral genome and its associated capsid.
4. Lipid envelope: An outer membrane derived mainly from host-cell membranes during viral budding.
5. Glycoprotein spikes: Viral proteins embedded in the envelope that facilitate attachment to host-cell receptors and entry into susceptible cells.
        `,
        markingPoints: [
            "Identifies DNA or RNA as the viral genetic material.",
            "Describes the protein capsid and its protective function.",
            "Defines the nucleocapsid.",
            "Describes the lipid envelope and its origin.",
            "Explains the role of viral glycoprotein spikes."
        ]
    },

    {
        question: "Describe the major stages in the replication cycle of an animal virus.",
        marks: 8,
        modelAnswer: `
1. Attachment (adsorption): Viral attachment proteins bind to specific receptors on the susceptible host cell.
2. Penetration: The virus or its genome enters the host cell through receptor-mediated endocytosis, membrane fusion or other entry mechanisms.
3. Uncoating: The viral capsid is removed or disrupted, releasing the viral genome into the appropriate cellular compartment.
4. Early gene expression: Viral genes encoding regulatory proteins and enzymes are expressed.
5. Genome replication: The viral nucleic acid is replicated using host-cell or virus-encoded enzymes.
6. Late protein synthesis: Structural proteins, including capsid and envelope proteins, are produced.
7. Assembly and maturation: Newly synthesised viral genomes and structural proteins are assembled into infectious or nearly infectious virions.
8. Release: Progeny viruses leave the cell through cell lysis, budding or exocytosis, depending on the virus.
        `,
        markingPoints: [
            "Describes attachment to specific host-cell receptors.",
            "Explains viral penetration.",
            "Describes uncoating and genome release.",
            "Identifies early viral gene expression.",
            "Explains viral genome replication.",
            "Describes synthesis of structural proteins.",
            "Explains assembly and maturation of new virions.",
            "Describes release by lysis, budding or exocytosis."
        ]
    },

    {
        question: "Explain the mechanisms by which viruses cause disease in humans.",
        marks: 8,
        modelAnswer: `
1. Direct cellular damage: Viral replication may disrupt normal cellular functions and cause cell death.
2. Cytolysis: Some viruses cause destruction of infected host cells during replication and release.
3. Inhibition of host-cell synthesis: Viral infection may interfere with normal host-cell protein and nucleic acid synthesis.
4. Cell fusion: Some viruses induce infected cells to fuse, forming multinucleated giant cells called syncytia.
5. Immune-mediated injury: Host immune responses, including cytotoxic T-cell activity and inflammation, may damage infected tissues.
6. Persistent infection: Some viruses remain in the host for prolonged periods, causing chronic disease.
7. Latent infection: Certain viruses remain dormant in host cells and may reactivate later.
8. Oncogenesis: Some viruses interfere with cellular growth regulation and contribute to malignant transformation.
        `,
        markingPoints: [
            "Explains direct damage to infected cells.",
            "Describes viral cytolysis.",
            "Explains interference with host-cell synthesis.",
            "Describes syncytium formation.",
            "Explains immune-mediated tissue injury.",
            "Describes persistent viral infection.",
            "Distinguishes latent infection and reactivation.",
            "Explains virus-associated oncogenesis."
        ]
    },

    {
        question: "Differentiate between DNA viruses and RNA viruses, giving relevant examples.",
        marks: 6,
        modelAnswer: `
1. Genome: DNA viruses contain DNA, whereas RNA viruses contain RNA as their genetic material.
2. Replication site: Most DNA viruses replicate in the nucleus, while most RNA viruses replicate in the cytoplasm.
3. Exceptions: Poxviruses are DNA viruses that replicate in the cytoplasm, while influenza viruses are RNA viruses that replicate partly in the nucleus.
4. Enzymes: Many DNA viruses use host DNA polymerases, while RNA viruses generally require virus-encoded RNA-dependent RNA polymerases or other specialised enzymes.
5. Mutation: RNA viruses generally have higher mutation rates because many RNA polymerases lack effective proofreading mechanisms.
6. Examples: DNA viruses include herpesviruses, adenoviruses and papillomaviruses. RNA viruses include influenza viruses, polioviruses and coronaviruses.
        `,
        markingPoints: [
            "Correctly distinguishes DNA and RNA genomes.",
            "Identifies the usual replication sites.",
            "Mentions at least one important exception.",
            "Compares the enzymes involved in replication.",
            "Explains the generally higher mutation rates of RNA viruses.",
            "Provides appropriate examples of both groups."
        ]
    },

    {
        question: "Describe the pathogenesis and clinical manifestations of herpes simplex virus infection.",
        marks: 8,
        modelAnswer: `
1. Entry: HSV enters through mucosal surfaces or breaks in the skin.
2. Initial replication: The virus replicates in epithelial cells at the site of entry, producing local infection and vesicular lesions.
3. Cell damage: Viral replication causes epithelial cell injury, inflammation and vesicle formation.
4. Sensory nerve invasion: The virus enters sensory nerve endings and travels by retrograde axonal transport to sensory ganglia.
5. Latency: HSV establishes lifelong latent infection in sensory neurons, with viral DNA persisting in the neuronal nucleus.
6. Reactivation: Stress, fever, immunosuppression and other triggers may reactivate the virus, which travels back to peripheral tissues.
7. Clinical manifestations: HSV-1 commonly causes orolabial herpes, while HSV-2 commonly causes genital herpes, although either type can infect either site.
8. Severe disease: Infection may cause keratitis, encephalitis, neonatal herpes or disseminated disease, particularly in vulnerable patients.
        `,
        markingPoints: [
            "Identifies mucosal surfaces or damaged skin as portals of entry.",
            "Describes replication in epithelial cells.",
            "Explains vesicle formation and local tissue damage.",
            "Describes invasion of sensory nerve endings.",
            "Explains retrograde transport to sensory ganglia.",
            "Describes lifelong latency.",
            "Explains reactivation and recurrent lesions.",
            "Identifies important clinical manifestations and complications."
        ]
    },

    {
        question: "Explain the pathogenesis of HIV infection and how it leads to immunodeficiency.",
        marks: 8,
        modelAnswer: `
1. Transmission: HIV is transmitted through infected blood, sexual fluids and breast milk.
2. Target cells: The virus primarily infects CD4-positive T lymphocytes, macrophages and dendritic cells.
3. Attachment: HIV gp120 binds to the CD4 receptor and a co-receptor, usually CCR5 or CXCR4.
4. Fusion and entry: Viral gp41 mediates fusion of the viral envelope with the host-cell membrane.
5. Reverse transcription: Viral reverse transcriptase converts the single-stranded RNA genome into double-stranded DNA.
6. Integration: Viral integrase inserts the viral DNA into the host-cell genome, forming a provirus.
7. Replication and cell injury: Viral gene expression produces new virions, while direct viral effects and immune-mediated destruction contribute to CD4-cell loss.
8. Immunodeficiency: Progressive depletion and dysfunction of CD4 T lymphocytes impair cell-mediated immunity, increasing susceptibility to opportunistic infections and certain malignancies.
        `,
        markingPoints: [
            "Identifies major routes of HIV transmission.",
            "Identifies the principal target cells.",
            "Explains gp120 binding to CD4 and co-receptors.",
            "Describes gp41-mediated fusion.",
            "Explains reverse transcription.",
            "Describes integration of viral DNA into the host genome.",
            "Explains viral replication and CD4-cell destruction.",
            "Links CD4-cell depletion to opportunistic infections and AIDS."
        ]
    },

    {
        question: "Describe the structure, transmission, pathogenesis and clinical features of influenza virus infection.",
        marks: 8,
        modelAnswer: `
1. Classification: Influenza viruses belong to the family Orthomyxoviridae and possess a segmented, negative-sense single-stranded RNA genome.
2. Structure: They are enveloped viruses with haemagglutinin (HA) and neuraminidase (NA) surface glycoproteins.
3. Transmission: Spread occurs mainly through respiratory particles and contaminated hands or surfaces.
4. Attachment: Haemagglutinin binds to sialic acid-containing receptors on respiratory epithelial cells.
5. Replication: The virus enters respiratory cells, replicates and produces progeny virions.
6. Tissue injury: Viral replication damages respiratory epithelium and triggers inflammation.
7. Clinical features: Patients commonly develop sudden fever, headache, myalgia, malaise, dry cough and sore throat.
8. Complications: These include primary viral pneumonia, secondary bacterial pneumonia and worsening of underlying cardiopulmonary disease.
        `,
        markingPoints: [
            "Identifies the Orthomyxoviridae family.",
            "Describes the segmented negative-sense RNA genome.",
            "Identifies the envelope, HA and NA.",
            "Describes the main routes of transmission.",
            "Explains HA-mediated attachment.",
            "Describes replication and respiratory epithelial injury.",
            "Lists characteristic clinical manifestations.",
            "Identifies important complications."
        ]
    },

    {
        question: "Describe the pathogenesis, clinical features and laboratory diagnosis of hepatitis B virus infection.",
        marks: 8,
        modelAnswer: `
1. Transmission: HBV spreads through infected blood, sexual contact and perinatal transmission.
2. Target organ: The virus primarily infects hepatocytes.
3. Viral replication: HBV enters hepatocytes and uses its partially double-stranded DNA genome and reverse transcriptase during replication.
4. Liver injury: Much of the hepatocellular damage results from the host immune response against infected hepatocytes rather than direct viral cytotoxicity.
5. Acute infection: Clinical features may include malaise, anorexia, nausea, right upper quadrant discomfort, dark urine and jaundice.
6. Chronic infection: Persistent infection may lead to chronic hepatitis, cirrhosis and hepatocellular carcinoma.
7. HBsAg: Its presence generally indicates current HBV infection.
8. Other markers: IgM anti-HBc suggests acute or recent infection, while HBeAg generally indicates active viral replication and increased infectivity. HBV DNA testing helps assess viral replication.
        `,
        markingPoints: [
            "Identifies blood-borne, sexual and perinatal transmission.",
            "Identifies hepatocytes as the main target cells.",
            "Explains the role of reverse transcription in replication.",
            "Describes immune-mediated hepatocellular injury.",
            "Lists manifestations of acute hepatitis B.",
            "Identifies complications of chronic infection.",
            "Explains the significance of HBsAg.",
            "Interprets IgM anti-HBc, HBeAg and HBV DNA."
        ]
    },

    {
        question: "Discuss the major laboratory methods used in the diagnosis of viral infections.",
        marks: 8,
        modelAnswer: `
1. Specimen collection: Appropriate specimens include blood, serum, respiratory swabs, cerebrospinal fluid, stool and tissue, depending on the suspected infection.
2. Direct antigen detection: Viral antigens may be detected using immunoassays such as ELISA or rapid lateral-flow tests.
3. Nucleic acid detection: PCR and other nucleic acid amplification tests detect viral DNA or RNA with high sensitivity.
4. Reverse-transcription PCR: RT-PCR is used to detect RNA viruses after conversion of RNA into complementary DNA.
5. Serology: Detection of virus-specific IgM may suggest recent infection, while IgG may indicate past infection, immunity or a later stage of infection.
6. Viral culture: Susceptible cell cultures may be used to isolate certain viruses, although this is less commonly used for routine diagnosis.
7. Microscopy and histopathology: Cytopathic effects, inclusion bodies and characteristic tissue changes may provide diagnostic clues.
8. Interpretation: Results must be interpreted in relation to specimen quality, timing of collection, clinical presentation and the limitations of each test.
        `,
        markingPoints: [
            "Identifies appropriate clinical specimens.",
            "Describes viral antigen detection.",
            "Explains PCR and nucleic acid amplification.",
            "Describes RT-PCR for RNA viruses.",
            "Distinguishes IgM and IgG in serological diagnosis.",
            "Describes viral culture.",
            "Mentions microscopy or histopathological findings.",
            "Explains the importance of clinical and laboratory correlation."
        ]
    },

    {
        question: "Describe the major classes of antiviral drugs and explain their mechanisms of action, giving examples.",
        marks: 8,
        modelAnswer: `
1. Attachment and entry inhibitors: These prevent viral attachment to host-cell receptors or fusion with the host-cell membrane. Examples include maraviroc and enfuvirtide in HIV treatment.
2. Uncoating inhibitors: These interfere with the release of the viral genome from the capsid. Amantadine acts against the M2 ion channel of influenza A, although resistance limits its routine use.
3. Nucleoside or nucleotide analogues: These inhibit viral nucleic acid synthesis after activation within cells. Examples include acyclovir for herpesvirus infections and tenofovir for HIV and hepatitis B.
4. Reverse transcriptase inhibitors: These block the conversion of HIV RNA into DNA. Examples include zidovudine and tenofovir.
5. Integrase inhibitors: These prevent integration of HIV DNA into the host genome. An example is dolutegravir.
6. Protease inhibitors: These inhibit viral proteases and prevent maturation of infectious virions. Examples include darunavir and ritonavir.
7. Neuraminidase inhibitors: Oseltamivir and zanamivir inhibit influenza neuraminidase, reducing release of newly formed virions.
8. General principle: Antiviral drugs target specific stages or enzymes in viral replication and are selected according to the virus, resistance patterns and clinical circumstances.
        `,
        markingPoints: [
            "Describes attachment or entry inhibitors with an example.",
            "Explains uncoating inhibition and gives an example.",
            "Describes nucleoside or nucleotide analogues.",
            "Explains reverse transcriptase inhibition.",
            "Describes integrase inhibition.",
            "Explains protease inhibition.",
            "Describes neuraminidase inhibition.",
            "Links antiviral drug action to specific stages of viral replication."  
        ]
    }
],


bacteriology: [
    {
        question: "Describe the major structural components of a typical bacterial cell and state their functions.",
        marks: 8,
        modelAnswer: `
1. Cell wall: Composed mainly of peptidoglycan and provides shape, rigidity and protection against osmotic lysis.
2. Cytoplasmic membrane: A selectively permeable phospholipid bilayer that regulates transport and participates in energy generation.
3. Cytoplasm: Contains water, enzymes, nutrients and other cellular components required for metabolism.
4. Nucleoid: Contains the bacterial chromosome, usually a single circular double-stranded DNA molecule.
5. Ribosomes: 70S ribosomes responsible for protein synthesis.
6. Capsule or slime layer: An external glycocalyx that may prevent phagocytosis, promote adhesion and contribute to biofilm formation.
7. Flagella: Structures responsible for bacterial motility.
8. Pili and fimbriae: Assist in attachment to surfaces; specialised sex pili participate in bacterial conjugation.
        `,
        markingPoints: [
            "Describes the peptidoglycan cell wall and its functions.",
            "Explains the functions of the cytoplasmic membrane.",
            "Describes the cytoplasm.",
            "Identifies the nucleoid and bacterial chromosome.",
            "Identifies 70S ribosomes and protein synthesis.",
            "Describes the capsule and its protective role.",
            "Explains the function of flagella.",
            "Describes pili and fimbriae."
        ]
    },

    {
        question: "Differentiate between Gram-positive and Gram-negative bacteria.",
        marks: 8,
        modelAnswer: `
1. Peptidoglycan: Gram-positive bacteria have a thick peptidoglycan layer, while Gram-negative bacteria have a thin peptidoglycan layer.
2. Outer membrane: Gram-positive bacteria lack an outer membrane, whereas Gram-negative bacteria possess an outer membrane.
3. Teichoic acids: Present in Gram-positive bacteria and absent in Gram-negative bacteria.
4. Lipopolysaccharide: Gram-negative bacteria possess LPS in their outer membrane; its lipid A component acts as endotoxin.
5. Periplasmic space: Generally less prominent in Gram-positive bacteria but well developed in Gram-negative bacteria.
6. Gram staining: Gram-positive bacteria retain the crystal violet-iodine complex and appear purple.
7. Gram-negative staining: They are decolourised by alcohol and take up the counterstain, appearing pink or red.
8. Examples: Staphylococcus aureus is Gram-positive, while Escherichia coli is Gram-negative.
        `,
        markingPoints: [
            "Compares peptidoglycan thickness.",
            "Identifies the presence or absence of an outer membrane.",
            "Mentions teichoic acids in Gram-positive bacteria.",
            "Identifies LPS and lipid A in Gram-negative bacteria.",
            "Compares the periplasmic space.",
            "Explains the purple appearance of Gram-positive bacteria.",
            "Explains the pink appearance of Gram-negative bacteria.",
            "Provides correct examples."
        ]
    },

    {
        question: "Describe the phases of the bacterial growth curve in a closed culture system.",
        marks: 6,
        modelAnswer: `
1. Lag phase: Bacteria adapt to the new environment, synthesise enzymes and cellular components, but show little or no increase in cell number.
2. Log or exponential phase: Bacteria divide rapidly at a constant maximum rate, resulting in exponential population growth.
3. Stationary phase: Nutrient depletion and accumulation of toxic waste products cause the rate of cell division to equal the rate of cell death.
4. Death or decline phase: Viable bacterial numbers decrease as cells die faster than new cells are produced.
5. Generation time: This is the time required for a bacterial population to double during exponential growth.
6. Clinical significance: The growth phase influences bacterial metabolism, susceptibility to certain antibiotics and laboratory culture results.
        `,
        markingPoints: [
            "Describes the lag phase.",
            "Explains exponential multiplication during log phase.",
            "Describes the stationary phase.",
            "Explains the death phase.",
            "Defines generation time.",
            "States the clinical or laboratory significance of growth phases."
        ]
    },

    {
        question: "Explain the mechanisms by which bacteria cause disease in humans.",
        marks: 8,
        modelAnswer: `
1. Adhesion: Bacteria use adhesins, pili and fimbriae to attach to host tissues and resist mechanical removal.
2. Invasion: Some bacteria penetrate epithelial barriers and spread into deeper tissues.
3. Toxin production: Exotoxins interfere with host-cell functions and may cause tissue damage or systemic effects.
4. Endotoxin: Lipopolysaccharide from Gram-negative bacteria can trigger excessive inflammatory responses, fever, hypotension and septic shock.
5. Tissue destruction: Bacterial enzymes such as hyaluronidase, collagenase and streptokinase facilitate spread and tissue injury.
6. Immune evasion: Capsules, antigenic variation and intracellular survival help bacteria avoid host immune defences.
7. Inflammation: Host immune responses may cause tissue injury through inflammatory mediators and recruited immune cells.
8. Biofilm formation: Bacteria embedded in biofilms may resist host defences and antimicrobial treatment, contributing to persistent infections.
        `,
        markingPoints: [
            "Explains bacterial adhesion.",
            "Describes tissue invasion.",
            "Explains exotoxin-mediated disease.",
            "Describes endotoxin-mediated effects.",
            "Identifies tissue-damaging bacterial enzymes.",
            "Explains mechanisms of immune evasion.",
            "Describes inflammatory tissue injury.",
            "Explains the role of biofilms in persistent infection."
        ]
    },

    {
        question: "Differentiate between exotoxins and endotoxins.",
        marks: 8,
        modelAnswer: `
1. Nature: Exotoxins are proteins produced and released by certain bacteria, whereas endotoxin is the lipid A component of lipopolysaccharide.
2. Source: Exotoxins may be produced by Gram-positive and Gram-negative bacteria, while endotoxin is associated with Gram-negative bacteria.
3. Release: Exotoxins are usually actively secreted, while endotoxin is mainly released during bacterial cell disruption and outer-membrane vesicle release.
4. Heat stability: Many exotoxins are heat-labile, whereas endotoxin is relatively heat-stable.
5. Potency: Exotoxins are generally highly potent and may act on specific cellular targets.
6. Effects: Exotoxins may cause neurotoxicity, enterotoxicity or cytotoxicity; endotoxin causes systemic inflammatory effects.
7. Toxoids: Some exotoxins can be converted into toxoids for vaccine production; endotoxin cannot be converted into a conventional toxoid.
8. Examples: Tetanus toxin is an exotoxin, while the lipid A component of E. coli LPS is an endotoxin.
        `,
        markingPoints: [
            "Correctly identifies the chemical nature of exotoxins.",
            "Identifies endotoxin as lipid A of LPS.",
            "Compares their bacterial sources.",
            "Compares their release mechanisms.",
            "Compares heat stability.",
            "Explains differences in potency and action.",
            "Explains toxoid production.",
            "Provides appropriate examples."
        ]
    },

    {
        question: "Describe the mechanisms of action of the major classes of antibacterial agents.",
        marks: 8,
        modelAnswer: `
1. Cell wall synthesis inhibitors: Beta-lactams bind penicillin-binding proteins and inhibit peptidoglycan cross-linking. Examples include penicillins and cephalosporins.
2. Glycopeptides: Vancomycin binds D-Ala-D-Ala termini of peptidoglycan precursors and inhibits cell wall synthesis.
3. Protein synthesis inhibitors: Aminoglycosides bind the 30S ribosomal subunit and cause misreading of mRNA.
4. Tetracyclines: Bind the 30S subunit and prevent attachment of aminoacyl-tRNA.
5. Macrolides: Bind the 50S ribosomal subunit and inhibit translocation.
6. Nucleic acid synthesis inhibitors: Fluoroquinolones inhibit DNA gyrase and topoisomerase IV, while rifampicin inhibits bacterial RNA polymerase.
7. Folate synthesis inhibitors: Sulfonamides inhibit dihydropteroate synthase, while trimethoprim inhibits dihydrofolate reductase.
8. Cell membrane disruptors: Polymyxins disrupt bacterial membranes, increasing membrane permeability and causing cell death.
        `,
        markingPoints: [
            "Explains beta-lactam inhibition of cell wall synthesis.",
            "Describes vancomycin action.",
            "Explains aminoglycoside action.",
            "Describes tetracycline action.",
            "Explains macrolide action.",
            "Describes fluoroquinolone or rifampicin action.",
            "Explains folate pathway inhibition.",
            "Describes polymyxin-mediated membrane disruption."
        ]
    },

    {
        question: "Explain the major mechanisms of bacterial resistance to antimicrobial agents.",
        marks: 8,
        modelAnswer: `
1. Enzymatic drug inactivation: Bacteria produce enzymes that destroy or modify antibiotics, such as beta-lactamases that hydrolyse beta-lactam antibiotics.
2. Alteration of drug targets: Changes in penicillin-binding proteins, ribosomal structures or DNA gyrase reduce antibiotic binding.
3. Reduced permeability: Changes in porin channels may prevent antibiotics from entering bacterial cells.
4. Active efflux: Efflux pumps transport antibiotics out of bacterial cells, reducing intracellular drug concentrations.
5. Metabolic bypass: Bacteria may develop alternative metabolic pathways that bypass the inhibited process.
6. Target protection: Some bacterial proteins protect antibiotic targets from drug binding.
7. Biofilm formation: Biofilms limit antimicrobial penetration and contain bacteria with reduced metabolic activity, promoting persistence.
8. Genetic acquisition: Resistance genes may spread through plasmids, transposons and integrons, including by conjugation, transformation and transduction.
        `,
        markingPoints: [
            "Explains enzymatic drug inactivation.",
            "Describes alteration of antimicrobial targets.",
            "Explains reduced permeability.",
            "Describes active efflux pumps.",
            "Explains metabolic bypass.",
            "Describes target protection.",
            "Explains the contribution of biofilms.",
            "Identifies horizontal gene transfer mechanisms."
        ]
    },

    {
        question: "Describe the major methods used for the laboratory diagnosis of bacterial infections.",
        marks: 8,
        modelAnswer: `
1. Specimen collection: Appropriate specimens include blood, urine, sputum, pus, cerebrospinal fluid and tissue, depending on the suspected infection.
2. Direct microscopy: Gram staining and other stains provide rapid information about bacterial morphology and arrangement.
3. Culture: Specimens are inoculated onto appropriate culture media to isolate bacterial pathogens.
4. Colony examination: Colony morphology, haemolysis, pigmentation and growth characteristics provide preliminary identification clues.
5. Biochemical identification: Tests such as catalase, coagulase, oxidase and carbohydrate utilisation help identify bacteria.
6. Antigen detection: Immunological methods may detect specific bacterial antigens in clinical specimens.
7. Molecular methods: PCR and other nucleic acid tests detect bacterial genetic material.
8. Antimicrobial susceptibility testing: Methods such as disc diffusion and minimum inhibitory concentration testing help guide antibiotic selection.
        `,
        markingPoints: [
            "Identifies appropriate clinical specimens.",
            "Describes direct microscopy and staining.",
            "Explains bacterial culture.",
            "Describes colony characteristics.",
            "Mentions biochemical identification tests.",
            "Describes antigen detection.",
            "Explains molecular diagnostic methods.",
            "Describes antimicrobial susceptibility testing."
        ]
    },

    {
        question: "Describe the process of bacterial sporulation and germination and explain their importance.",
        marks: 8,
        modelAnswer: `
1. Definition: Sporulation is the process by which certain bacteria form highly resistant dormant structures called endospores.
2. Trigger: It commonly occurs under unfavourable environmental conditions, such as nutrient depletion.
3. DNA replication: The bacterial chromosome is replicated before asymmetric cell division.
4. Septum formation: An asymmetric septum separates the forespore from the mother cell.
5. Engulfment: The mother cell engulfs the forespore, forming a double membrane.
6. Maturation: The developing endospore accumulates calcium dipicolinate and protective small acid-soluble spore proteins, and develops a cortex and coat.
7. Release: The mother cell undergoes lysis, releasing the mature endospore.
8. Germination: Under favourable conditions, the endospore rehydrates and resumes metabolic activity, developing into a vegetative bacterial cell. Endospores are important in bacterial survival and infection control because they resist heat, drying and many disinfectants.
        `,
        markingPoints: [
            "Defines bacterial sporulation and endospores.",
            "Identifies environmental triggers.",
            "Describes chromosome replication.",
            "Explains asymmetric septum formation.",
            "Describes engulfment of the forespore.",
            "Identifies protective spore components.",
            "Explains release of the mature endospore.",
            "Describes germination and the importance of spores."
        ]
    },

    {
        question: "Discuss the major principles of prevention and control of bacterial infections.",
        marks: 8,
        modelAnswer: `
1. Hand hygiene: Proper handwashing and alcohol-based hand rubs reduce transmission of bacterial pathogens.
2. Sterilisation: Complete destruction of all microorganisms, including bacterial spores, using methods such as autoclaving.
3. Disinfection: Use of chemical or physical methods to reduce or eliminate pathogenic microorganisms on inanimate surfaces.
4. Aseptic technique: Appropriate clinical and laboratory procedures reduce contamination and healthcare-associated infections.
5. Isolation and infection prevention: Appropriate precautions help prevent spread from infected or colonised individuals.
6. Vaccination: Immunisation protects against selected bacterial diseases, such as diphtheria, tetanus, pertussis and pneumococcal disease.
7. Appropriate antimicrobial use: Rational prescribing and antimicrobial stewardship reduce selection and spread of resistance.
8. Public health measures: Safe water, sanitation, food hygiene, surveillance and health education reduce community transmission.
        `,
        markingPoints: [
            "Explains the importance of hand hygiene.",
            "Defines sterilisation and gives an example.",
            "Defines disinfection.",
            "Describes aseptic technique.",
            "Explains isolation and infection prevention.",
            "Gives examples of bacterial vaccines.",
            "Explains antimicrobial stewardship.",
            "Describes public health prevention measures."
        ]
    }
],

   
mycology: [
    {
        question: "Describe the general characteristics of medically important fungi.",
        marks: 8,
        modelAnswer: `
1. Fungi are eukaryotic organisms with a true nucleus and membrane-bound organelles.
2. Their cell walls contain chitin, glucans and mannans.
3. Their cell membranes contain ergosterol rather than cholesterol as the major sterol.
4. They are heterotrophic organisms that obtain nutrients through absorption.
5. Yeasts are unicellular fungi that commonly reproduce by budding or fission.
6. Moulds are multicellular fungi composed of branching filaments called hyphae.
7. Some fungi are dimorphic and exist as moulds in the environment and yeast-like forms in host tissues, depending on the species and environmental conditions.
8. Fungi reproduce sexually or asexually through the production of spores.
        `,
        markingPoints: [
            "Identifies fungi as eukaryotic organisms.",
            "Mentions chitin, glucans and mannans in fungal cell walls.",
            "Identifies ergosterol in fungal cell membranes.",
            "Explains their heterotrophic mode of nutrition.",
            "Describes yeasts.",
            "Describes moulds and hyphae.",
            "Explains fungal dimorphism.",
            "Describes sexual and asexual reproduction."
        ]
    },

    {
        question: "Differentiate between yeasts, moulds and dimorphic fungi.",
        marks: 6,
        modelAnswer: `
1. Yeasts: Unicellular fungi that usually reproduce by budding or fission. Colonies are commonly smooth and creamy.
2. Moulds: Multicellular fungi consisting of branching hyphae that form a mycelium. They commonly produce asexual or sexual spores.
3. Dimorphic fungi: Fungi capable of existing in two morphological forms depending on environmental conditions.
4. Thermal dimorphism: Many medically important dimorphic fungi grow as moulds at approximately 25°C and as yeast or tissue forms at approximately 37°C.
5. Examples of yeasts: Candida species and Cryptococcus neoformans.
6. Examples of moulds and dimorphic fungi: Aspergillus species are moulds, while Histoplasma capsulatum and Blastomyces dermatitidis are examples of dimorphic fungi.
        `,
        markingPoints: [
            "Defines yeasts and describes their reproduction.",
            "Defines moulds and explains hyphal structure.",
            "Defines dimorphic fungi.",
            "Explains temperature-dependent dimorphism.",
            "Provides appropriate yeast examples.",
            "Provides appropriate mould and dimorphic fungal examples."
        ]
    },

    {
        question: "Describe the pathogenesis and clinical manifestations of Candida albicans infection.",
        marks: 8,
        modelAnswer: `
1. Candida albicans is a commensal yeast commonly found on mucosal surfaces and in the gastrointestinal tract.
2. Predisposing factors include antibiotic use, diabetes mellitus, immunosuppression, pregnancy and disruption of normal microbial flora.
3. Adhesion: The organism attaches to epithelial cells using surface adhesins.
4. Morphological transition: It can switch between yeast and hyphal forms, facilitating tissue invasion.
5. Enzyme production: Secreted aspartyl proteinases and phospholipases contribute to tissue invasion and damage.
6. Biofilm formation: Candida can form biofilms on mucosal surfaces and medical devices, contributing to persistent infection.
7. Superficial disease: It causes oral thrush, vulvovaginal candidiasis and intertriginous skin infections.
8. Invasive disease: In susceptible patients, it may cause bloodstream infection and disseminated candidiasis involving internal organs.
        `,
        markingPoints: [
            "Identifies Candida albicans as a commensal organism.",
            "Lists important predisposing factors.",
            "Explains adhesion to host tissues.",
            "Describes yeast-to-hypha transition.",
            "Identifies tissue-damaging enzymes.",
            "Explains biofilm formation.",
            "Lists superficial clinical manifestations.",
            "Describes invasive candidiasis."
        ]
    },

    {
        question: "Describe the pathogenesis, clinical features and laboratory diagnosis of cryptococcosis.",
        marks: 8,
        modelAnswer: `
1. Cryptococcus neoformans is an encapsulated environmental yeast associated with soil contaminated by bird droppings.
2. Infection usually follows inhalation of airborne fungal cells or spores.
3. Initial infection occurs in the lungs and may be asymptomatic or produce respiratory symptoms.
4. The polysaccharide capsule inhibits phagocytosis and is an important virulence factor.
5. Melanin production helps protect the organism against oxidative stress.
6. In immunocompromised individuals, especially those with advanced HIV infection, the organism may disseminate through the bloodstream to the central nervous system.
7. Clinical manifestations include pulmonary cryptococcosis and subacute meningitis, which may present with headache, fever, vomiting and altered mental status.
8. Diagnosis includes cerebrospinal fluid cryptococcal antigen testing, serum antigen testing, microscopy using India ink, fungal culture and histopathology.
        `,
        markingPoints: [
            "Identifies Cryptococcus neoformans.",
            "Describes environmental source and inhalational transmission.",
            "Explains initial pulmonary infection.",
            "Describes the antiphagocytic polysaccharide capsule.",
            "Identifies melanin as a virulence factor.",
            "Explains dissemination to the central nervous system.",
            "Lists important clinical manifestations.",
            "Describes appropriate laboratory diagnostic methods."
        ]
    },

    {
        question: "Describe the pathogenesis and clinical manifestations of aspergillosis.",
        marks: 8,
        modelAnswer: `
1. Aspergillus species are environmental moulds commonly found in soil, decaying vegetation and dust.
2. Infection occurs mainly through inhalation of airborne conidia.
3. In immunocompetent individuals, inhaled conidia are generally eliminated by alveolar macrophages and neutrophils.
4. In immunocompromised patients, impaired host defences allow conidia to germinate into hyphae.
5. Hyphae may invade pulmonary tissue and blood vessels, causing tissue necrosis and haemorrhage.
6. Allergic bronchopulmonary aspergillosis occurs as a hypersensitivity response, particularly in individuals with asthma or cystic fibrosis.
7. Aspergilloma is a fungal ball that develops within a pre-existing lung cavity and may cause haemoptysis.
8. Invasive aspergillosis may cause severe pulmonary disease and dissemination to organs such as the brain.
        `,
        markingPoints: [
            "Identifies Aspergillus as an environmental mould.",
            "Describes inhalation of conidia.",
            "Explains normal host defence mechanisms.",
            "Describes germination and hyphal formation in susceptible patients.",
            "Explains tissue and vascular invasion.",
            "Describes allergic bronchopulmonary aspergillosis.",
            "Explains aspergilloma.",
            "Describes invasive and disseminated aspergillosis."
        ]
    },

    {
        question: "Describe the pathogenesis and clinical manifestations of dermatophytosis.",
        marks: 8,
        modelAnswer: `
1. Dermatophytes are keratinophilic fungi that infect keratinised tissues, including skin, hair and nails.
2. Important genera include Trichophyton, Microsporum and Epidermophyton.
3. Transmission occurs through direct contact with infected humans, animals or contaminated objects and soil.
4. Dermatophytes adhere to keratinised surfaces and produce keratinases and other proteolytic enzymes.
5. These enzymes facilitate invasion and utilisation of keratin.
6. Infection is usually restricted to superficial keratinised tissues because dermatophytes generally do not invade living deeper tissues.
7. Clinical manifestations include tinea capitis, tinea corporis, tinea cruris, tinea pedis and tinea unguium.
8. Inflammation may produce itching, scaling, erythema, broken hairs and nail thickening, depending on the site of infection.
        `,
        markingPoints: [
            "Defines dermatophytes and identifies affected tissues.",
            "Names the three major dermatophyte genera.",
            "Describes routes of transmission.",
            "Explains adhesion to keratinised tissue.",
            "Identifies keratinases and their function.",
            "Explains superficial tissue involvement.",
            "Lists common forms of tinea.",
            "Describes characteristic clinical manifestations."
        ]
    },

    {
        question: "Describe the pathogenesis and clinical manifestations of histoplasmosis.",
        marks: 8,
        modelAnswer: `
1. Histoplasma capsulatum is a thermally dimorphic fungus associated with soil enriched with bird or bat droppings.
2. Infection occurs through inhalation of airborne microconidia.
3. In the lungs, the inhaled conidia convert into yeast forms at body temperature.
4. Yeast cells are taken up by alveolar macrophages and can survive and multiply intracellularly.
5. The organism may disseminate through the reticuloendothelial system, particularly in immunocompromised individuals.
6. Cell-mediated immunity is important in controlling infection.
7. Many infections are asymptomatic or produce an acute pulmonary illness resembling influenza or pneumonia.
8. Severe or disseminated disease may involve the liver, spleen, bone marrow and other organs, particularly in immunocompromised patients.
        `,
        markingPoints: [
            "Identifies Histoplasma capsulatum.",
            "Describes its environmental association.",
            "Explains inhalation of microconidia.",
            "Describes conversion into yeast forms.",
            "Explains intracellular survival in macrophages.",
            "Describes dissemination and the role of cell-mediated immunity.",
            "Lists manifestations of pulmonary disease.",
            "Identifies important sites of disseminated infection."
        ]
    },

    {
        question: "Describe the laboratory diagnosis of medically important fungal infections.",
        marks: 8,
        modelAnswer: `
1. Specimen collection: Depending on the suspected infection, specimens include skin scrapings, nail clippings, hair, sputum, blood, cerebrospinal fluid and tissue biopsies.
2. Direct microscopy: Potassium hydroxide (KOH) wet mounts help demonstrate fungal hyphae and yeast cells in clinical specimens.
3. Histopathology: Special stains such as periodic acid-Schiff and Grocott-Gomori methenamine silver demonstrate fungi in tissue.
4. Fungal culture: Specimens may be cultured on Sabouraud dextrose agar and other appropriate media.
5. Colony examination: Colony appearance, pigmentation, growth rate and texture provide preliminary identification clues.
6. Microscopic identification: Lactophenol cotton blue preparations may demonstrate fungal hyphae, conidia and other reproductive structures.
7. Antigen and antibody detection: Immunological tests are useful in selected infections, including cryptococcosis and histoplasmosis.
8. Molecular diagnosis: PCR and other molecular methods can identify fungal pathogens and may assist in detecting invasive fungal infections.
        `,
        markingPoints: [
            "Identifies appropriate clinical specimens.",
            "Explains the use of KOH microscopy.",
            "Describes histopathological stains.",
            "Explains fungal culture and suitable media.",
            "Describes colony characteristics.",
            "Explains microscopic identification using fungal structures.",
            "Describes antigen or antibody testing.",
            "Identifies molecular diagnostic methods."
        ]
    },

    {
        question: "Describe the mechanisms of action of the major classes of antifungal drugs, giving examples.",
        marks: 8,
        modelAnswer: `
1. Polyenes: Amphotericin B and nystatin bind to ergosterol in fungal cell membranes, disrupting membrane integrity and causing leakage of cellular contents.
2. Azoles: Fluconazole, itraconazole and voriconazole inhibit fungal lanosterol 14-alpha-demethylase, interfering with ergosterol synthesis.
3. Echinocandins: Caspofungin, micafungin and anidulafungin inhibit beta-1,3-D-glucan synthesis, weakening the fungal cell wall.
4. Allylamines: Terbinafine inhibits squalene epoxidase, reducing ergosterol synthesis and causing accumulation of toxic squalene.
5. Flucytosine: This drug is converted within fungal cells into metabolites that interfere with DNA and RNA synthesis.
6. Griseofulvin: Interferes with fungal microtubules and mitosis and is used mainly for dermatophyte infections.
7. Target differences: Antifungal drugs exploit differences between fungal and human cells, particularly ergosterol-containing membranes and fungal cell walls.
8. Drug selection: Treatment depends on the fungal species, site and severity of infection, susceptibility and patient factors.
        `,
        markingPoints: [
            "Explains polyene action and gives examples.",
            "Describes azole inhibition of ergosterol synthesis.",
            "Explains echinocandin inhibition of fungal cell wall synthesis.",
            "Describes terbinafine action.",
            "Explains flucytosine action.",
            "Describes griseofulvin action.",
            "Identifies fungal-specific drug targets.",
            "Explains factors influencing antifungal selection."
        ]
    },

    {
        question: "Differentiate between superficial, cutaneous, subcutaneous and systemic fungal infections, giving examples.",
        marks: 8,
        modelAnswer: `
1. Superficial mycoses: Infections limited to the outermost layers of skin or hair shafts, with minimal tissue invasion. An example is pityriasis versicolor caused by Malassezia species.
2. Cutaneous mycoses: Infections involving keratinised tissues such as skin, hair and nails. Dermatophytes are the major causes.
3. Subcutaneous mycoses: Infections involving the dermis, subcutaneous tissue and sometimes lymphatics, usually following traumatic implantation of fungi.
4. Examples of subcutaneous infections include sporotrichosis, chromoblastomycosis and eumycetoma.
5. Systemic mycoses: Infections involving internal organs, often beginning in the lungs after inhalation of fungal propagules.
6. Examples include histoplasmosis, blastomycosis and coccidioidomycosis.
7. Opportunistic mycoses: Infections caused by fungi that mainly produce serious disease in individuals with impaired host defences.
8. Examples include candidiasis, invasive aspergillosis, cryptococcosis and mucormycosis.
        `,
        markingPoints: [
            "Defines superficial mycoses and gives an example.",
            "Defines cutaneous mycoses.",
            "Explains subcutaneous fungal infection.",
            "Provides examples of subcutaneous mycoses.",
            "Defines systemic fungal infections.",
            "Provides examples of systemic mycoses.",
            "Explains opportunistic fungal infections.",
            "Provides appropriate examples of opportunistic mycoses."
        ]
    }
],


   
parasitology: [
    {
        question: "Differentiate between protozoa and helminths, giving examples of medically important parasites.",
        marks: 8,
        modelAnswer: `
1. Protozoa are unicellular eukaryotic organisms, whereas helminths are multicellular parasitic worms.
2. Protozoa are generally microscopic, while adult helminths are usually macroscopic.
3. Protozoa may reproduce asexually and, in some species, sexually within their hosts.
4. Helminths generally reproduce sexually, producing eggs and larvae during their life cycles.
5. Protozoa may exist as trophozoites and cysts, depending on the species.
6. Helminths are classified into nematodes, cestodes and trematodes.
7. Examples of protozoa include Plasmodium, Entamoeba histolytica and Giardia duodenalis.
8. Examples of helminths include Ascaris lumbricoides, Taenia species and Schistosoma species.
        `,
        markingPoints: [
            "Defines protozoa as unicellular eukaryotes.",
            "Defines helminths as multicellular parasitic worms.",
            "Compares their general size and organisation.",
            "Compares their reproductive characteristics.",
            "Describes important protozoan forms.",
            "Identifies the three major helminth groups.",
            "Provides appropriate protozoan examples.",
            "Provides appropriate helminth examples."
        ]
    },

    {
        question: "Explain the differences between definitive, intermediate, paratenic and reservoir hosts, giving examples.",
        marks: 8,
        modelAnswer: `
1. Definitive host: The host in which a parasite undergoes sexual reproduction or reaches sexual maturity.
2. Intermediate host: The host in which larval development or asexual multiplication occurs.
3. Paratenic host: A transport host in which the parasite survives without undergoing essential development.
4. Reservoir host: An animal or human host that maintains a parasite in nature and serves as a source of infection for other susceptible hosts.
5. In malaria, the female Anopheles mosquito is the definitive host because sexual reproduction occurs in it.
6. Humans are the intermediate host of Plasmodium because asexual multiplication occurs in human tissues and red blood cells.
7. Dogs may act as reservoir hosts for Leishmania infantum.
8. Paratenic hosts occur in the life cycles of certain helminths, such as Toxocara species.
        `,
        markingPoints: [
            "Correctly defines a definitive host.",
            "Correctly defines an intermediate host.",
            "Correctly defines a paratenic host.",
            "Correctly defines a reservoir host.",
            "Identifies the mosquito as the definitive host of Plasmodium.",
            "Identifies humans as the intermediate host of Plasmodium.",
            "Provides an appropriate reservoir host example.",
            "Provides an appropriate paratenic host example."
        ]
    },

    {
        question: "Describe the life cycle, pathogenesis and clinical manifestations of Entamoeba histolytica infection.",
        marks: 8,
        modelAnswer: `
1. Infection occurs through ingestion of mature quadrinucleate cysts in contaminated food or water.
2. Excystation occurs in the small intestine, releasing trophozoites.
3. Trophozoites migrate to the large intestine and multiply by binary fission.
4. Some trophozoites invade the colonic mucosa, producing characteristic flask-shaped ulcers.
5. Tissue invasion causes abdominal pain, bloody diarrhoea and mucus-containing stools, producing amoebic dysentery.
6. Trophozoites may enter the portal circulation and spread to the liver.
7. Hepatic involvement may cause an amoebic liver abscess, commonly presenting with fever and right upper quadrant pain.
8. Encystation occurs in the colon, and mature cysts are passed in formed stool, allowing transmission to another host.
        `,
        markingPoints: [
            "Identifies ingestion of mature quadrinucleate cysts.",
            "Describes excystation in the small intestine.",
            "Explains trophozoite multiplication in the colon.",
            "Describes mucosal invasion and flask-shaped ulcers.",
            "Identifies manifestations of amoebic dysentery.",
            "Explains portal spread to the liver.",
            "Describes amoebic liver abscess.",
            "Explains encystation and cyst passage."
        ]
    },

    {
        question: "Describe the life cycle, pathogenesis and clinical manifestations of Giardia duodenalis infection.",
        marks: 8,
        modelAnswer: `
1. Infection follows ingestion of mature cysts in contaminated food or water.
2. Excystation occurs in the small intestine, releasing trophozoites.
3. Trophozoites attach to the duodenal and jejunal mucosa using their ventral adhesive discs.
4. They multiply by longitudinal binary fission without usually invading the intestinal tissues.
5. Attachment and mucosal dysfunction interfere with nutrient absorption and may produce malabsorption.
6. Clinical features include foul-smelling diarrhoea, abdominal cramps, bloating, flatulence and steatorrhoea.
7. Some infections are asymptomatic, while prolonged infection may cause weight loss and nutritional deficiencies.
8. Encystation occurs during intestinal transit, and cysts are passed in faeces to infect new hosts.
        `,
        markingPoints: [
            "Identifies ingestion of mature cysts.",
            "Describes excystation.",
            "Explains attachment using the ventral adhesive disc.",
            "Describes trophozoite multiplication.",
            "Explains impaired absorption.",
            "Lists characteristic gastrointestinal symptoms.",
            "Identifies possible nutritional complications.",
            "Describes encystation and transmission."
        ]
    },

    {
        question: "Describe the life cycle and pathogenesis of Plasmodium species in humans.",
        marks: 8,
        modelAnswer: `
1. Infection begins when an infected female Anopheles mosquito injects sporozoites into the human bloodstream.
2. Sporozoites rapidly enter hepatocytes and undergo exoerythrocytic schizogony.
3. Hepatic schizonts mature and release merozoites into the bloodstream.
4. In P. vivax and P. ovale infections, dormant liver forms called hypnozoites may cause relapse.
5. Merozoites invade red blood cells and develop through ring, trophozoite and schizont stages.
6. Rupture of infected erythrocytes releases merozoites and parasite products, contributing to periodic fever and anaemia.
7. Some parasites differentiate into male and female gametocytes, which are taken up by another mosquito during a blood meal.
8. Sexual reproduction and sporogony occur in the mosquito, producing sporozoites that migrate to its salivary glands.
        `,
        markingPoints: [
            "Identifies sporozoites as the infective stage for humans.",
            "Describes invasion of hepatocytes.",
            "Explains hepatic schizogony and merozoite release.",
            "Identifies hypnozoites in P. vivax and P. ovale.",
            "Describes erythrocytic developmental stages.",
            "Explains erythrocyte rupture and clinical effects.",
            "Identifies gametocyte formation and mosquito uptake.",
            "Describes sexual reproduction and sporozoite formation in the mosquito."
        ]
    },

    {
        question: "Describe the life cycle, pathogenesis and clinical manifestations of Ascaris lumbricoides infection.",
        marks: 8,
        modelAnswer: `
1. Infection follows ingestion of embryonated eggs in contaminated food, water or soil.
2. Larvae hatch in the small intestine and penetrate the intestinal wall.
3. They migrate through the portal circulation to the liver, then through the heart to the lungs.
4. In the lungs, larvae enter alveoli, ascend the bronchial tree and are swallowed.
5. They return to the small intestine, where they mature into adult worms.
6. Larval migration through the lungs may cause cough, wheezing, fever and eosinophilic pneumonitis known as Löffler syndrome.
7. Adult worms may cause abdominal discomfort, malnutrition and intestinal obstruction in heavy infections.
8. Migrating adult worms may enter the biliary or pancreatic ducts, causing biliary obstruction, cholangitis or pancreatitis.
        `,
        markingPoints: [
            "Identifies ingestion of embryonated eggs.",
            "Describes larval hatching and intestinal penetration.",
            "Explains migration through the liver and circulation.",
            "Describes pulmonary migration and swallowing.",
            "Explains maturation in the small intestine.",
            "Identifies Löffler syndrome.",
            "Describes intestinal complications.",
            "Identifies biliary and pancreatic complications."
        ]
    },

    {
        question: "Describe the life cycle, pathogenesis and clinical manifestations of Schistosoma species infection.",
        marks: 8,
        modelAnswer: `
1. Infection occurs when cercariae released by infected freshwater snails penetrate human skin during contact with contaminated freshwater.
2. Cercariae lose their tails and become schistosomula.
3. Schistosomula migrate through the circulation, pass through the lungs and mature in the liver.
4. Adult male and female worms pair and migrate to their characteristic venous locations.
5. S. haematobium adults inhabit the vesical venous plexus, while S. mansoni and S. japonicum adults inhabit mesenteric veins.
6. Eggs are deposited in tissues and stimulate granulomatous inflammation and fibrosis.
7. Intestinal schistosomiasis may cause abdominal pain, bloody diarrhoea, hepatosplenomegaly and portal hypertension.
8. Urinary schistosomiasis may cause haematuria, bladder fibrosis, ureteric obstruction and an increased risk of squamous cell carcinoma of the bladder.
        `,
        markingPoints: [
            "Identifies cercariae as the infective stage for humans.",
            "Describes skin penetration and schistosomulum formation.",
            "Explains migration and maturation.",
            "Describes adult worm pairing and migration.",
            "Identifies the characteristic locations of major Schistosoma species.",
            "Explains egg-induced granulomatous inflammation and fibrosis.",
            "Describes intestinal and hepatosplenic manifestations.",
            "Describes urinary complications and bladder cancer risk."
        ]
    },

    {
        question: "Describe the laboratory diagnosis of intestinal parasitic infections.",
        marks: 8,
        modelAnswer: `
1. Specimen collection: Stool is the main specimen, and multiple samples collected on separate days may improve diagnostic yield.
2. Macroscopic examination: Stool is assessed for consistency, blood, mucus and visible worms or proglottids.
3. Direct wet mount: Saline preparations may demonstrate motile trophozoites, cysts, ova and larvae.
4. Iodine preparation: Lugol's iodine enhances internal details of protozoan cysts.
5. Concentration methods: Formalin-ethyl acetate sedimentation or flotation techniques increase detection of parasite stages.
6. Permanent staining: Trichrome or iron haematoxylin stains assist identification of intestinal protozoa.
7. Special methods: Kato-Katz thick smears are useful for quantifying certain helminth eggs, while adhesive tape tests help diagnose Enterobius vermicularis.
8. Molecular and antigen tests: Stool antigen assays and PCR may assist in detecting selected intestinal parasites.
        `,
        markingPoints: [
            "Identifies stool as the main specimen.",
            "Describes macroscopic examination.",
            "Explains saline wet mount examination.",
            "Describes iodine preparation.",
            "Explains concentration techniques.",
            "Identifies permanent staining methods.",
            "Describes Kato-Katz or adhesive tape testing.",
            "Mentions antigen detection and molecular diagnosis."
        ]
    },

    {
        question: "Explain the major mechanisms by which parasitic infections cause disease in humans.",
        marks: 8,
        modelAnswer: `
1. Mechanical injury: Parasites may damage tissues during migration, attachment or feeding.
2. Nutrient deprivation: Heavy parasite burdens may cause malnutrition through competition for nutrients or impaired absorption.
3. Blood loss: Hookworms attach to intestinal mucosa and consume blood, causing iron-deficiency anaemia.
4. Tissue destruction: Invasive parasites may damage organs, as occurs in amoebic colitis and hepatic amoebiasis.
5. Obstruction: Adult worms or parasite-associated lesions may obstruct the intestine, bile ducts, lymphatics or urinary tract.
6. Immune-mediated injury: Granulomatous inflammation and hypersensitivity reactions may cause tissue damage, as in schistosomiasis.
7. Toxin and metabolic effects: Parasite products and metabolic activities may alter host physiology and provoke inflammation.
8. Chronic effects: Persistent infections may lead to fibrosis, organ dysfunction, growth impairment and increased malignancy risk in selected infections.
        `,
        markingPoints: [
            "Explains mechanical injury.",
            "Describes nutrient deprivation and malabsorption.",
            "Explains blood loss and iron-deficiency anaemia.",
            "Describes tissue destruction.",
            "Explains obstruction of organs or passages.",
            "Describes immune-mediated tissue damage.",
            "Mentions parasite products and metabolic effects.",
            "Identifies chronic complications."
        ]
    },

    {
        question: "Describe the major principles of prevention and control of parasitic infections.",
        marks: 8,
        modelAnswer: `
1. Safe water: Drinking treated or boiled water reduces transmission of waterborne parasites.
2. Sanitation: Proper disposal of human faeces prevents contamination of soil and water with parasite eggs and cysts.
3. Food hygiene: Washing fruits and vegetables and thoroughly cooking meat and fish reduce foodborne parasitic infections.
4. Personal hygiene: Handwashing and clean living environments reduce faecal-oral transmission.
5. Vector control: Insecticide-treated nets, indoor residual spraying and environmental management reduce mosquito-borne infections such as malaria.
6. Snail control and water safety: Reducing contact with infected freshwater and appropriate snail control measures help prevent schistosomiasis.
7. Chemotherapy and preventive treatment: Appropriate antiparasitic treatment and mass drug administration programmes reduce parasite burdens in endemic communities.
8. Health education and surveillance: Community education, early diagnosis, treatment and public health monitoring help interrupt transmission.
        `,
        markingPoints: [
            "Explains safe drinking water.",
            "Describes proper sanitation.",
            "Explains food hygiene and safe food preparation.",
            "Describes personal hygiene.",
            "Identifies vector control measures.",
            "Explains prevention of schistosomiasis.",
            "Describes chemotherapy and preventive treatment.",
            "Explains health education and surveillance."
        ]
    }
]
}
