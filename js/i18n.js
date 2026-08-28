// ===== Internationalization (i18n) Module =====
const translations = {
    en: {
        // Navigation
        'nav.home': 'Home',
        'nav.products': 'Products',
        'nav.about': 'About Us',
        'nav.contact': 'Contact',
        'nav.getQuote': 'Get Quote',
        
        // Hero
        'hero.title': 'Your Trusted Hybrid Battery Supply Partner',
        'hero.titleHighlight': 'Hybrid Battery',
        'hero.subtitle': 'Premium quality hybrid vehicle batteries with global export expertise. OEM/ODM solutions for automotive businesses worldwide.',
        'hero.getQuote': 'Get a Quote',
        'hero.viewProducts': 'View Products',
        
        // Advantages
        'advantages.title': 'Why Choose Our Batteries',
        'advantages.subtitle': 'Three core advantages that set us apart from the competition',
        'advantages.experience.title': '15+ Years Experience',
        'advantages.experience.desc': 'Decades of expertise in hybrid battery manufacturing and global export, serving customers in 50+ countries.',
        'advantages.certification.title': 'International Certifications',
        'advantages.certification.desc': 'ISO 9001, CE, UL, RoHS certified products ensuring the highest quality and safety standards.',
        'advantages.custom.title': 'OEM/ODM Customization',
        'advantages.custom.desc': 'Full customization capabilities from battery cells to complete packs tailored to your specifications.',
        
        // Products
        'products.title': 'Our Product Range',
        'products.subtitle': 'High-performance hybrid batteries for various vehicle models',
        'products.all': 'All Products',
        'products.toyota': 'Toyota Series',
        'products.honda': 'Honda Series',
        'products.ford': 'Ford Series',
        'products.lithium': 'Lithium-ion',
        'products.inquiry': 'Send Inquiry',
        
        // Product specs
        'product.voltage': 'Voltage: 244.8V',
        'product.capacity': 'Capacity: 6.5Ah',
        'product.cells': 'Cells: 28 modules',
        'product.warranty': 'Warranty: 3 years',
        
        // Why Choose Us
        'why.title': 'Why Choose Us',
        'why.subtitle': 'Trusted by thousands of businesses worldwide',
        'why.quality.title': 'Premium Quality',
        'why.quality.desc': 'Strict quality control at every production stage',
        'why.price.title': 'Competitive Price',
        'why.price.desc': 'Factory direct pricing with no middlemen',
        'why.delivery.title': 'Fast Delivery',
        'why.delivery.desc': 'Global shipping within 7-15 days',
        'why.support.title': '24/7 Support',
        'why.support.desc': 'Professional team ready to assist you',
        
        // Testimonials
        'testimonials.title': 'What Our Clients Say',
        'testimonials.subtitle': 'Trusted by automotive businesses worldwide',
        
        // Quote Section
        'quote.title': 'Get Your Free Quote Today',
        'quote.desc': 'Tell us your requirements and get a competitive quote within 12 hours',
        'quote.feature1': 'Free consultation within 12 hours',
        'quote.feature2': 'Competitive factory direct pricing',
        'quote.feature3': 'Custom OEM/ODM solutions',
        'quote.feature4': 'Global shipping to 50+ countries',
        'quote.formTitle': 'Request a Quote',
        'quote.name': 'Your Name',
        'quote.email': 'Email Address',
        'quote.phone': 'Phone/WhatsApp',
        'quote.company': 'Company Name',
        'quote.product': 'Product Interest',
        'quote.quantity': 'Quantity',
        'quote.message': 'Your Message',
        'quote.submit': 'Send Inquiry',
        'quote.whatsapp': 'Chat on WhatsApp',
        
        // Footer
        'footer.about': 'Leading manufacturer and exporter of high-quality hybrid vehicle batteries. Serving global clients with premium products and exceptional service.',
        'footer.quickLinks': 'Quick Links',
        'footer.products': 'Products',
        'footer.contact': 'Contact Us',
        'footer.privacy': 'Privacy Policy',
        'footer.terms': 'Terms of Service',
        'footer.contactTitle': 'Contact Info',
        'footer.address': 'Address: No. 88 Industrial Park, Shenzhen, China',
        'footer.phone': 'Phone: +86 138 0000 0000',
        'footer.email': 'Email: sales@hybridbattery.com',
        'footer.copyright': '© 2024 Hybrid Battery Co., Ltd. All rights reserved.',
        
        // Products Page
        'page.products.title': 'Our Products',
        'page.products.subtitle': 'Explore our complete range of hybrid batteries',
        
        // About Page
        'page.about.title': 'About Us',
        'page.about.subtitle': 'Your trusted partner in hybrid battery solutions',
        'about.story.title': 'Our Story',
        'about.story.desc': 'Founded in 2008, we have grown to become one of China\'s leading hybrid battery manufacturers. With state-of-the-art facilities and a dedicated team of experts, we deliver premium quality batteries to customers worldwide.',
        'about.story.desc2': 'Our commitment to quality, innovation, and customer satisfaction has earned us partnerships with major automotive companies across Europe, the Middle East, and the Americas.',
        'about.timeline.title': 'Company Milestones',
        'about.cert.title': 'Certifications & Quality',
        'about.cert.subtitle': 'International certifications ensuring product excellence',
        'about.oem.title': 'OEM/ODM Capabilities',
        'about.oem.desc': 'We offer comprehensive OEM and ODM services to meet your specific requirements.',
        
        // Contact Page
        'page.contact.title': 'Contact Us',
        'page.contact.subtitle': 'Get in touch with our team',
        'contact.formTitle': 'Send us a Message',
        'contact.attachment': 'Attachment (optional)',
        'contact.attachmentHint': 'You can upload product drawings or specifications',
        'contact.submit': 'Send Message',
        'contact.response': '12-Hour Response Guarantee',
        'contact.responseDesc': 'We reply to all inquiries within 12 business hours',
        'contact.address': 'Address',
        'contact.addressDesc': 'No. 88 Industrial Park, Shenzhen, Guangdong, China',
        'contact.phone': 'Phone',
        'contact.phoneDesc': '+86 138 0000 0000',
        'contact.emailAddr': 'Email',
        'contact.emailDesc': 'sales@hybridbattery.com',
        'contact.hours': 'Working Hours',
        'contact.hoursDesc': 'Mon - Sat: 9:00 - 18:00',
        
        // Admin
        'admin.login': 'Admin Login',
        'admin.username': 'Username',
        'admin.password': 'Password',
        'admin.signin': 'Sign In',
        'admin.dashboard': 'Dashboard',
        'admin.products': 'Products',
        'admin.inquiries': 'Inquiries',
        'admin.banners': 'Banners',
        'admin.settings': 'Settings',
        'admin.logout': 'Logout',
        'admin.welcome': 'Welcome Back',
        'admin.totalProducts': 'Total Products',
        'admin.totalInquiries': 'Total Inquiries',
        'admin.pendingInquiries': 'Pending Inquiries',
        'admin.totalViews': 'Total Views',
        'admin.addProduct': 'Add Product',
        'admin.editProduct': 'Edit Product',
        'admin.productName': 'Product Name',
        'admin.productCategory': 'Category',
        'admin.productPrice': 'Price',
        'admin.productImage': 'Image URL',
        'admin.productDesc': 'Description',
        'admin.save': 'Save',
        'admin.cancel': 'Cancel',
        'admin.actions': 'Actions',
        'admin.edit': 'Edit',
        'admin.delete': 'Delete',
        'admin.view': 'View',
        
        // Cookie
        'cookie.text': 'We use cookies to enhance your browsing experience. By continuing to visit this site you agree to our use of cookies.',
        'cookie.privacy': 'Privacy Policy',
        'cookie.accept': 'Accept',
        'cookie.decline': 'Decline',
        
        // Common
        'common.loading': 'Loading...',
        'common.success': 'Success!',
        'common.error': 'Error occurred',
        'common.learnMore': 'Learn More',
        'common.viewAll': 'View All'
    },
    
    zh: {
        // Navigation
        'nav.home': '首页',
        'nav.products': '产品中心',
        'nav.about': '关于我们',
        'nav.contact': '联系我们',
        'nav.getQuote': '获取报价',
        
        // Hero
        'hero.title': '您信赖的混合动力电池供应伙伴',
        'hero.titleHighlight': '混合动力电池',
        'hero.subtitle': '优质混合动力电池，全球出口专业经验。为全球汽车企业提供OEM/ODM解决方案。',
        'hero.getQuote': '获取报价',
        'hero.viewProducts': '查看产品',
        
        // Advantages
        'advantages.title': '为什么选择我们的电池',
        'advantages.subtitle': '三大核心优势，让我们脱颖而出',
        'advantages.experience.title': '15年以上行业经验',
        'advantages.experience.desc': '数十年混合动力电池制造和全球出口经验，服务50多个国家的客户。',
        'advantages.certification.title': '国际认证资质',
        'advantages.certification.desc': 'ISO 9001、CE、UL、RoHS认证，确保最高质量和安全标准。',
        'advantages.custom.title': 'OEM/ODM定制',
        'advantages.custom.desc': '从电芯到整套电池组的全面定制能力，满足您的规格要求。',
        
        // Products
        'products.title': '我们的产品系列',
        'products.subtitle': '适用于各种车型的高性能混合动力电池',
        'products.all': '全部产品',
        'products.toyota': '丰田系列',
        'products.honda': '本田系列',
        'products.ford': '福特系列',
        'products.lithium': '锂离子电池',
        'products.inquiry': '发送询盘',
        
        // Product specs
        'product.voltage': '电压：244.8V',
        'product.capacity': '容量：6.5Ah',
        'product.cells': '电芯：28组',
        'product.warranty': '质保：3年',
        
        // Why Choose Us
        'why.title': '为什么选择我们',
        'why.subtitle': '全球数千家企业的信赖之选',
        'why.quality.title': '优质品质',
        'why.quality.desc': '每个生产阶段都经过严格质量控制',
        'why.price.title': '价格优势',
        'why.price.desc': '工厂直销价格，无中间商',
        'why.delivery.title': '快速交付',
        'why.delivery.desc': '7-15天全球发货',
        'why.support.title': '全天候支持',
        'why.support.desc': '专业团队随时为您服务',
        
        // Testimonials
        'testimonials.title': '客户评价',
        'testimonials.subtitle': '全球汽车企业的信赖之选',
        
        // Quote Section
        'quote.title': '立即获取免费报价',
        'quote.desc': '告诉我们您的需求，12小时内获取有竞争力的报价',
        'quote.feature1': '12小时内免费咨询',
        'quote.feature2': '有竞争力的工厂直销价',
        'quote.feature3': '定制OEM/ODM解决方案',
        'quote.feature4': '全球发货至50多个国家',
        'quote.formTitle': '询价表单',
        'quote.name': '您的姓名',
        'quote.email': '电子邮箱',
        'quote.phone': '电话/WhatsApp',
        'quote.company': '公司名称',
        'quote.product': '感兴趣的产品',
        'quote.quantity': '数量',
        'quote.message': '您的留言',
        'quote.submit': '发送询盘',
        'quote.whatsapp': 'WhatsApp咨询',
        
        // Footer
        'footer.about': '领先的优质混合动力电池制造商和出口商。以优质产品和卓越服务服务全球客户。',
        'footer.quickLinks': '快速链接',
        'footer.products': '产品中心',
        'footer.contact': '联系我们',
        'footer.privacy': '隐私政策',
        'footer.terms': '服务条款',
        'footer.contactTitle': '联系方式',
        'footer.address': '地址：中国深圳工业园88号',
        'footer.phone': '电话：+86 138 0000 0000',
        'footer.email': '邮箱：sales@hybridbattery.com',
        'footer.copyright': '© 2024 混合动力电池有限公司 版权所有。',
        
        // Products Page
        'page.products.title': '我们的产品',
        'page.products.subtitle': '探索我们完整的混合动力电池系列',
        
        // About Page
        'page.about.title': '关于我们',
        'page.about.subtitle': '您值得信赖的混合动力电池解决方案合作伙伴',
        'about.story.title': '我们的故事',
        'about.story.desc': '公司成立于2008年，现已发展成为中国领先的混合动力电池制造商之一。拥有先进的生产设施和专业的专家团队，我们为全球客户提供优质的电池产品。',
        'about.story.desc2': '我们对质量、创新和客户满意度的承诺，使我们赢得了与欧洲、中东和美洲主要汽车公司的合作。',
        'about.timeline.title': '公司发展历程',
        'about.cert.title': '认证与质量',
        'about.cert.subtitle': '国际认证确保产品卓越品质',
        'about.oem.title': 'OEM/ODM能力',
        'about.oem.desc': '我们提供全面的OEM和ODM服务，满足您的特定需求。',
        
        // Contact Page
        'page.contact.title': '联系我们',
        'page.contact.subtitle': '与我们的团队取得联系',
        'contact.formTitle': '发送消息',
        'contact.attachment': '附件（可选）',
        'contact.attachmentHint': '您可以上传产品图纸或规格说明',
        'contact.submit': '发送消息',
        'contact.response': '12小时回复保证',
        'contact.responseDesc': '我们在12个工作小时内回复所有询盘',
        'contact.address': '地址',
        'contact.addressDesc': '中国广东省深圳市工业园88号',
        'contact.phone': '电话',
        'contact.phoneDesc': '+86 138 0000 0000',
        'contact.emailAddr': '邮箱',
        'contact.emailDesc': 'sales@hybridbattery.com',
        'contact.hours': '工作时间',
        'contact.hoursDesc': '周一至周六：9:00 - 18:00',
        
        // Admin
        'admin.login': '管理员登录',
        'admin.username': '用户名',
        'admin.password': '密码',
        'admin.signin': '登录',
        'admin.dashboard': '仪表盘',
        'admin.products': '产品管理',
        'admin.inquiries': '询盘管理',
        'admin.banners': '轮播管理',
        'admin.settings': '系统设置',
        'admin.logout': '退出登录',
        'admin.welcome': '欢迎回来',
        'admin.totalProducts': '产品总数',
        'admin.totalInquiries': '询盘总数',
        'admin.pendingInquiries': '待处理询盘',
        'admin.totalViews': '总访问量',
        'admin.addProduct': '添加产品',
        'admin.editProduct': '编辑产品',
        'admin.productName': '产品名称',
        'admin.productCategory': '分类',
        'admin.productPrice': '价格',
        'admin.productImage': '图片URL',
        'admin.productDesc': '产品描述',
        'admin.save': '保存',
        'admin.cancel': '取消',
        'admin.actions': '操作',
        'admin.edit': '编辑',
        'admin.delete': '删除',
        'admin.view': '查看',
        
        // Cookie
        'cookie.text': '我们使用cookies来提升您的浏览体验。继续访问本网站即表示您同意我们使用cookies。',
        'cookie.privacy': '隐私政策',
        'cookie.accept': '接受',
        'cookie.decline': '拒绝',
        
        // Common
        'common.loading': '加载中...',
        'common.success': '成功！',
        'common.error': '发生错误',
        'common.learnMore': '了解更多',
        'common.viewAll': '查看全部'
    },
    
    ar: {
        // Navigation
        'nav.home': 'الرئيسية',
        'nav.products': 'المنتجات',
        'nav.about': 'من نحن',
        'nav.contact': 'اتصل بنا',
        'nav.getQuote': 'احصل على عرض',
        
        // Hero
        'hero.title': 'شريكك الموثوق لإمدادات بطاريات الهجين',
        'hero.titleHighlight': 'بطارية الهجين',
        'hero.subtitle': 'بطاريات مركبات هجينة عالية الجودة مع خبرة التصدير العالمية. حلول OEM/ODM لشركات السيارات في جميع أنحاء العالم.',
        'hero.getQuote': 'احصل على عرض سعر',
        'hero.viewProducts': 'عرض المنتجات',
        
        // Advantages
        'advantages.title': 'لماذا تختار بطارياتنا',
        'advantages.subtitle': 'ثلاث مزايا أساسية تميزنا عن المنافسة',
        'advantages.experience.title': 'أكثر من 15 سنة خبرة',
        'advantages.experience.desc': 'عقود من الخبرة في تصنيع بطاريات الهجين والتصدير العالمي، نخدم العملاء في أكثر من 50 دولة.',
        'advantages.certification.title': 'شهادات دولية',
        'advantages.certification.desc': 'منتجات معتمدة ISO 9001 و CE و UL و RoHS تضمن أعلى معايير الجودة والسلامة.',
        'advantages.custom.title': 'تخصيص OEM/ODM',
        'advantages.custom.desc': 'قدرات تخصيص كاملة من خلايا البطارية إلى العبوات الكاملة المصممة حسب مواصفاتك.',
        
        // Products
        'products.title': 'مجموعة منتجاتنا',
        'products.subtitle': 'بطاريات هجينة عالية الأداء لمختلف موديلات المركبات',
        'products.all': 'جميع المنتجات',
        'products.toyota': 'سلسلة تويوتا',
        'products.honda': 'سلسلة هوندا',
        'products.ford': 'سلسلة فورد',
        'products.lithium': 'ليثيوم أيون',
        'products.inquiry': 'إرسال استفسار',
        
        // Why Choose Us
        'why.title': 'لماذا تختارنا',
        'why.subtitle': 'موثوق به من قبل آلاف الشركات في جميع أنحاء العالم',
        'why.quality.title': 'جودة ممتازة',
        'why.quality.desc': 'مراقبة جودة صارمة في كل مرحلة إنتاج',
        'why.price.title': 'سعر تنافسي',
        'why.price.desc': 'أسعار المصنع المباشر بدون وسطاء',
        'why.delivery.title': 'توصيل سريع',
        'why.delivery.desc': 'شحن عالمي خلال 7-15 يومًا',
        'why.support.title': 'دعم 24/7',
        'why.support.desc': 'فريق محترف جاهز لمساعدتك',
        
        // Quote Section
        'quote.title': 'احصل على عرض سعر مجاني اليوم',
        'quote.desc': 'أخبرنا بمتطلباتك واحصل على عرض سعر تنافسي خلال 12 ساعة',
        'quote.formTitle': 'طلب عرض سعر',
        'quote.name': 'اسمك',
        'quote.email': 'البريد الإلكتروني',
        'quote.phone': 'الهاتف/واتساب',
        'quote.company': 'اسم الشركة',
        'quote.product': 'المنتج المطلوب',
        'quote.quantity': 'الكمية',
        'quote.message': 'رسالتك',
        'quote.submit': 'إرسال الاستفسار',
        'quote.whatsapp': 'الدردشة على واتساب',
        
        // Footer
        'footer.about': 'شركة رائدة في تصنيع وتصدير بطاريات المركبات الهجينة عالية الجودة. نخدم العملاء العالميين بمنتجات ممتازة وخدمة استثنائية.',
        'footer.quickLinks': 'روابط سريعة',
        'footer.products': 'المنتجات',
        'footer.contact': 'اتصل بنا',
        'footer.privacy': 'سياسة الخصوصية',
        'footer.terms': 'شروط الخدمة',
        'footer.contactTitle': 'معلومات الاتصال',
        'footer.address': 'العنوان: رقم 88 حديقة صناعية، شنتشن، الصين',
        'footer.phone': 'الهاتف: +86 138 0000 0000',
        'footer.email': 'البريد الإلكتروني: sales@hybridbattery.com',
        'footer.copyright': '© 2024 شركة بطاريات الهجين المحدودة. جميع الحقوق محفوظة.',
        
        // Cookie
        'cookie.text': 'نحن نستخدم ملفات تعريف الارتباط لتحسين تجربة التصفح الخاصة بك. من خلال الاستمرار في زيارة هذا الموقع ، فإنك توافق على استخدامنا لملفات تعريف الارتباط.',
        'cookie.privacy': 'سياسة الخصوصية',
        'cookie.accept': 'قبول',
        'cookie.decline': 'رفض',
        
        // Common
        'common.loading': 'جاري التحميل...',
        'common.success': 'نجاح!',
        'common.error': 'حدث خطأ',
        'common.learnMore': 'اعرف المزيد',
        'common.viewAll': 'عرض الكل'
    },
    
    es: {
        // Navigation
        'nav.home': 'Inicio',
        'nav.products': 'Productos',
        'nav.about': 'Sobre Nosotros',
        'nav.contact': 'Contacto',
        'nav.getQuote': 'Solicitar Presupuesto',
        
        // Hero
        'hero.title': 'Su Socio Confiable en Suministro de Baterías Híbridas',
        'hero.titleHighlight': 'Batería Híbrida',
        'hero.subtitle': 'Baterías de vehículos híbridos de primera calidad con experiencia en exportación global. Soluciones OEM/ODM para empresas automotrices en todo el mundo.',
        'hero.getQuote': 'Solicitar Presupuesto',
        'hero.viewProducts': 'Ver Productos',
        
        // Advantages
        'advantages.title': 'Por Qué Elegir Nuestras Baterías',
        'advantages.subtitle': 'Tres ventajas principales que nos diferencian de la competencia',
        'advantages.experience.title': 'Más de 15 Años de Experiencia',
        'advantages.experience.desc': 'Décadas de experiencia en fabricación de baterías híbridas y exportación global, atendiendo a clientes en más de 50 países.',
        'advantages.certification.title': 'Certificaciones Internacionales',
        'advantages.certification.desc': 'Productos certificados ISO 9001, CE, UL, RoHS que garantizan los más altos estándares de calidad y seguridad.',
        'advantages.custom.title': 'Personalización OEM/ODM',
        'advantages.custom.desc': 'Capacidades completas de personalización desde celdas de batería hasta paquetes completos adaptados a sus especificaciones.',
        
        // Products
        'products.title': 'Nuestra Gama de Productos',
        'products.subtitle': 'Baterías híbridas de alto rendimiento para varios modelos de vehículos',
        'products.all': 'Todos los Productos',
        'products.toyota': 'Serie Toyota',
        'products.honda': 'Serie Honda',
        'products.ford': 'Serie Ford',
        'products.lithium': 'Iones de Litio',
        'products.inquiry': 'Enviar Consulta',
        
        // Why Choose Us
        'why.title': 'Por Qué Elegirnos',
        'why.subtitle': 'Confianza de miles de empresas en todo el mundo',
        'why.quality.title': 'Calidad Premium',
        'why.quality.desc': 'Control de calidad estricto en cada etapa de producción',
        'why.price.title': 'Precio Competitivo',
        'why.price.desc': 'Precios directos de fábrica sin intermediarios',
        'why.delivery.title': 'Entrega Rápida',
        'why.delivery.desc': 'Envío global en 7-15 días',
        'why.support.title': 'Soporte 24/7',
        'why.support.desc': 'Equipo profesional listo para ayudarle',
        
        // Quote Section
        'quote.title': 'Obtenga Su Presupuesto Gratis Hoy',
        'quote.desc': 'Cuéntenos sus requisitos y obtenga un presupuesto competitivo en 12 horas',
        'quote.formTitle': 'Solicitar Presupuesto',
        'quote.name': 'Su Nombre',
        'quote.email': 'Correo Electrónico',
        'quote.phone': 'Teléfono/WhatsApp',
        'quote.company': 'Nombre de la Empresa',
        'quote.product': 'Producto de Interés',
        'quote.quantity': 'Cantidad',
        'quote.message': 'Su Mensaje',
        'quote.submit': 'Enviar Consulta',
        'quote.whatsapp': 'Chatear en WhatsApp',
        
        // Footer
        'footer.about': 'Fabricante y exportador líder de baterías de vehículos híbridos de alta calidad. Atendemos a clientes globales con productos premium y servicio excepcional.',
        'footer.quickLinks': 'Enlaces Rápidos',
        'footer.products': 'Productos',
        'footer.contact': 'Contacto',
        'footer.privacy': 'Política de Privacidad',
        'footer.terms': 'Términos de Servicio',
        'footer.contactTitle': 'Información de Contacto',
        'footer.address': 'Dirección: No. 88 Parque Industrial, Shenzhen, China',
        'footer.phone': 'Teléfono: +86 138 0000 0000',
        'footer.email': 'Correo: sales@hybridbattery.com',
        'footer.copyright': '© 2024 Hybrid Battery Co., Ltd. Todos los derechos reservados.',
        
        // Cookie
        'cookie.text': 'Utilizamos cookies para mejorar su experiencia de navegación. Al continuar visitando este sitio, acepta nuestro uso de cookies.',
        'cookie.privacy': 'Política de Privacidad',
        'cookie.accept': 'Aceptar',
        'cookie.decline': 'Rechazar',
        
        // Common
        'common.loading': 'Cargando...',
        'common.success': '¡Éxito!',
        'common.error': 'Ocurrió un error',
        'common.learnMore': 'Saber Más',
        'common.viewAll': 'Ver Todo'
    }
};

// Current language
let currentLang = localStorage.getItem('language') || 'en';

// Get translation
function t(key) {
    return translations[currentLang][key] || key;
}

// Set language
function setLanguage(lang) {
    if (translations[lang]) {
        currentLang = lang;
        localStorage.setItem('language', lang);
        
        // Update RTL for Arabic
        if (lang === 'ar') {
            document.body.classList.add('rtl');
            document.documentElement.dir = 'rtl';
            document.documentElement.lang = 'ar';
        } else {
            document.body.classList.remove('rtl');
            document.documentElement.dir = 'ltr';
            document.documentElement.lang = lang;
        }
        
        // Update all elements with data-i18n attribute
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (translations[currentLang][key]) {
                el.textContent = translations[currentLang][key];
            }
        });
        
        // Update placeholder attributes
        document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
            const key = el.getAttribute('data-i18n-placeholder');
            if (translations[currentLang][key]) {
                el.placeholder = translations[currentLang][key];
            }
        });
        
        // Update lang button text
        const langBtn = document.querySelector('.lang-btn span');
        if (langBtn) {
            const langNames = { en: 'English', zh: '中文', ar: 'العربية', es: 'Español' };
            langBtn.textContent = langNames[lang] || 'English';
        }
        
        // Close dropdown
        const dropdown = document.querySelector('.lang-dropdown');
        if (dropdown) {
            dropdown.classList.remove('show');
        }
        
        // Trigger custom event
        document.dispatchEvent(new CustomEvent('languageChanged', { detail: { language: lang } }));
    }
}

// Initialize language
function initLanguage() {
    setLanguage(currentLang);
}

// Initialize on DOM load
document.addEventListener('DOMContentLoaded', initLanguage);
