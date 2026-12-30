/* ============================================================
   DATA / Local images
============================================================ */

const heroImgs = [
  'images/hero/slide1.jpg',
  'images/hero/slide2.jpg',
  'images/hero/slide3.jpg',
];

const sentinels = [
  { n: '01', title: 'WESTERN GHATS', loc: 'Karnataka, India', img: 'images/sentinel/s1.jpg', h: 'tall', desc: 'A degraded floodplain returned to a functioning wetland, now home to over 40 recorded bird species.' },
  { n: '02', title: 'STATEWIDE', loc: 'Meghalaya, India', img: 'images/sentinel/s2.jpg', h: 'short', desc: 'Native woodland regeneration across former grazing land, rebuilding soil carbon and biodiversity.' },
  { n: '03', title: 'CENTRAL INDIA– BANDAVGARH', loc: 'Satpuda-Melghat, India', img: 'images/sentinel/s3.jpg', h: 'tall', desc: 'A biodiversity corridor connecting fragmented rainforest reserves for wildlife movement.' },
  { n: '04', title: 'TEA PRODUCTION LANDSCAPES', loc: 'Assam, India', img: 'images/sentinel/s4.jpg', h: 'short', desc: 'Agroforestry and soil restoration slowing desertification along the Sahel frontier.' },
  { n: '05', title: 'STATEWIDE', loc: 'Gujarat, India', img: 'images/sentinel/s5.jpg', h: 'tall', desc: 'Alpine watershed protection securing freshwater systems for downstream farming communities.' },
  { n: '06', title: 'STATEWIDE', loc: 'Telangana, India', img: 'images/sentinel/s6.jpg', h: 'short', desc: 'Forest buffer restoration reducing human-wildlife conflict at a tiger reserve boundary.' },
  { n: '07', title: 'STATEWIDE', loc: 'Rajasthan, India', img: 'images/sentinel/s7.jpg', h: 'tall', desc: 'Riverbank replanting cooling water temperatures for native salmon migration routes.' },
];

const focusData = [
  {
    title: 'People', num: '01',
    img: 'images/focus/people.jpg',
    sub: 'Strengthening communities and creating resilient, sustainable livelihoods.',
    points: ['Community-led initiatives that create lasting local impact.', 'Sustainable livelihoods that support long-term economic security.', 'Climate-smart agriculture that works with nature.', 'Urban resilience designed for a changing climate.']
  },
  {
    title: 'Mitigation', num: '02',
    img: 'images/focus/mitigation.jpg',
    sub: 'Reducing emissions while restoring the natural systems that store carbon.',
    points: ['Transforming industries toward lower-carbon practices.', 'Reducing CO₂ emissions across key sectors.', 'Protecting and restoring wetlands as natural carbon sinks.', 'Using nature-based solutions to address climate challenges.', 'Restoring forests while creating opportunities for carbon finance.']
  },
  {
    title: 'Adaptation', num: '03',
    img: 'images/focus/adaptation.jpg',
    sub: 'Helping communities and ecosystems prepare for a changing climate.',
    points: ['Strengthening ecosystems to withstand climate pressures.', 'Designing communities and infrastructure for climate resilience.', 'Protecting water resources in a changing environment.', 'Preparing communities for climate-related risks and disasters.', 'Building long-term resilience where people and nature intersect.']
  },
  {
    title: 'System', num: '04',
    img: 'images/focus/system.jpg',
    sub: 'The finance, policy and technology that scale change.',
    points: ['Mobilizing finance toward high-impact climate solutions.', 'Shaping policies that enable meaningful climate action.', 'Using technology to accelerate sustainable solutions.', 'Connecting investment with measurable environmental impact.', 'Driving systemic change that can scale beyond individual projects.']
  },
];

const months = [
  { m: 'BIODIVERSITY', title: 'Biodiversity Finance Plan', stats: [['12', 'Sites Surveyed'], ['3.4K', 'Ha Assessed']], desc: 'Field teams completed soil-health baselines across twelve sentinel sites ahead of the spring planting cycle.', img: 'images/resources/monthly1.jpeg', pdf: 'pdfs/Biodiversity_Finance_Plan_Report_BIOFIN.pdf' },
  { m: 'LIVELIHOODS', title: 'Framer Zone', stats: [['6', 'New Nurseries'], ['210', 'Growers Trained']], desc: 'Six community-run native-species nurseries opened, training local growers in seed propagation.', img: 'images/resources/monthly2.jpeg', pdf: 'pdfs/FarmerZone_Final_Project Report_IORA.pdf' },
  { m: 'RESTORATION', title: 'Satpura-Melghat Green Corridor Initiative', stats: [['1.2K', 'Ha Rehydrated'], ['40+', 'Species Recorded']], desc: 'Rehydration works at the Kaveri basin restored seasonal flow to a floodplain dry for over a decade.', img: 'images/resources/monthly3.jpeg', pdf: 'pdfs/Final_Project_Report_CleanMax_D2_Manika_IORA Trust_March 2025.pdf' },
  { m: 'EDUCATION', title: 'Astronomy Laboratories in Schools', stats: [['84K', 'Trees Planted'], ['15', 'Villages']], desc: 'The spring planting window closed with agroforestry cover established across fifteen partner villages.', img: 'images/resources/monthly4.jpeg', pdf: 'pdfs/Astronomy_Labs_Final_Report_Iora.pdf' },
];

const annuals = [
  {
    yr: '23-2026',
    title: 'Consolidated Annual Report',
    desc: 'A consolidated record of our landscapes, partnerships and impact across 2023–2026.',
    stats: [['42', 'Landscapes'], ['310K', 'Hectares'], ['61', 'Partners']],
    img: 'images/resources/annual.jpeg',
    pdf: 'pdfs/IORA_trust_Annual_Report_2023-26.pdf'
  },
];

const faqData = [
  { cat: 'nature', q: 'Narmada Pavitra Sarvada Abhiyan - Inclusive Riparian Development of Narmada River', a: 'As the key partner for the Narmada Pavitra Sarvada Abhiyan, Iora Ecological Trust was engaged to strengthen public-private partnerships, monitor the project progress and ensure a lasting ecological impact. We worked extensively towards the conservation of the Narmada River and supported activities for revival of rich biodiversity around the area. We collaborated with the Narmadapuram Division to unite the public and private sectors and secure support for upcoming riparian development, leading to the implementation of solutions that uplift the local communities who depend on the river for their livelihoods. This partnership ensured sustainability while uplifting those communities that relied on it; moreover, we remained dedicated to expanding the campaign to maximize its ecological and social benefits.' },
  { cat: 'nature', q: 'Satpura-Melghat Green Corridor Initiative', a: 'In partnership with CleanMax, Iora Ecological Trust implemented an integrated landscape restoration programme to address forest degradation, clean energy deficits and declining productivity across villages. As part of the initiative, 5,000 native saplings were grown in a newly established project nursery to restore biodiversity and improve soil health; 50 biogas units were installed to reduce dependency on forest firewood; and 7 capacity-building workshops were organised to train local villagers in sustainable land management. The initiative directly benefitted 2,580 individuals and over 5,000 people with indirect benefits. This initiative proves that balancing commercial forestry with local livelihood and energy security is the definitive roadmap for long-term ecological and community resilience.' },
  { cat: 'biodiversity', q: 'Biodiversity Finance Initiative India (BIOFIN India): Assessment of Biodiversity Investments by Private Sector Companies in India', a: 'In partnership with the United Nations Development Programme (UNDP), we conducted a comprehensive assessment of the private sector investment in biodiversity in India. This study identified potential partnership opportunities with financial institutions (FIs) to leverage further funding for biodiversity across India. The findings served as a foundational framework utilised by the UNDP and the Ministry of Environment, Forest and Climate Change (MoEFCC) and designed the next phase of the national Biodiversity Finance Initiative (BIOFIN) India programme with a specific focus on mobilising Corporate Social Responsibility (CSR) investments for conservation, and ensuring sustainable financing for India\'s natural ecosystems.' },
  { cat: 'biodiversity', q: 'Functioning of Forest Development Corporations and Their Role in the Present Scenario', a: 'Iora Ecological Trust conducted a comprehensive study to assess and evaluate the present status of Forest Development Corporations (FDCs), their various activities, their financial status, institutional activities and explore their scope for diversification since inception. Currently in the active data-gathering and stakeholder consultation phase, IORA is conducting deep-dive assessments to map out sustainable diversification strategies following historical policy-driven financial declines. Ultimately, this study will map out sustainable, analytical solutions backed by close consultation with key industry stakeholders, balancing commercial forestry with national conservation and climate goals.' },
  { cat: 'climate', q: 'Green Remedy Project', a: 'Iora Ecological Trust is implementing the Green Remedy Project across three villages in Gujarat, Upardal, Zamp and Vanadiya, to strengthen livelihoods and community-based agroforestry by promoting climate-resilient plantation models suitable for local agro-climate conditions and ensuring long-term environmental sustainability. The project focuses on farmers training and awareness programmes, village-level meetings, and seed plantation activities across the period of twelve months. Building upon the established framework, the initiative is expanding its reach to train 150 local farmers and establish 12,000 climate-resilient agroforestry species across the target landscapes. By combining training, technical support, field-level engagement, and horticulture samplings, through this project we aim to create diverse awareness and create a direct impact on nature and livelihood.' },
  { cat: 'climate', q: 'Assessment of Carbon Market Engagement and Opportunities for Nature-Based and Non-Nature-Based Solutions in Jharkhand', a: 'Commissioned by UNDP India, Iora Ecological Trust led a transformative initiative to design a comprehensive carbon market engagement roadmap for the state of Jharkhand. The proposal focused on a collective approach across various sectors, including Afforestation Reforestation and Revegetation (ARR), actively re-greening 25,000 to 50,000 hectares of land to rebuild native forest cover, and Agricultural Land Management (ALM) across 100,000-150,000 ha of smallholder cropland to enhance farm resilience. Grassland restoration across 40,000-60,000 ha of degraded wasteland to boost local biodiversity; biochar production from agricultural and forest residues; and composting and organic waste management across major urban centres. By treating carbon markets as an infrastructure tool rather than a purely financial product, Iora Ecological Trust and UNDP India ensure local communities remain central to conservation governance. The programme will benefit smallholder farmers and promote a positive approach towards nature and work towards our collective goal.' },
  { cat: 'communities', q: 'Crowdfunding Campaign: Clean Cookstoves for Forest Dependent Households in Assam', a: 'We launched a community-based Clean Cooking Clean Energy Initiative in the Nagaon and Sonitpur districts of Assam to address the interconnected challenges of household air pollution, forest degradation, and rural livelihoods. By replacing inefficient traditional cookstoves with scientifically verified clean cookstoves, the initiative significantly reduced indoor smoke exposure and heavy fuelwood dependency, while improving fuelwood efficiency by 65%. Supported through a dedicated crowdfunding campaign, the initiative also promoted community adoption through equipment trials, reducing pressure on surrounding forests while improving public health and quality of life.' },
  { cat: 'communities', q: 'FarmerZone', a: 'Implemented in collaboration with the Department of Biotechnology (DBT), the Central Potato Research Institute (CPRI), and IIT Mandi, FarmerZone is a digital agriculture platform that empowers farmers through data-driven advisory services. FarmerZone is a cloud-based service that offers curated data solutions to improve farm productivity, optimise crop yields and market connectivity. As a core implementation and environmental advisory partner, we facilitated intensive farm-level data collection across multiple geographies to drive personalised solutions, strengthen agricultural resilience, and bridge market connectivity gaps. The programme successfully registered more than 6000 farmers across multiple states, along with the app providing relevant information regarding the crop production practices and connecting farmers with reliable sources. IORA effectively bridged the gap between isolated smallholders and profitable supply chains, empowering farmers with the commercial intelligence needed to build climate resilience and maximise financial returns.' },
  { cat: 'education', q: 'Astronomy Laboratories in Schools', a: 'Iora Ecological Trust, in a consortium with Spark Astronomy Pvt. Ltd. and Life Lab Foundation, successfully established astronomy laboratories in three Kendriya Vidyalaya schools across Jammu & Kashmir and Leh. Developed in partnership with the Office of the Principal Scientific Advisor to the Government of India, this initiative showcases how strategic Corporate Social Responsibility (CSR) can bring new scientific infrastructure to the country\'s most remote classrooms. The project was implemented with financial support from Shiv Nadar Foundation (channelled through Vama Sundari Investments Pvt. Ltd.) under Corporate Social Responsibility and in partnership with the Office of the Principal Scientific Advisor to the Government of India. The Astronomy Laboratory project demonstrated that targeted, well-governed, and partnership-driven interventions can successfully bring world-class science infrastructure to remote and underserved schools. This initiative reinforces a long-term commitment to promoting holistic, curiosity-driven education. We remain committed to working on such projects in the future and promoting holistic science-driven education.' },
  { cat: 'engagement', q: 'Iora Ecological Trust at the IUCN World Conservation Congress 2025', a: 'Iora Ecological Trust participated in the IUCN World Conservation Congress 2025, held in Abu Dhabi, United Arab Emirates. Represented by a leadership delegation including Mr Swapan Mehra, Dr Madhu Verma, and Dr N Manika, the organisation engaged in high-level sessions focused on advancing nature, climate action, and social justice. Our team member Dr Manika contributed to the congress as a featured speaker, sharing her critical perspectives on inclusive conservation and sector leadership. Our engagement at the Congress centred on knowledge exchange and partnership-building, as we pave the way for long-term, equitable, and nature-positive global conservation strategies.' },
];

const seniorManagement = [
  { name: "Swapan Mehra", role: "Founder and Trustee", img: 'images/team/t1.jpeg', bio: "Mr. Swapan Mehra is an environmental finance and climate policy expert with over 16 years of experience in developing climate change mitigation and adaptation projects." },
  { name: "Raj Kumar Srivastava", role: "Trustee", img: 'images/team/t2.jpeg', bio: "Mr. R.K. Srivastava is an experienced forester, with specialization in digitalization strategy and strategy implementation." },
  { name: "Dr. Madhu Verma", role: "Trustee", img: 'images/team/t3.jpeg', bio: "Dr. Madhu Verma is an Environmental Economist & Policy Analyst with 39 years of rich experience in various facets." },
  { name: "Maj Gen Anil Mehra", role: "Trustee", img: 'images/team/t4.jpeg', bio: "Maj Gen A.K. Mehra, AVSM, VSM (Veteran), served in the Indian Army for 37 years." },
  { name: "Jagjeet Singh Sareen", role: "Trustee", img: 'images/team/t5.jpeg', bio: "Mr. Jagjeet Sareen is Partner and India Head at Dalberg Advisors, leading climate initiatives across Asia Pacific and globally. He also co-hosts the Bharat Climate Forum and drives climate thought leadership, partnerships, and capacity building." },
  // { name: "Dr. Aakriti Wanchoo", role: "Trustee", img: 'images/team/t6.jpeg', bio: "Dr. Aakriti Wanchoo is a plant scientist and climate resilience expert at Iora Ecological Solutions. She has over 12 years of experience in sustainable agriculture and nature-based solutions." }
];

const teamGroups = [
  {
    id: "admin", label: "Admin", people: [
      { name: "Rabi Narayana Sahu", role: "Senior Manager", img: 'images/team/a1.jpeg', bio: "Mr. Rabi Narayana Sahu is instrumental in handling administrative affairs at IORA. He is responsible for overall office management, including vendors, procurement and invoices." },
      { name: "Shibu Bhowmick", role: "Assistant Manager", img: 'images/team/a2.jpeg', bio: "" },
      { name: "Tanushka Goyal", role: "Senior Associate", img: 'images/team/a3.jpeg', bio: "Tanushka Goyal works in the HR department, managing a wide range of HR functions. She oversees all HR-related tasks at IORA, including end-to-end recruitment, onboarding, data management and documentation, and assists with payroll processing and the implementation of HR policies." }
    ]
  },
  {
    id: "fundraising", label: "Fundraising", people: [
      { name: "Shilpa Chandru Mahbubani", role: "Lead Advisor for Fundraising", img: 'images/team/f1.jpeg', bio: "Shilpa Mahbubani works on nature-based solutions (NbS) origination, fundraising and partnerships, at the intersection of climate finance and landscape-scale conservation. She has held communications and fundraising roles at organisations including WRRC and HSI, and has a Master's in Sustainable Management from IIFM Bhopal." },
      { name: "Shruti Mangla", role: "Associate", img: 'images/team/f2.jpeg', bio: "Shruti Mangla works in the fundraising department and supports research and outreach initiatives. Her work focuses on developing project proposals, engagement, and building collaborations across sectors." }
    ]
  },
  {
    id: "operational", label: "Operational", people: [
      { name: "Dr. Debojyoti Raha", role: "Lead Operations", img: 'images/team/v1.jpeg', bio: "Dr. Debojyoti Raha specializes in forestry, biodiversity conservation, and carbon assessment. His work focuses on ecosystem services, forest carbon, and traditional conservation practices." },
      { name: "Shrinivas Hegde", role: "Field Coordinator", img: 'images/team/v2.jpeg', bio: "Shrinivas Hegde supports forestry and biodiversity conservation programs at IORA. He works on sustainable livelihood solutions and reducing forest dependence." },
      { name: "Dr. Gaini Sailu", role: "Regional Manager", img: 'images/team/v3.jpeg', bio: "Dr. Gaini Sailu is an environmental scientist and biodiversity conservation expert. He is known for his leadership in forestry, wildlife, and conservation programs." },
      { name: "Rahul Hudda", role: "Field Coordinator", img: 'images/team/v4.jpeg', bio: "Rahul Hudda is a climate and sustainability professional with expertise in ALM and ARR projects. He leads farmer engagement and community-based carbon initiatives." },
      { name: "Dharmendra Singh Yadav", role: "Project Manager", img: 'images/team/v5.jpeg', bio: "Dharmendra works as a Data Analyst, supporting project data management and analysis. He specializes in using advanced MS Office tools for effective decision-making." },
      { name: "Ambuj Shukla", role: "Project Manager", img: 'images/team/v6.jpeg', bio: "Ambuj Shukla is an environmental and forestry professional specializing in natural resource management, EIA, and carbon forestry." },
      { name: "Jyoti Manral", role: "Shared Resource with IORA Ecological Solution", img: 'images/team/v7.jpeg', bio: "Jyoti Manral supports field-based research, data analysis, and community engagement across various projects. Her work includes conducting ecological surveys, supporting GIS-based mapping, and contributing to technical documentation and outreach materials." },
      { name: "Jyoti Desai", role: "Shared Resource with IORA Ecological Solution", img: 'images/team/v8.jpeg', bio: "Jyoti Desai is a forestry and biodiversity researcher with extensive experience in plant identification, carbon stock estimation and phytodiversity analysis. And has contributed to urban afforestation projects." },
      { name: "Hariharan Chandramohan", role: "Shared Resource with IORA Ecological Solution", img: 'images/team/v9.jpeg', bio: "Hariharan is a key researcher focusing on forestry and biodiversity initiatives. His expertise includes long-term ecological monitoring, habitat assessment, threat mitigation and developing outreach programmes that support conservation." },
      { name: "Deepak C K", role: "Shared Resource with IORA Ecological Solution", img: 'images/team/v10.jpeg', bio: "Deepak specialises in nature-based solutions, ecosystem restoration and biodiversity conservation, with over 11 years of experience in India and abroad. He holds an M.Sc. from the Wildlife Institute of India, Dehradun, and has expertise in ecological surveys, species monitoring and Data Analysis. He has also worked with NCBS, ZSI and IISER Kolkata." }
    ]
  },
  {
    id: "communication", label: "Communication", people: [
      { name: "Kamakshi Luthra", role: "Communication Manager", img: 'images/team/c1.jpeg', bio: "Kamakshi Luthra leads communication and outreach activities at IORA. Her expertise includes media relations, policy advocacy, and digital communications." },
      { name: "Srishty Jangra", role: "Associate", img: 'images/team/c2.jpeg', bio: "Srishty works across communications, bringing together writing, design and storytelling to communicate ideas in ways that connect with people. Her work includes developing content and campaigns, managing social media, writing and editing publications, and designing communication materials, reports and digital creatives." },
      { name: "Divyanshu Yadav", role: "Associate", img: 'images/team/c3.jpeg', bio: "Divyanshu supports communication, social media and content development. He designs and edits materials that simplify complex information, reflect IORA's brand voice and engage audiences." }
    ]
  }
];