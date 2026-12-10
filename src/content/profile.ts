import type { Localized } from '../types/content';

export const profile = {
  name: 'Chairoj Lorpaiboon',
  nickname: 'Hall',
  title: { en: 'Technical Lead', th: 'Technical Lead' },
  specialty: { en: 'Solution Design & Business Systems', th: 'ออกแบบโซลูชันและระบบธุรกิจ' },
  location: { en: 'Bangkok, Thailand', th: 'กรุงเทพฯ ประเทศไทย' },
  email: 'sinlapachai.hall@gmail.com',
  github: 'https://github.com/Sin1apachai',
  repository: 'https://github.com/Sin1apachai/Sin1apachai.github.io',
  portrait: 'images/chairoj.webp',
  resume: 'resume/Chairoj_Lorpaiboon.pdf',
  summary: {
    en: 'Technical lead with 8+ years of experience designing and building ERP and business applications across commerce, retail, and manufacturing. Connecting business requirements, software architecture, and the people who make systems work.',
    th: 'Technical Lead ที่มีประสบการณ์มากกว่า 8 ปีในการออกแบบและพัฒนาระบบ ERP และแอปพลิเคชันธุรกิจในงานพาณิชย์ ค้าปลีก และการผลิต ทำงานร่วมกับฝ่ายธุรกิจ ทีมปฏิบัติการ และนักพัฒนา เพื่อเปลี่ยนความต้องการให้เป็นระบบที่ใช้งานได้จริง',
  } satisfies Localized,
  philosophy: {
    en: 'Start with the operation. Understand how people receive stock, fulfill orders, and make decisions. Then design the software around the work.',
    th: 'เริ่มจากทำความเข้าใจงานจริง ทั้งการรับสินค้า การจัดส่งคำสั่งซื้อ และการตัดสินใจของผู้ใช้งาน แล้วจึงออกแบบซอฟต์แวร์ให้รองรับงานเหล่านั้น',
  } satisfies Localized,
  leadership: {
    en: 'Work with business stakeholders to understand requirements, coordinate developers and support staff, and connect engineering delivery with operational needs.',
    th: 'ทำความเข้าใจความต้องการร่วมกับฝ่ายธุรกิจ ประสานงานระหว่างนักพัฒนาและทีมสนับสนุน และส่งมอบระบบให้ตรงกับความต้องการของผู้ใช้งาน',
  } satisfies Localized,
  focus: {
    en: 'Business systems, reliable integrations, and applied AI.',
    th: 'ระบบธุรกิจ การเชื่อมต่อระบบ และการนำ AI มาใช้กับงานจริง',
  } satisfies Localized,
  education: [
    {
      degree: { en: 'MSc Computer Science', th: 'วิทยาศาสตรมหาบัณฑิต สาขาวิทยาการคอมพิวเตอร์' },
      school: { en: 'Thammasat University', th: 'มหาวิทยาลัยธรรมศาสตร์' },
      year: '2023',
      gpa: '3.58',
    },
    {
      degree: {
        en: 'Bachelor of Computer Engineering',
        th: 'วิศวกรรมศาสตรบัณฑิต สาขาวิศวกรรมคอมพิวเตอร์',
      },
      school: { en: 'Thai-Nichi Institute of Technology', th: 'สถาบันเทคโนโลยีไทย-ญี่ปุ่น' },
      year: '2018',
      gpa: '3.04',
    },
  ],
  certifications: [
    { name: 'AWS Certified Cloud Practitioner', year: '2026' },
    { name: 'Odoo 19 Functional Certification', year: '2026' },
    { name: 'Professional Scrum Product Owner I', year: '2026' },
    { name: 'W3Schools Certified SQL Developer', year: '2022' },
    { name: 'W3Schools Certified Python Developer', year: '2022' },
    { name: 'Claude 101 — Course Completion', year: '2026' },
  ],
  research:
    'Hybrid-Dimension Association Rule and Customer Clustering: Case study in Construction Business',
  researchCitation:
    'Lorpaiboon, C. & Jareevongpiboon, W. (2023). Proceedings of the 14th National Science Research Conference, pp. 1204–1214.',
  // Add only owner-confirmed data. Missing fields stay unpublished.
  linkedin: null,
  availability: null,
  personalInterests: null,
  careerObjectives: null,
};

export const highlights = [
  {
    value: '24',
    label: { en: 'group companies supported', th: 'บริษัทในเครือที่ดูแลระบบ' },
    context: { en: 'ERP, WMS & OMS delivery and support', th: 'พัฒนาและดูแลระบบ ERP, WMS และ OMS' },
    summary: {
      en: 'Supported ERP, WMS, and OMS for 24 group companies at Pimrypie Group.',
      th: 'ดูแลระบบ ERP, WMS และ OMS ให้บริษัทในเครือ Pimrypie Group 24 แห่ง',
    },
  },
  {
    value: '1,000+',
    label: { en: 'orders in three minutes', th: 'คำสั่งซื้อที่ประมวลผลได้ใน 3 นาที' },
    context: {
      en: 'Increased from 10, as reported in the resume',
      th: 'เพิ่มจาก 10 คำสั่งซื้อ ตามข้อมูลในเรซูเม่',
    },
    summary: {
      en: 'Increased order processing from 10 to over 1,000 orders in three minutes, as reported in the resume.',
      th: 'เพิ่มจำนวนคำสั่งซื้อที่ประมวลผลได้ใน 3 นาที จาก 10 เป็นมากกว่า 1,000 คำสั่งซื้อ ตามข้อมูลในเรซูเม่',
    },
  },
  {
    value: '>50%',
    label: { en: 'lower cloud infrastructure cost', th: 'ต้นทุนโครงสร้างพื้นฐานคลาวด์ที่ลดลง' },
    context: {
      en: 'Migrating shared systems from DigitalOcean to AWS',
      th: 'ย้ายระบบที่ใช้ร่วมกันจาก DigitalOcean ไป AWS',
    },
    summary: {
      en: 'Reduced cloud infrastructure costs by over 50% through the DigitalOcean-to-AWS migration at Pimrypie Group.',
      th: 'ลดต้นทุนโครงสร้างพื้นฐานคลาวด์ได้มากกว่า 50% จากการย้ายระบบของ Pimrypie Group จาก DigitalOcean ไป AWS',
    },
  },
];
