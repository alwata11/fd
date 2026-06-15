/* ============================================================
   TRANSLATIONS.JS
   Central bilingual dictionary (Arabic / English) for the
   Takaful Insurance Company website.
   Every translatable string used across all pages lives here.
   Structure: translations[lang][key] = "text"
   ============================================================ */

const translations = {

  /* ============================ ARABIC ============================ */
  ar: {
    /* ---------- Global / Header ---------- */
    site_name: "شركة التأمين التكافلي",
    site_name_sub: "للمصارف الإسلامية في العراق",
    nav_home: "الرئيسية",
    nav_about: "من نحن",
    nav_takaful: "ما هو التكافل",
    nav_governance: "الحوكمة والامتثال",
    nav_regulations: "الإطار القانوني",
    nav_services: "الخدمات",
    nav_contact: "اتصل بنا",
    lang_switch: "EN",
    theme_toggle_label: "تبديل المظهر",
    skip_to_content: "تجاوز إلى المحتوى",

    /* ---------- Footer ---------- */
    footer_about_title: "عن الشركة",
    footer_about_text: "شركة تأمين تكافلي تأسست بمبادرة من البنك المركزي العراقي بالتعاون مع ديوان التأمين، لخدمة قطاع المصارف الإسلامية في العراق.",
    footer_links_title: "روابط سريعة",
    footer_legal_title: "الإطار التنظيمي",
    footer_legal_cbi: "البنك المركزي العراقي",
    footer_legal_diwan: "ديوان التأمين",
    footer_legal_ifsb: "معايير IFSB",
    footer_legal_aaoifi: "معايير AAOIFI",
    footer_contact_title: "تواصل معنا",
    footer_contact_email_label: "البريد الإلكتروني:",
    footer_contact_email_value: "[email protected]",
    footer_contact_phone_label: "الهاتف:",
    footer_contact_phone_value: "[رقم الهاتف]",
    footer_contact_address_label: "العنوان:",
    footer_contact_address_value: "[يُحدّد لاحقًا]",
    footer_rights: "جميع الحقوق محفوظة",
    footer_disclaimer: "المحتوى المعروض إعلامي تمهيدي ويستند إلى المراجع التنظيمية الرسمية، وسيتم تحديثه عند توفر البيانات الرسمية المعتمدة.",

    /* ---------- Index / Home ---------- */
    hero_title: "التأمين التكافلي للمصارف الإسلامية في العراق",
    hero_desc: "منظومة تأمينية متوافقة مع مبادئ الشريعة الإسلامية، تأسست لدعم القطاع المصرفي الإسلامي وتعزيز الثقة والاستقرار المالي في العراق.",
    hero_btn_about: "من نحن",
    hero_btn_takaful: "تعرف على التكافل",

    stats_title: "الشركة في أرقام",
    stats_capital_label: "رأس المال",
    stats_capital_value: "15 مليار دينار عراقي",
    stats_supervision_label: "الإشراف",
    stats_supervision_value: "البنك المركزي العراقي وديوان التأمين",
    stats_standards_label: "المعايير المعتمدة",
    stats_standards_value: "IFSB / AAOIFI",
    stats_legal_label: "الإطار القانوني",
    stats_legal_value: "قانون التأمين رقم 10 لسنة 2005 وقانون المصارف الإسلامية رقم 43 لسنة 2015",

    home_about_eyebrow: "نظرة عامة",
    home_about_title: "شركة تأمين تكافلي بمبادرة وطنية",
    home_about_text: "تأسست شركة التأمين التكافلي بمبادرة من البنك المركزي العراقي بالتعاون مع ديوان التأمين وبمشاركة المصارف الإسلامية، لتوفير بنية تأمينية متوافقة مع أحكام الشريعة الإسلامية تخدم احتياجات القطاع المالي الإسلامي في العراق.",
    home_about_link: "اقرأ المزيد عن الشركة",

    home_why_eyebrow: "لماذا التكافل",
    home_why_title: "لماذا يهم التأمين التكافلي؟",
    home_why_1_title: "التوافق مع الشريعة",
    home_why_1_text: "يقوم نظام التكافل على مبادئ التعاون وتقاسم المخاطر بما يتوافق مع أحكام الشريعة الإسلامية.",
    home_why_2_title: "دعم المصارف الإسلامية",
    home_why_2_text: "يوفر التكافل بنية حماية تتكامل مع عمليات المصارف الإسلامية واحتياجاتها التمويلية.",
    home_why_3_title: "الشفافية والاستقرار",
    home_why_3_text: "يعزز التكافل الثقة في السوق المالي من خلال آليات شفافة لإدارة صندوق المشتركين.",
    home_why_4_title: "إشراف رقابي رسمي",
    home_why_4_text: "تعمل الشركة تحت إشراف البنك المركزي العراقي وديوان التأمين وفق ضوابط واضحة.",

    home_cta_title: "تواصل معنا",
    home_cta_text: "للاستفسارات والمعلومات العامة، يمكنكم التواصل مع فريقنا عبر صفحة الاتصال.",
    home_cta_button: "تواصل معنا",

    /* ---------- About ---------- */
    about_page_title: "من نحن",
    about_eyebrow: "نشأة الشركة",
    about_intro_title: "قصتنا",
    about_intro_text: "تأسست فكرة شركة التأمين التكافلي الخاصة بالمصارف الإسلامية ضمن توجه استراتيجي لتطوير الصناعة المصرفية الإسلامية في العراق. جاءت المبادرة بإشراف البنك المركزي العراقي وبالتعاون مع ديوان التأمين، وبمشاركة المصارف الإسلامية، لتوفير بنية تأمينية متوافقة مع أحكام الشريعة الإسلامية وتخدم احتياجات القطاع المالي الإسلامي.",

    about_mission_title: "رسالتنا",
    about_mission_text: "تقديم حلول تأمينية تكافلية موثوقة تدعم المصارف الإسلامية وتنسجم مع المعايير الشرعية والرقابية.",

    about_vision_title: "رؤيتنا",
    about_vision_text: "أن نكون ركيزة أساسية في تطوير سوق التأمين التكافلي والتمويل الإسلامي في العراق.",

    about_strategic_title: "الأهمية الاستراتيجية",
    about_strategic_text: "يمثل تأسيس شركة التأمين التكافلي خطوة استراتيجية في مسار تطوير الصناعة المصرفية الإسلامية، حيث يوفر للمصارف الإسلامية بنية تأمينية متوافقة مع طبيعة أعمالها، ويعزز من قدرتها على إدارة المخاطر ضمن إطار شرعي ورقابي معتمد.",

    about_timeline_title: "السياق التأسيسي",
    about_timeline_1_title: "إعلان البنك المركزي العراقي",
    about_timeline_1_text: "أعلن البنك المركزي العراقي في 23 حزيران 2019 عن تأسيس شركة التأمين التكافلي الخاصة بالمصارف الإسلامية.",
    about_timeline_2_title: "ضوابط التكافل رقم 1 لسنة 2019",
    about_timeline_2_text: "صدرت ضوابط التكافل الصادرة عن البنك المركزي العراقي لتنظيم عمل الشركة وفق أحكام الشريعة الإسلامية.",
    about_timeline_3_title: "الإطار القانوني الناظم",
    about_timeline_3_text: "تعمل الشركة في ظل قانون تنظيم أعمال التأمين رقم 10 لسنة 2005 وقانون المصارف الإسلامية رقم 43 لسنة 2015.",

    /* ---------- Takaful ---------- */
    takaful_page_title: "ما هو التأمين التكافلي؟",
    takaful_eyebrow: "المفهوم",
    takaful_intro_title: "مفهوم التكافل",
    takaful_intro_text: "التأمين التكافلي هو نظام تأميني قائم على التعاون والتكافل بين المشتركين، حيث تدار الاشتراكات بطريقة تتوافق مع أحكام الشريعة الإسلامية، وبما يحقق الحماية وتقاسم المخاطر بصورة عادلة وشفافة.",

    takaful_compare_title: "الفرق بين التأمين التقليدي والتكافل",
    takaful_compare_conventional_title: "التأمين التقليدي",
    takaful_compare_conventional_1: "يقوم على نقل الخطر من المؤمَّن له إلى شركة التأمين.",
    takaful_compare_conventional_2: "تُستثمر الأقساط دون قيود شرعية محددة.",
    takaful_compare_conventional_3: "العلاقة تعاقدية تجارية بين طرفين.",
    takaful_compare_takaful_title: "التأمين التكافلي",
    takaful_compare_takaful_1: "يقوم على التعاون وتقاسم المخاطر بين المشتركين.",
    takaful_compare_takaful_2: "تُدار الاستثمارات وفق أحكام الشريعة الإسلامية.",
    takaful_compare_takaful_3: "العلاقة قائمة على التكافل والتبرع المتبادل ضمن صندوق مشترك.",

    takaful_fund_title: "صندوق المشتركين",
    takaful_fund_text: "تُجمَّع اشتراكات المشاركين في صندوق مخصص لتعويض المتضررين عند وقوع الأخطار المؤمَّن عليها، ويُدار هذا الصندوق وفق آليات تتوافق مع الشريعة الإسلامية وتخضع للرقابة التنظيمية المعتمدة.",

    takaful_transparency_title: "الشفافية والامتثال",
    takaful_transparency_text: "يقوم نموذج التكافل على مبدأ الشفافية في إدارة الصندوق واستثماراته، وذلك بما يتوافق مع معايير IFSB وAAOIFI والضوابط الصادرة عن البنك المركزي العراقي.",

    takaful_benefits_title: "فوائد التكافل للمصارف الإسلامية",
    takaful_benefits_1: "بنية تأمينية متوافقة مع طبيعة عمل المصارف الإسلامية.",
    takaful_benefits_2: "إدارة مخاطر متوافقة مع الأحكام الشرعية.",
    takaful_benefits_3: "تعزيز الثقة لدى العملاء والشركاء.",
    takaful_benefits_4: "دعم استقرار العمليات المصرفية الإسلامية.",

    /* ---------- Governance ---------- */
    governance_page_title: "الحوكمة والامتثال",
    governance_eyebrow: "إطار الحوكمة",
    governance_intro_title: "بيئة رقابية متكاملة",
    governance_intro_text: "تعمل الشركة ضمن بيئة رقابية تستند إلى ضوابط التكافل الصادرة عن البنك المركزي العراقي، وبما يراعي معايير مجلس الخدمات المالية الإسلامية IFSB وهيئة المحاسبة والمراجعة للمؤسسات المالية الإسلامية AAOIFI.",

    governance_card_1_title: "الإشراف الرقابي",
    governance_card_1_text: "تخضع الشركة لإشراف البنك المركزي العراقي وديوان التأمين وفق الضوابط والتشريعات النافذة.",
    governance_card_2_title: "الالتزام بأحكام الشريعة",
    governance_card_2_text: "تلتزم الشركة بضوابط التكافل الصادرة عن البنك المركزي العراقي بما يضمن التوافق مع أحكام الشريعة الإسلامية.",
    governance_card_3_title: "إدارة المخاطر",
    governance_card_3_text: "تعتمد الشركة أطرًا لإدارة المخاطر تتماشى مع معايير IFSB لضمان سلامة العمليات التأمينية.",
    governance_card_4_title: "الشفافية",
    governance_card_4_text: "تتبنى الشركة مبادئ الشفافية في الإفصاح وإدارة صندوق المشتركين وفق المعايير المعتمدة.",
    governance_card_5_title: "مكافحة غسل الأموال",
    governance_card_5_text: "تلتزم الشركة بتطبيق ضوابط مكافحة غسل الأموال وتمويل الإرهاب وفق التعليمات الرقابية الصادرة عن الجهات المختصة.",

    governance_standards_title: "المعايير المرجعية",
    governance_standards_text: "تستند الشركة في عملها إلى المعايير الدولية الصادرة عن مجلس الخدمات المالية الإسلامية (IFSB) وهيئة المحاسبة والمراجعة للمؤسسات المالية الإسلامية (AAOIFI)، باعتبارها مرجعية أساسية لضبط الجوانب الشرعية والرقابية والمحاسبية.",

    /* ---------- Regulations ---------- */
    regulations_page_title: "الإطار القانوني والتنظيمي",
    regulations_eyebrow: "الإطار التنظيمي",
    regulations_intro_title: "الجهات والتشريعات الناظمة",
    regulations_intro_text: "تخضع الشركة لقانون تنظيم أعمال التأمين رقم 10 لسنة 2005، وقانون المصارف الإسلامية رقم 43 لسنة 2015، إضافة إلى التعليمات والضوابط الصادرة عن الجهات الرقابية المختصة.",

    reg_card_cbi_title: "البنك المركزي العراقي",
    reg_card_cbi_text: "الجهة التي بادرت بتأسيس الشركة وأصدرت ضوابط التكافل الناظمة لعملها رقم 1 لسنة 2019.",
    reg_card_diwan_title: "ديوان التأمين",
    reg_card_diwan_text: "الجهة الرقابية المعنية بتنظيم قطاع التأمين والإشراف عليه وفق التشريعات النافذة.",
    reg_card_ifsb_title: "معايير IFSB",
    reg_card_ifsb_text: "معايير مجلس الخدمات المالية الإسلامية، تُعتمد كمرجعية لضبط الجوانب الرقابية والشرعية لعمليات التكافل.",
    reg_card_aaoifi_title: "معايير AAOIFI",
    reg_card_aaoifi_text: "معايير هيئة المحاسبة والمراجعة للمؤسسات المالية الإسلامية، تُعتمد في الجوانب المحاسبية والشرعية ذات الصلة.",
    reg_card_insurance_law_title: "قانون التأمين العراقي",
    reg_card_insurance_law_text: "قانون تنظيم أعمال التأمين رقم 10 لسنة 2005، المنظم لأعمال شركات التأمين العاملة في العراق.",
    reg_card_islamic_banking_law_title: "قانون المصارف الإسلامية",
    reg_card_islamic_banking_law_text: "قانون المصارف الإسلامية رقم 43 لسنة 2015، المنظم لعمل المصارف الإسلامية في العراق.",

    regulations_note_title: "ملاحظة",
    regulations_note_text: "المعلومات الواردة في هذه الصفحة مستندة إلى المراجع التنظيمية الرسمية، وقد تُحدَّث وفقًا لأي تعديلات تشريعية أو تنظيمية لاحقة.",

    /* ---------- Services ---------- */
    services_page_title: "خدماتنا",
    services_eyebrow: "نطاق الأعمال",
    services_intro_title: "مجالات العمل المستقبلية",
    services_intro_text: "تعمل الشركة على تطوير منظومة من الحلول التأمينية التكافلية الموجهة لخدمة المصارف الإسلامية والقطاع المالي الإسلامي في العراق، وفقًا للأطر الرقابية والشرعية المعتمدة.",

    service_1_title: "التأمين التكافلي للمصارف الإسلامية",
    service_1_text: "حلول تأمينية تكافلية مصممة لتلبية احتياجات المصارف الإسلامية وفق أحكام الشريعة.",
    service_2_title: "حماية الموجودات والعمليات المصرفية",
    service_2_text: "تغطيات تكافلية تهدف إلى حماية الأصول والعمليات التشغيلية للمصارف الإسلامية.",
    service_3_title: "حلول إدارة المخاطر",
    service_3_text: "أطر متوافقة مع معايير IFSB لإدارة المخاطر التأمينية والتشغيلية.",
    service_4_title: "دعم التمويل الإسلامي",
    service_4_text: "حلول تكافلية تتكامل مع منتجات التمويل الإسلامي المقدمة من المصارف.",
    service_5_title: "الاستشارات التأمينية المتوافقة مع الشريعة",
    service_5_text: "تقديم الدعم والاستشارة فيما يخص الجوانب التأمينية المتوافقة مع أحكام الشريعة.",
    service_6_title: "تطوير منتجات تكافلية مستقبلية",
    service_6_text: "العمل المستمر على تطوير منتجات تكافلية جديدة تلبي احتياجات السوق المتغيرة.",

    services_disclaimer: "سيتم تحديث الخدمات والمنتجات النهائية وفقًا للأنشطة المرخصة رسميًا للشركة.",

    /* ---------- Contact ---------- */
    contact_page_title: "اتصل بنا",
    contact_eyebrow: "تواصل معنا",
    contact_intro_title: "نسعد بتواصلكم",
    contact_intro_text: "لأي استفسارات أو طلبات معلومات عامة، يرجى تعبئة النموذج أدناه أو التواصل عبر القنوات المتوفرة. سيتم تحديث بيانات الاتصال الرسمية عند توفرها.",

    contact_form_title: "نموذج التواصل",
    contact_form_name: "الاسم الكامل",
    contact_form_name_placeholder: "أدخل اسمك الكامل",
    contact_form_email: "البريد الإلكتروني",
    contact_form_email_placeholder: "example@email.com",
    contact_form_subject: "الموضوع",
    contact_form_subject_placeholder: "موضوع الرسالة",
    contact_form_message: "الرسالة",
    contact_form_message_placeholder: "اكتب رسالتك هنا...",
    contact_form_submit: "إرسال الرسالة",
    contact_form_note: "هذا النموذج إيضاحي ولا يقوم بإرسال بيانات فعليًا في النسخة الحالية من الموقع.",

    contact_info_title: "معلومات التواصل",
    contact_info_office_label: "المكتب الرئيسي",
    contact_info_office_value: "[العنوان سيُحدد لاحقًا]",
    contact_info_email_label: "البريد الإلكتروني",
    contact_info_email_value: "[email protected]",
    contact_info_phone_label: "الهاتف",
    contact_info_phone_value: "[رقم الهاتف]",
    contact_info_hours_label: "ساعات العمل",
    contact_info_hours_value: "الأحد إلى الخميس، 8:00 صباحًا - 4:00 مساءً",

    contact_map_title: "الموقع على الخريطة",
    contact_map_placeholder: "سيتم إضافة الخريطة التفاعلية عند توفر بيانات الموقع الرسمية.",

    /* ---------- 404 / misc ---------- */
    back_to_top: "العودة إلى الأعلى",
  },

  /* ============================ ENGLISH ============================ */
  en: {
    /* ---------- Global / Header ---------- */
    site_name: "Takaful Insurance Company",
    site_name_sub: "For Islamic Banks in Iraq",
    nav_home: "Home",
    nav_about: "About Us",
    nav_takaful: "What is Takaful",
    nav_governance: "Governance & Compliance",
    nav_regulations: "Legal Framework",
    nav_services: "Services",
    nav_contact: "Contact",
    lang_switch: "AR",
    theme_toggle_label: "Toggle theme",
    skip_to_content: "Skip to content",

    /* ---------- Footer ---------- */
    footer_about_title: "About the Company",
    footer_about_text: "A Takaful insurance company initiated by the Central Bank of Iraq in cooperation with the Insurance Diwan, established to serve the Islamic banking sector in Iraq.",
    footer_links_title: "Quick Links",
    footer_legal_title: "Regulatory Framework",
    footer_legal_cbi: "Central Bank of Iraq",
    footer_legal_diwan: "Insurance Diwan",
    footer_legal_ifsb: "IFSB Standards",
    footer_legal_aaoifi: "AAOIFI Standards",
    footer_contact_title: "Contact Us",
    footer_contact_email_label: "Email:",
    footer_contact_email_value: "[email protected]",
    footer_contact_phone_label: "Phone:",
    footer_contact_phone_value: "[Phone number]",
    footer_contact_address_label: "Address:",
    footer_contact_address_value: "[To be announced]",
    footer_rights: "All rights reserved",
    footer_disclaimer: "The content displayed is preliminary and informational, based on official regulatory references, and will be updated once official approved data is available.",

    /* ---------- Index / Home ---------- */
    hero_title: "Takaful Insurance for Islamic Banks in Iraq",
    hero_desc: "A Sharia-compliant insurance framework established to support Islamic banking, financial confidence, and market stability in Iraq.",
    hero_btn_about: "About Us",
    hero_btn_takaful: "Learn About Takaful",

    stats_title: "The Company in Numbers",
    stats_capital_label: "Capital",
    stats_capital_value: "IQD 15 Billion",
    stats_supervision_label: "Supervision",
    stats_supervision_value: "Central Bank of Iraq & Insurance Diwan",
    stats_standards_label: "Adopted Standards",
    stats_standards_value: "IFSB / AAOIFI",
    stats_legal_label: "Legal Framework",
    stats_legal_value: "Insurance Law No. 10 of 2005 & Islamic Banking Law No. 43 of 2015",

    home_about_eyebrow: "Overview",
    home_about_title: "A Takaful Insurance Company by National Initiative",
    home_about_text: "The Takaful Insurance Company was established by an initiative of the Central Bank of Iraq, in cooperation with the Insurance Diwan and with the participation of Islamic banks, to provide a Sharia-compliant insurance structure serving the needs of Iraq's Islamic financial sector.",
    home_about_link: "Read more about the company",

    home_why_eyebrow: "Why Takaful",
    home_why_title: "Why Takaful Insurance Matters",
    home_why_1_title: "Sharia Compliance",
    home_why_1_text: "The Takaful model is based on cooperation and risk-sharing principles consistent with Islamic Sharia.",
    home_why_2_title: "Supporting Islamic Banks",
    home_why_2_text: "Takaful provides a protection structure integrated with Islamic banks' operations and financing needs.",
    home_why_3_title: "Transparency & Stability",
    home_why_3_text: "Takaful enhances market confidence through transparent mechanisms for managing the participants' fund.",
    home_why_4_title: "Official Regulatory Oversight",
    home_why_4_text: "The company operates under the supervision of the Central Bank of Iraq and the Insurance Diwan according to clear regulations.",

    home_cta_title: "Get in Touch",
    home_cta_text: "For inquiries and general information, you can contact our team through the contact page.",
    home_cta_button: "Contact Us",

    /* ---------- About ---------- */
    about_page_title: "About Us",
    about_eyebrow: "Company Origins",
    about_intro_title: "Our Story",
    about_intro_text: "The Takaful Insurance Company was initiated as part of a strategic direction to develop Islamic banking in Iraq. The initiative was led by the Central Bank of Iraq in cooperation with the Insurance Diwan and with the participation of Islamic banks, creating a Sharia-compliant insurance structure that supports the needs of the Islamic financial sector.",

    about_mission_title: "Our Mission",
    about_mission_text: "To provide reliable Takaful insurance solutions that support Islamic banks and align with Sharia and regulatory standards.",

    about_vision_title: "Our Vision",
    about_vision_text: "To be a fundamental pillar in the development of the Takaful insurance and Islamic finance market in Iraq.",

    about_strategic_title: "Strategic Importance",
    about_strategic_text: "The establishment of the Takaful Insurance Company represents a strategic step in the development of the Islamic banking industry, providing Islamic banks with an insurance structure compatible with the nature of their operations, and enhancing their ability to manage risk within an approved Sharia and regulatory framework.",

    about_timeline_title: "Founding Context",
    about_timeline_1_title: "Central Bank of Iraq Announcement",
    about_timeline_1_text: "On 23 June 2019, the Central Bank of Iraq announced the establishment of the Takaful Insurance Company for Islamic banks.",
    about_timeline_2_title: "Takaful Regulations No. 1 of 2019",
    about_timeline_2_text: "Takaful regulations issued by the Central Bank of Iraq were established to govern the company's operations in line with Islamic Sharia.",
    about_timeline_3_title: "Governing Legal Framework",
    about_timeline_3_text: "The company operates under Insurance Business Regulation Law No. 10 of 2005 and Islamic Banking Law No. 43 of 2015.",

    /* ---------- Takaful ---------- */
    takaful_page_title: "What is Takaful Insurance?",
    takaful_eyebrow: "The Concept",
    takaful_intro_title: "The Takaful Concept",
    takaful_intro_text: "Takaful is a cooperative insurance model where participants contribute to a shared fund that provides protection against risks in a Sharia-compliant, transparent, and ethical manner.",

    takaful_compare_title: "Conventional Insurance vs. Takaful",
    takaful_compare_conventional_title: "Conventional Insurance",
    takaful_compare_conventional_1: "Based on transferring risk from the insured to the insurance company.",
    takaful_compare_conventional_2: "Premiums are invested without specific Sharia restrictions.",
    takaful_compare_conventional_3: "The relationship is a commercial contract between two parties.",
    takaful_compare_takaful_title: "Takaful Insurance",
    takaful_compare_takaful_1: "Based on cooperation and risk-sharing among participants.",
    takaful_compare_takaful_2: "Investments are managed in accordance with Islamic Sharia.",
    takaful_compare_takaful_3: "The relationship is based on mutual solidarity and contribution within a shared fund.",

    takaful_fund_title: "The Participants' Fund",
    takaful_fund_text: "Participants' contributions are pooled into a dedicated fund used to compensate those affected by insured risks. This fund is managed according to mechanisms consistent with Islamic Sharia and is subject to approved regulatory oversight.",

    takaful_transparency_title: "Transparency and Compliance",
    takaful_transparency_text: "The Takaful model is built on transparency in managing the fund and its investments, in line with IFSB and AAOIFI standards and the regulations issued by the Central Bank of Iraq.",

    takaful_benefits_title: "Benefits for Islamic Banks",
    takaful_benefits_1: "An insurance structure compatible with the nature of Islamic banks' operations.",
    takaful_benefits_2: "Risk management aligned with Sharia provisions.",
    takaful_benefits_3: "Enhanced confidence among customers and partners.",
    takaful_benefits_4: "Support for the stability of Islamic banking operations.",

    /* ---------- Governance ---------- */
    governance_page_title: "Governance & Compliance",
    governance_eyebrow: "Governance Framework",
    governance_intro_title: "An Integrated Regulatory Environment",
    governance_intro_text: "The company operates within a regulatory framework based on Takaful rules issued by the Central Bank of Iraq, aligned with IFSB and AAOIFI standards.",

    governance_card_1_title: "Regulatory Supervision",
    governance_card_1_text: "The company is supervised by the Central Bank of Iraq and the Insurance Diwan in accordance with applicable regulations and legislation.",
    governance_card_2_title: "Sharia Compliance",
    governance_card_2_text: "The company adheres to the Takaful regulations issued by the Central Bank of Iraq, ensuring compliance with Islamic Sharia.",
    governance_card_3_title: "Risk Management",
    governance_card_3_text: "The company adopts risk management frameworks aligned with IFSB standards to ensure the integrity of insurance operations.",
    governance_card_4_title: "Transparency",
    governance_card_4_text: "The company embraces transparency principles in disclosure and in managing the participants' fund according to approved standards.",
    governance_card_5_title: "Anti-Money Laundering",
    governance_card_5_text: "The company is committed to applying anti-money laundering and counter-terrorism financing controls in accordance with instructions issued by the relevant supervisory authorities.",

    governance_standards_title: "Reference Standards",
    governance_standards_text: "The company's operations are based on the international standards issued by the Islamic Financial Services Board (IFSB) and the Accounting and Auditing Organization for Islamic Financial Institutions (AAOIFI), serving as a primary reference for Sharia, regulatory, and accounting matters.",

    /* ---------- Regulations ---------- */
    regulations_page_title: "Legal & Regulatory Framework",
    regulations_eyebrow: "Regulatory Framework",
    regulations_intro_title: "Governing Bodies and Legislation",
    regulations_intro_text: "The company is subject to Insurance Business Regulation Law No. 10 of 2005, Islamic Banking Law No. 43 of 2015, and the instructions issued by relevant supervisory authorities.",

    reg_card_cbi_title: "Central Bank of Iraq",
    reg_card_cbi_text: "The body that initiated the company's establishment and issued the governing Takaful Regulations No. 1 of 2019.",
    reg_card_diwan_title: "Insurance Diwan",
    reg_card_diwan_text: "The regulatory body responsible for organizing and supervising the insurance sector in accordance with applicable legislation.",
    reg_card_ifsb_title: "IFSB Standards",
    reg_card_ifsb_text: "Standards issued by the Islamic Financial Services Board, adopted as a reference for the regulatory and Sharia aspects of Takaful operations.",
    reg_card_aaoifi_title: "AAOIFI Standards",
    reg_card_aaoifi_text: "Standards issued by the Accounting and Auditing Organization for Islamic Financial Institutions, adopted for relevant accounting and Sharia matters.",
    reg_card_insurance_law_title: "Iraqi Insurance Law",
    reg_card_insurance_law_text: "Insurance Business Regulation Law No. 10 of 2005, governing the operations of insurance companies in Iraq.",
    reg_card_islamic_banking_law_title: "Islamic Banking Law",
    reg_card_islamic_banking_law_text: "Islamic Banking Law No. 43 of 2015, governing the operations of Islamic banks in Iraq.",

    regulations_note_title: "Note",
    regulations_note_text: "The information on this page is based on official regulatory references and may be updated in line with any subsequent legislative or regulatory amendments.",

    /* ---------- Services ---------- */
    services_page_title: "Our Services",
    services_eyebrow: "Scope of Operations",
    services_intro_title: "Future Areas of Operation",
    services_intro_text: "The company is developing a range of Takaful insurance solutions directed at serving Islamic banks and Iraq's Islamic financial sector, in accordance with approved regulatory and Sharia frameworks.",

    service_1_title: "Takaful Insurance for Islamic Banks",
    service_1_text: "Takaful insurance solutions designed to meet the needs of Islamic banks in accordance with Sharia provisions.",
    service_2_title: "Protection for Banking Assets and Operations",
    service_2_text: "Takaful coverages aimed at protecting the assets and operational activities of Islamic banks.",
    service_3_title: "Risk Management Solutions",
    service_3_text: "Frameworks aligned with IFSB standards for managing insurance and operational risks.",
    service_4_title: "Support for Islamic Finance",
    service_4_text: "Takaful solutions integrated with Islamic finance products offered by banks.",
    service_5_title: "Sharia-Compliant Insurance Advisory",
    service_5_text: "Providing support and advisory services on Sharia-compliant insurance matters.",
    service_6_title: "Future Takaful Product Development",
    service_6_text: "Ongoing work to develop new Takaful products that meet evolving market needs.",

    services_disclaimer: "Final services and products will be updated according to the company's officially licensed activities.",

    /* ---------- Contact ---------- */
    contact_page_title: "Contact Us",
    contact_eyebrow: "Get in Touch",
    contact_intro_title: "We Welcome Your Inquiries",
    contact_intro_text: "For any inquiries or general information requests, please fill out the form below or reach out through the available channels. Official contact details will be updated once available.",

    contact_form_title: "Contact Form",
    contact_form_name: "Full Name",
    contact_form_name_placeholder: "Enter your full name",
    contact_form_email: "Email Address",
    contact_form_email_placeholder: "example@email.com",
    contact_form_subject: "Subject",
    contact_form_subject_placeholder: "Subject of your message",
    contact_form_message: "Message",
    contact_form_message_placeholder: "Write your message here...",
    contact_form_submit: "Send Message",
    contact_form_note: "This form is illustrative and does not actually transmit data in the current version of the website.",

    contact_info_title: "Contact Information",
    contact_info_office_label: "Head Office",
    contact_info_office_value: "[Address to be announced]",
    contact_info_email_label: "Email",
    contact_info_email_value: "[email protected]",
    contact_info_phone_label: "Phone",
    contact_info_phone_value: "[Phone number]",
    contact_info_hours_label: "Working Hours",
    contact_info_hours_value: "Sunday to Thursday, 8:00 AM - 4:00 PM",

    contact_map_title: "Location Map",
    contact_map_placeholder: "An interactive map will be added once official location data is available.",

    /* ---------- 404 / misc ---------- */
    back_to_top: "Back to top",
  }
};
