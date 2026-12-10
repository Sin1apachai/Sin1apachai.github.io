import type { Experience } from '../types/content';
export const experiences: Experience[] = [
  {
    id: 'pimrypie',
    company: 'Pimrypie Group',
    roles: [
      {
        title: 'Expert ERP Developer / Tech Lead Developer',
        period: { en: 'Mar 2024 – Jul 2026', th: 'มี.ค. 2024 – ก.ค. 2026' },
        points: [
          {
            en: 'Led four developers and one support staff member delivering ERP, WMS, and OMS for 24 group companies using Agile, Scrum, and Kanban.',
            th: 'นำทีมที่มีนักพัฒนา 4 คนและเจ้าหน้าที่สนับสนุน 1 คน ดูแลระบบ ERP, WMS และ OMS สำหรับบริษัทในเครือ 24 แห่ง โดยใช้ Agile, Scrum และ Kanban',
          },
          {
            en: 'Designed fulfillment and stock reservation workflows for marketplaces, B2B dispatch, O2O pickup, live commerce, dropship, modern trade, and consignment.',
            th: 'ออกแบบขั้นตอนจัดส่งและจองสินค้าให้รองรับ Marketplace, B2B, การรับสินค้าที่สาขา งานขายผ่านไลฟ์ Dropship, Modern Trade และการฝากขาย',
          },
          {
            en: 'Built Go microservices and a Kafka-backed order queue. Worker, database connection, and SQL tuning increased processing from 10 to over 1,000 orders in three minutes.',
            th: 'พัฒนา Microservices ด้วย Go และใช้ Kafka จัดคิวคำสั่งซื้อ ปรับการทำงานของ worker การเชื่อมต่อฐานข้อมูล และ SQL จนประมวลผลได้มากกว่า 1,000 คำสั่งซื้อใน 3 นาที จากเดิม 10 คำสั่งซื้อ',
          },
          {
            en: 'Worked with AWS on migration from DigitalOcean, reducing infrastructure costs by over 50%; configured load balancing, cross-AZ disaster recovery, and CI/CD.',
            th: 'ร่วมงานกับ AWS เพื่อย้ายระบบจาก DigitalOcean ลดต้นทุนโครงสร้างพื้นฐานได้มากกว่า 50% พร้อมตั้งค่า Load Balancing การกู้คืนข้าม Availability Zone และ CI/CD',
          },
          {
            en: 'Introduced searchable inventory workflows, barcode and FIFO/FEFO controls, replenishment planning, helpdesk SLAs, and executive dashboards.',
            th: 'พัฒนาระบบตรวจสอบสินค้าที่ค้นหาข้อมูลได้ ใช้บาร์โค้ดและหลัก FIFO/FEFO วางแผนเติมสินค้า กำหนด SLA สำหรับ Helpdesk และจัดทำรายงานสำหรับผู้บริหาร',
          },
          {
            en: 'Integrated Shopee, Lazada, TikTok Shop, and logistics providers. Evaluated vendors, coordinated enterprise email and network work, and trained users on AI workflows.',
            th: 'เชื่อมต่อ Shopee, Lazada, TikTok Shop และผู้ให้บริการขนส่ง ประเมินผู้ขาย ประสานงานระบบอีเมลและเครือข่าย รวมถึงอบรมผู้ใช้เรื่องการนำ AI มาใช้ในงาน',
          },
        ],
      },
    ],
    technologies: ['Odoo', 'Go', 'Kafka', 'AWS', 'SQL', 'Jenkins', 'GitHub Actions'],
    projectSlugs: ['order-processing', 'cloud-migration'],
  },
  {
    id: 'blue-mink',
    company: 'Blue Mink Company Limited',
    roles: [
      {
        title: 'Software Developer & Project Coordinator',
        period: { en: 'Apr 2023 – Feb 2024', th: 'เม.ย. 2023 – ก.พ. 2024' },
        contract: true,
        points: [
          {
            en: 'Coordinated ERP implementations for IT services, accounting, and electronics manufacturing clients using Waterfall delivery.',
            th: 'ประสานงานติดตั้งระบบ ERP ให้ธุรกิจบริการไอที บัญชี และการผลิตอิเล็กทรอนิกส์ โดยติดตามการส่งมอบงานด้วยแนวทาง Waterfall',
          },
          {
            en: 'Led workflows, interface design, prototypes, and delivery for a Research Data Management System for the Department of Thai Traditional and Alternative Medicine.',
            th: 'ดูแลการออกแบบขั้นตอนงาน หน้าจอ ต้นแบบ และส่งมอบระบบจัดการข้อมูลวิจัยให้กรมการแพทย์แผนไทยและการแพทย์ทางเลือก',
          },
          {
            en: 'Managed shared application infrastructure and supported users through troubleshooting and issue resolution.',
            th: 'ดูแลโครงสร้างพื้นฐานที่แอปพลิเคชันใช้ร่วมกัน และช่วยผู้ใช้ตรวจสอบและแก้ปัญหา',
          },
        ],
      },
    ],
    technologies: ['ERP', 'Waterfall', 'UI prototyping'],
  },
  {
    id: 'toa',
    company: 'TOA Paint (Thailand) PCL.',
    roles: [
      {
        title: 'Core Developer / Supervisor (S3)',
        period: { en: 'Mar 2022 – Mar 2023', th: 'มี.ค. 2022 – มี.ค. 2023' },
        points: [
          {
            en: 'Led Odoo development for Megapaint and Fix & Build franchises and five additional group companies.',
            th: 'ดูแลการพัฒนา Odoo ให้แฟรนไชส์ Megapaint และ Fix & Build รวมถึงบริษัทในเครืออีก 5 แห่ง',
          },
          {
            en: 'Delivered POS, inventory, and financial workflows aligned with Thai accounting and tax requirements, and integrated Odoo with SAP Sales.',
            th: 'พัฒนางานขายหน้าร้าน สินค้าคงคลัง และบัญชีให้สอดคล้องกับข้อกำหนดบัญชีและภาษีไทย พร้อมเชื่อมต่อ Odoo กับ SAP Sales',
          },
          {
            en: 'Managed cloud infrastructure and load balancing, established Jenkins and GitHub Actions pipelines, and provided ERP support.',
            th: 'ดูแลคลาวด์และ Load Balancing จัดทำกระบวนการส่งโค้ดขึ้นระบบด้วย Jenkins และ GitHub Actions พร้อมช่วยผู้ใช้ ERP',
          },
        ],
      },
    ],
    technologies: ['Odoo', 'SAP Sales', 'Jenkins', 'GitHub Actions'],
  },
  {
    id: 'true',
    company: 'True Digital Group',
    roles: [
      {
        title: 'Senior System Analyst / Full Stack Developer',
        period: { en: 'Jan 2021 – Feb 2022', th: 'ม.ค. 2021 – ก.พ. 2022' },
        contract: true,
        points: [
          {
            en: 'Led daily delivery and mentoring for the centralized TrueVisions application, supporting TV scheduling and nationwide set-top box content distribution.',
            th: 'ดูแลการส่งมอบงานประจำวันและให้คำแนะนำทีมพัฒนาแอปพลิเคชันส่วนกลางของ TrueVisions สำหรับจัดผังรายการและกระจายเนื้อหาไปยังกล่องรับสัญญาณทั่วประเทศ',
          },
          {
            en: 'Monitored broadcasting services, managed application infrastructure, and resolved live operational issues.',
            th: 'ติดตามบริการออกอากาศ ดูแลโครงสร้างพื้นฐานของแอปพลิเคชัน และแก้ปัญหาระหว่างให้บริการ',
          },
        ],
      },
    ],
    technologies: ['System analysis', 'Full stack development', 'Broadcasting systems'],
  },
  {
    id: 'allianz',
    company: 'Allianz Ayudhya (Thailand)',
    roles: [
      {
        title: 'Data Engineering',
        period: { en: 'Nov 2020 – Dec 2020', th: 'พ.ย. 2020 – ธ.ค. 2020' },
        contract: true,
        points: [
          {
            en: 'Designed ETL workflows across internal sources and cleansed data for consistent operational reporting.',
            th: 'ออกแบบขั้นตอนดึง แปลง และโหลดข้อมูล (ETL) จากแหล่งข้อมูลภายใน พร้อมปรับข้อมูลให้ถูกต้องและสอดคล้องกันสำหรับงานปฏิบัติการ',
          },
        ],
      },
    ],
    technologies: ['ETL', 'Data cleansing'],
  },
  {
    id: 'trinityroots',
    company: 'Trinityroots',
    roles: [
      {
        title: 'Junior Developer',
        period: { en: 'Mar 2018 – Oct 2020', th: 'มี.ค. 2018 – ต.ค. 2020' },
        points: [
          {
            en: 'Worked onsite with business analysts and supported end users after production launches.',
            th: 'ลงพื้นที่เก็บความต้องการร่วมกับ Business Analyst และช่วยผู้ใช้หลังเริ่มใช้งานระบบจริง',
          },
          {
            en: 'Developed vessel monitoring and port inspection systems for the Department of Fisheries. Contributed to Fishing Info (PIPO), which received a Thai government service innovation award.',
            th: 'พัฒนาระบบติดตามเรือและตรวจเรือที่ท่าให้กรมประมง มีส่วนร่วมในระบบ Fishing Info (PIPO) ซึ่งได้รับรางวัลนวัตกรรมบริการจากภาครัฐไทย',
          },
          {
            en: 'Integrated Odoo, Apache Airflow, and Tableau for Ministry of Tourism and Sports reporting; supported Docker and Nginx deployments.',
            th: 'เชื่อมต่อ Odoo, Apache Airflow และ Tableau เพื่อจัดทำรายงานให้กระทรวงการท่องเที่ยวและกีฬา พร้อมช่วยดูแลการติดตั้งด้วย Docker และ Nginx',
          },
        ],
      },
    ],
    technologies: ['Odoo', 'Airflow', 'Tableau', 'Docker', 'Nginx'],
  },
];

// Employer names remain only in the resume dataset. Public career entries use roles.
const anonymize = (text: string) =>
  text
    .replace(
      'for Megapaint and Fix & Build franchises and five additional group companies',
      'for franchise operations and five additional group companies',
    )
    .replace(
      'ให้แฟรนไชส์ Megapaint และ Fix & Build รวมถึงบริษัทในเครืออีก 5 แห่ง',
      'ให้ธุรกิจแฟรนไชส์และบริษัทในเครืออีก 5 แห่ง',
    )
    .replace('the centralized TrueVisions application', 'a centralized television application')
    .replace(
      'แอปพลิเคชันส่วนกลางของ TrueVisions สำหรับจัดผังรายการ',
      'แอปพลิเคชันส่วนกลางสำหรับจัดผังรายการโทรทัศน์',
    );
export const publicExperiences = experiences.map(
  ({ roles, technologies, projectSlugs }, index) => ({
    id: `role-${index + 1}`,
    roles: roles.map((role) => ({
      ...role,
      points: role.points.map((point) => ({ en: anonymize(point.en), th: anonymize(point.th) })),
    })),
    technologies,
    projectSlugs,
  }),
);
