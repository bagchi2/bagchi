
/* =====================================================================
   CONFIG — edit these to change phone number and images
   ===================================================================== */
const WHATSAPP_NUMBER = '919804958080';

/* Image helper: Wikimedia Commons file → hotlinkable thumbnail URL.
   To use your own photos, replace any value below with a full image URL (https://...). */
const wm = (file, w = 1000) => file.startsWith('http') ? file :
  'https://commons.wikimedia.org/wiki/Special:FilePath/' + encodeURIComponent(file) + '?width=' + w;

const IMAGES = {
  hero1: 'Kolkata_Durga_puja_2016_13.jpg',
  hero2: 'Mala_Badal_-_Bengali_Hindu_Wedding_-_Howrah_2015-12-06_7716.JPG',
  hero3: 'Bengal_Kali_Puja.jpg',
  hero4: 'Burima,_Krishnanagar.jpg',
  about1: 'Puja,_a_ritual_prayer_ceremony_India.jpg',        // ← replace with Purohit ji's photo
  about2: 'Kojagori_Lokkhi_Pujo.jpg',
  faq: 'Durga_Puja_image.jpg'
};

/* =====================================================================
   TRANSLATIONS  [Bengali, English, Hindi]
   ===================================================================== */
const T = {
  top_wa:['হোয়াটসঅ্যাপ','WhatsApp','व्हाट्सऐप'],
  top_addr:['সোদপুর ঘোলা পূর্বাঞ্চল ব্লক-বি, পানিহাটি, কলকাতা ৭০০১১১','Sodepur Ghola Purbanchal Block-B, Panihati, Kolkata 700111','सोदपुर घोला पूर्वांचल ब्लॉक-बी, पानीहाटी, कोलकाता 700111'],
  top_review:['গুগলে আমাদের দেখুন','Find us on Google','गूगल पर देखें'],
  brand_name:['পুরোহিত শ্রী সুদর্শন বাগচী','Purohit Sri Sudarsan Bagchi','पुरोहित श्री सुदर्शन बागची'],
  brand_sub:['বাঙালি পুরোহিত · ৩১+ বছরের অভিজ্ঞতা','Bengali Priest · 31+ Years Experience','बंगाली पुरोहित · 31+ वर्षों का अनुभव'],
  nav_home:['হোম','Home','होम'],
  nav_about:['পরিচিতি','About','परिचय'],
  nav_services:['পূজা ও সেবা','Services','पूजा सेवाएं'],
  nav_gallery:['গ্যালারি','Gallery','गैलरी'],
  nav_faq:['প্রশ্নোত্তর','FAQ','प्रश्नोत्तर'],
  nav_contact:['যোগাযোগ','Contact','संपर्क'],
  book_now:['বুক করুন','Book Now','बुक करें'],

  h1_tag:['৩১+ বছরের অভিজ্ঞতা','31+ Years of Experience','31+ वर्षों का अनुभव'],
  h1_title:['শাস্ত্রসম্মত পূজা, <span>ভক্তি ও নিষ্ঠায়</span>','Vedic Rituals, Performed with <span>Devotion</span>','शास्त्रसम्मत पूजा, <span>भक्ति और निष्ठा से</span>'],
  h1_text:['বারেন্দ্র কুলীন ব্রাহ্মণ পুরোহিত শ্রী সুদর্শন বাগচী — দুর্গাপূজা থেকে গৃহপ্রবেশ, প্রতিটি অনুষ্ঠান বৈদিক রীতিতে সম্পন্ন।','Barendra Kulin Brahmin priest Sri Sudarsan Bagchi — from Durga Puja to Griha Pravesh, every ceremony performed in true Vedic tradition.','बारेंद्र कुलीन ब्राह्मण पुरोहित श्री सुदर्शन बागची — दुर्गा पूजा से गृह प्रवेश तक, हर अनुष्ठान वैदिक रीति से।'],
  h2_tag:['বাঙালি বিবাহ','Bengali Wedding','बंगाली विवाह'],
  h2_title:['শুভ বিবাহের প্রতিটি আচার <span>নিখুঁত শাস্ত্রমতে</span>','Every Wedding Ritual, <span>Perfectly Performed</span>','शुभ विवाह की हर रस्म <span>शास्त्र अनुसार</span>'],
  h2_text:['আশীর্বাদ, গায়ে হলুদ, সম্প্রদান, মালাবদল, সাতপাক ও সিঁদুরদান — ঐতিহ্য মেনে সম্পূর্ণ বিবাহ অনুষ্ঠান।','Ashirbad, Gaye Holud, Sampradan, Mala Badal, Saat Paak and Sindoor Daan — the complete traditional ceremony.','आशीर्वाद, गाये होलुद, सम्प्रदान, माला बदल, सात फेरे और सिंदूर दान — परंपरा अनुसार संपूर्ण विवाह।'],
  h3_tag:['সব পূজা-পার্বণ','All Pujas & Festivals','सभी पूजा-पर्व'],
  h3_title:['লক্ষ্মী, কালী, দুর্গা — <span>সব পূজায় পাশে</span>','Lakshmi, Kali, Durga — <span>For Every Puja</span>','लक्ष्मी, काली, दुर्गा — <span>हर पूजा में साथ</span>'],
  h3_text:['বাড়ি, অফিস, দোকান বা বারোয়ারি — যেকোনো পূজার জন্য অভিজ্ঞ ও নিষ্ঠাবান পুরোহিত।','Home, office, shop or community pandal — an experienced and devoted priest for every puja.','घर, दफ्तर, दुकान या सार्वजनिक पंडाल — हर पूजा के लिए अनुभवी पुरोहित।'],
  h4_tag:['গৃহপ্রবেশ ও হোম','Griha Pravesh & Homa','गृह प्रवेश व हवन'],
  h4_title:['নতুন গৃহে <span>মঙ্গল ও শান্তি</span>','Blessings & Peace <span>for Your New Home</span>','नए घर में <span>मंगल और शांति</span>'],
  h4_text:['বাস্তু পূজা, হোম-যজ্ঞ ও শান্তি স্বস্ত্যয়ন — প্রতিটি নতুন শুরুর শুভ সূচনা।','Vastu Puja, Homa-Yajna and Shanti Swastyayan — an auspicious beginning for every new start.','वास्तु पूजा, हवन-यज्ञ और शांति स्वस्त्ययन — हर नई शुरुआत का शुभारंभ।'],
  hero_btn1:['পূজা বুক করুন','Book a Puja','पूजा बुक करें'],
  hero_btn2:['হোয়াটসঅ্যাপ করুন','Chat on WhatsApp','व्हाट्सऐप करें'],
  hero_btn3:['সব সেবা দেখুন','View Services','सभी सेवाएं'],

  feat1_t:['বৈদিক মন্ত্রোচ্চারণ','Pure Vedic Chanting','वैदिक मंत्रोच्चार'],
  feat1_d:['শুদ্ধ উচ্চারণে শাস্ত্রীয় মন্ত্রপাঠ','Authentic Sanskrit mantras, correctly recited','शुद्ध उच्चारण में शास्त्रीय मंत्र'],
  feat2_t:['শুভ মুহূর্ত নির্ধারণ','Auspicious Muhurta','शुभ मुहूर्त निर्धारण'],
  feat2_d:['পঞ্জিকা মেনে তিথি ও লগ্ন','Tithi & lagna as per the Panjika','पंचांग अनुसार तिथि व लग्न'],
  feat3_t:['পূজার ফর্দ সহায়তা','Puja Samagri List','पूजा सामग्री सूची'],
  feat3_d:['সম্পূর্ণ সামগ্রী তালিকা আগেই','Complete item list shared in advance','संपूर्ण सामग्री सूची पहले से'],
  feat4_t:['সময়মতো উপস্থিতি','Always On Time','समय पर उपस्थिति'],
  feat4_d:['নির্ধারিত সময়ে নিষ্ঠার সঙ্গে','Punctual and fully committed','निर्धारित समय पर, निष्ठा से'],

  about_tag:['আমার পরিচয়','Who Am I','मेरा परिचय'],
  about_role:['বারেন্দ্র কুলীন ব্রাহ্মণ · ৩১+ বছরের অভিজ্ঞ পুরোহিত','Barendra Kulin Brahmin · Priest with 31+ Years Experience','बारेंद्र कुलीन ब्राह्मण · 31+ वर्षों के अनुभवी पुरोहित'],
  about_lead:['নমস্কার! আমি পুরোহিত শ্রী সুদর্শন বাগচী। দীর্ঘ ৩১ বছরেরও বেশি সময় ধরে ভক্তি ও নিষ্ঠার সঙ্গে পৌরোহিত্য করে আসছি।','Namaskar! I am Purohit Sri Sudarsan Bagchi, and for more than 31 years I have been serving as a priest with devotion and dedication.','नमस्कार! मैं पुरोहित श्री सुदर्शन बागची हूँ। 31 वर्षों से अधिक समय से भक्ति और निष्ठा के साथ पौरोहित्य कर रहा हूँ।'],
  about_p1:['আমি বারেন্দ্র (বরেন্দ্র) শ্রেণির কুলীন ব্রাহ্মণ বংশের সন্তান — যে ঐতিহ্যের শিকড় পশ্চিমবঙ্গ ও বাংলাদেশের মাটিতে। বংশপরম্পরায় পাওয়া শাস্ত্রজ্ঞান ও বৈদিক মন্ত্রোচ্চারণে প্রতিটি পূজা সম্পন্ন করি সঠিক বিধি মেনে।','I belong to the Barendra (Varendra) sect of Kulin Brahmins — a lineage rooted in West Bengal and Bangladesh. With scriptural knowledge passed down through generations, I perform every puja with correct rites and Vedic chanting.','मैं बारेंद्र (वरेंद्र) श्रेणी के कुलीन ब्राह्मण वंश से हूँ — जिसकी जड़ें पश्चिम बंगाल और बांग्लादेश में हैं। पीढ़ियों से प्राप्त शास्त्रज्ञान और वैदिक मंत्रोच्चार से हर पूजा सही विधि से संपन्न करता हूँ।'],
  about_p2:['সোদপুর, পানিহাটি সহ কলকাতা ও উত্তর ২৪ পরগনায় বিবাহ, অন্নপ্রাশন, শ্রাদ্ধ, গৃহপ্রবেশ এবং সব ধরনের পূজা-পার্বণে পৌরোহিত্য করি।','I serve Sodepur, Panihati, Kolkata and North 24 Parganas for weddings, Annaprasana, Shraddha, Griha Pravesh and all kinds of pujas and festivals.','सोदपुर, पानीहाटी, कोलकाता और उत्तर 24 परगना में विवाह, अन्नप्राशन, श्राद्ध, गृह प्रवेश और सभी पूजा-पर्वों में पौरोहित्य करता हूँ।'],
  about_li1:['বারেন্দ্র কুলীন ব্রাহ্মণ পরম্পরা','Barendra Kulin Brahmin lineage','बारेंद्र कुलीन ब्राह्मण परंपरा'],
  about_li2:['শুদ্ধ বৈদিক মন্ত্রোচ্চারণ','Pure Vedic mantra recitation','शुद्ध वैदिक मंत्रोच्चार'],
  about_li3:['দুই বাংলার রীতিনীতিতে অভিজ্ঞ','Versed in customs of both Bengals','दोनों बंगाल की रीतियों में अनुभवी'],
  about_li4:['পঞ্জিকা মেনে শুভ মুহূর্ত','Muhurta as per the Panjika','पंचांग अनुसार शुभ मुहूर्त'],
  exp_label:['বছরের অভিজ্ঞতা','Years Experience','वर्षों का अनुभव'],
  stat1:['বছরের অভিজ্ঞতা','Years Experience','वर्ष अनुभव'],
  stat2:['পূজা ও সংস্কার','Pujas & Rituals','पूजा व संस्कार'],
  stat3:['শাস্ত্রসম্মত','Shastra Based','शास्त्रसम्मत'],

  svc_tag:['পূজা ও সেবা','Our Services','हमारी सेवाएं'],
  svc_title:['সব ধরনের <span>পূজা ও সংস্কার</span>','All <span>Pujas & Sacraments</span>','सभी <span>पूजा व संस्कार</span>'],
  svc_text:['জন্ম থেকে শ্রাদ্ধ — জীবনের প্রতিটি শুভ মুহূর্তে শাস্ত্রমতে পৌরোহিত্য।','From birth to Shraddha — priestly services for every sacred moment of life.','जन्म से श्राद्ध तक — जीवन के हर शुभ क्षण में शास्त्रानुसार पौरोहित्य।'],
  svc_book:['বুক করুন','Book Now','बुक करें'],

  steps_tag:['সহজ বুকিং','Easy Booking','आसान बुकिंग'],
  steps_title:['মাত্র <span>৩টি ধাপে</span> পূজা বুক করুন','Book a Puja in Just <span>3 Steps</span>','सिर्फ <span>3 चरणों</span> में पूजा बुक करें'],
  step1_t:['যোগাযোগ করুন','Contact Us','संपर्क करें'],
  step1_d:['ফোন, হোয়াটসঅ্যাপ বা নিচের ফর্মে পূজার ধরন ও তারিখ জানান।','Tell us the puja and date by phone, WhatsApp or the form below.','फोन, व्हाट्सऐप या नीचे दिए फॉर्म से पूजा व तारीख बताएं।'],
  step2_t:['মুহূর্ত ও ফর্দ','Muhurta & List','मुहूर्त व सूची'],
  step2_d:['শুভ মুহূর্ত নিশ্চিত করে পূজার সম্পূর্ণ ফর্দ জেনে নিন।','Confirm the auspicious time and receive the full samagri list.','शुभ मुहूर्त तय करें और पूजा सामग्री की पूरी सूची पाएं।'],
  step3_t:['পূজা সম্পন্ন','Puja Performed','पूजा संपन्न'],
  step3_d:['নির্দিষ্ট দিনে সময়মতো পৌঁছে শাস্ত্রমতে পূজা সম্পন্ন।','We arrive on time and perform the puja as per the shastras.','निर्धारित दिन समय पर पहुंचकर शास्त्रानुसार पूजा।'],

  gal_tag:['ফটো গ্যালারি','Photo Gallery','फोटो गैलरी'],
  gal_title:['পূজা ও অনুষ্ঠানের <span>মুহূর্ত</span>','Moments of <span>Devotion</span>','पूजा और अनुष्ठान के <span>पल</span>'],
  gal_text:['বিভিন্ন পূজা ও সংস্কারের কিছু স্মরণীয় মুহূর্ত।','A glimpse of memorable moments from pujas and ceremonies.','विभिन्न पूजा और संस्कारों के कुछ यादगार पल।'],
  load_more:['আরও দেখুন','Load More','और देखें'],
  no_more:['সব ছবি দেখানো হয়েছে','All photos shown','सभी फोटो दिखाए गए'],

  faq_tag:['প্রশ্নোত্তর','FAQ','प्रश्नोत्तर'],
  faq_title:['সাধারণ <span>জিজ্ঞাসা</span>','Frequently Asked <span>Questions</span>','अक्सर पूछे जाने वाले <span>प्रश्न</span>'],
  faq_text:['পূজা ও বুকিং সম্পর্কে আপনার মনে আসা প্রশ্নের উত্তর।','Answers to common questions about pujas and booking.','पूजा और बुकिंग से जुड़े आम सवालों के जवाब।'],
  faq_side_t:['আরও কিছু জানতে চান?','Have more questions?','और कुछ जानना है?'],
  faq_side_d:['যেকোনো প্রশ্নের জন্য সরাসরি ফোন বা হোয়াটসঅ্যাপ করুন।','Call or WhatsApp directly for any query.','किसी भी प्रश्न के लिए सीधे फोन या व्हाट्सऐप करें।'],

  contact_tag:['যোগাযোগ','Contact','संपर्क'],
  contact_title:['পূজা বুকিং ও <span>জিজ্ঞাসা</span>','Booking & <span>Enquiry</span>','पूजा बुकिंग व <span>पूछताछ</span>'],
  contact_text:['ফর্ম পূরণ করুন — আপনার বার্তা সরাসরি হোয়াটসঅ্যাপে পৌঁছে যাবে।','Fill the form — your message goes straight to WhatsApp.','फॉर्म भरें — आपका संदेश सीधे व्हाट्सऐप पर पहुंचेगा।'],
  ci_phone:['ফোন করুন','Call Us','कॉल करें'],
  ci_wa:['হোয়াটসঅ্যাপ','WhatsApp','व्हाट्सऐप'],
  ci_addr:['ঠিকানা','Address','पता'],
  ci_landmark:['ল্যান্ডমার্ক:','Landmark:','लैंडमार्क:'],
  addr_full:['সোদপুর ঘোলা পূর্বাঞ্চল ব্লক - বি, পানিহাটি, উত্তর ২৪ পরগনা, কলকাতা ৭০০১১১, পশ্চিমবঙ্গ','Sodepur Ghola Purbanchal Block - B, Panihati, North 24 Parganas, Kolkata 700111, West Bengal','सोदपुर घोला पूर्वांचल ब्लॉक - बी, पानीहाटी, उत्तर 24 परगना, कोलकाता 700111, पश्चिम बंगाल'],
  landmark:['পূর্বাঞ্চল ব্লক - বি শিব মন্দির','Purbanchal Block - B Shib Mandir','पूर्वांचल ब्लॉक - बी शिव मंदिर'],
  map_btn:['গুগল ম্যাপে দেখুন','Open in Google Maps','गूगल मैप में देखें'],

  form_title:['বুকিং / জিজ্ঞাসা ফর্ম','Booking / Enquiry Form','बुकिंग / पूछताछ फॉर्म'],
  form_sub:['৪টি সহজ ধাপে তথ্য দিন','Complete 4 simple steps','4 आसान चरणों में जानकारी दें'],
  f_step1:['ধরন','Type','प्रकार'],
  f_step2:['আপনার তথ্য','Details','विवरण'],
  f_step3:['পূজা','Puja','पूजा'],
  f_step4:['পাঠান','Send','भेजें'],
  f_q_type:['আপনি কী করতে চান?','What would you like to do?','आप क्या करना चाहते हैं?'],
  f_booking:['পূজা বুকিং','Puja Booking','पूजा बुकिंग'],
  f_booking_d:['তারিখ ও সময় বেছে পূজা বুক করুন','Pick a date & time to book','तारीख व समय चुनकर बुक करें'],
  f_general:['সাধারণ জিজ্ঞাসা','General Enquiry','सामान्य पूछताछ'],
  f_general_d:['দক্ষিণা, ফর্দ বা অন্য প্রশ্ন','Dakshina, samagri or other questions','दक्षिणा, सामग्री या अन्य प्रश्न'],
  f_name:['আপনার নাম','Your Name','आपका नाम'],
  f_phone:['ফোন নম্বর','Phone Number','फोन नंबर'],
  f_email:['ইমেইল (ঐচ্ছিক)','Email (optional)','ईमेल (वैकल्पिक)'],
  f_address:['ঠিকানা / পূজার স্থান','Address / Puja Venue','पता / पूजा स्थल'],
  f_service:['পূজা / সেবা নির্বাচন করুন','Select Puja / Service','पूजा / सेवा चुनें'],
  f_select:['— নির্বাচন করুন —','— Select —','— चुनें —'],
  f_other:['অন্যান্য','Other','अन्य'],
  f_date:['পূজার তারিখ','Puja Date','पूजा की तारीख'],
  f_time:['পছন্দের সময়','Preferred Time','पसंदीदा समय'],
  f_exact_time:['নির্দিষ্ট সময় / লগ্ন (ঐচ্ছিক)','Exact time / Lagna (optional)','सटीक समय / लग्न (वैकल्पिक)'],
  f_message:['বার্তা','Message','संदेश'],
  f_prev:['পেছনে','Back','पीछे'],
  f_next:['পরবর্তী','Next','आगे'],
  f_send:['হোয়াটসঅ্যাপে পাঠান','Send on WhatsApp','व्हाट्सऐप पर भेजें'],
  f_review_title:['আপনার তথ্য যাচাই করুন','Review your details','अपनी जानकारी जांचें'],
  f_wa_note:['"হোয়াটসঅ্যাপে পাঠান" চাপলে হোয়াটসঅ্যাপ খুলবে এবং বার্তা তৈরি থাকবে — শুধু Send চাপুন।','Tapping "Send on WhatsApp" opens WhatsApp with your message ready — just press Send.','"व्हाट्सऐप पर भेजें" दबाते ही व्हाट्सऐप खुलेगा और संदेश तैयार होगा — बस Send दबाएं।'],
  ph_name:['যেমন: রাহুল চট্টোপাধ্যায়','e.g. Rahul Chatterjee','जैसे: राहुल चटर्जी'],
  ph_address:['বাড়ি / ফ্ল্যাট নং, এলাকা, শহর, পিন','House / flat no., area, city, PIN','मकान / फ्लैट नं., क्षेत्र, शहर, पिन'],
  ph_message:['আপনার প্রশ্ন বা বিশেষ নির্দেশ লিখুন…','Write your question or special instructions…','अपना प्रश्न या विशेष निर्देश लिखें…'],
  err_type:['অনুগ্রহ করে একটি বিকল্প বেছে নিন','Please choose an option','कृपया एक विकल्प चुनें'],
  err_required:['এই ঘরটি পূরণ করা আবশ্যক','This field is required','यह फ़ील्ड आवश्यक है'],
  err_phone:['সঠিক ১০ সংখ্যার মোবাইল নম্বর দিন','Enter a valid 10-digit mobile number','सही 10 अंकों का मोबाइल नंबर दें'],
  err_email:['সঠিক ইমেইল দিন','Enter a valid email','सही ईमेल दें'],
  err_service:['একটি পূজা নির্বাচন করুন','Please select a puja','कृपया एक पूजा चुनें'],
  err_date:['একটি তারিখ বেছে নিন','Please pick a date','कृपया तारीख चुनें'],
  err_time:['একটি সময় বেছে নিন','Please pick a time','कृपया समय चुनें'],
  r_type:['ধরন','Type','प्रकार'], r_name:['নাম','Name','नाम'], r_phone:['ফোন','Phone','फोन'], r_email:['ইমেইল','Email','ईमेल'],
  r_address:['ঠিকানা','Address','पता'], r_service:['পূজা','Puja','पूजा'], r_date:['তারিখ','Date','तारीख'], r_time:['সময়','Time','समय'], r_msg:['বার্তা','Message','संदेश'],
  wa_head_booking:['🙏 *নতুন পূজা বুকিং*','🙏 *New Puja Booking*','🙏 *नई पूजा बुकिंग*'],
  wa_head_general:['🙏 *সাধারণ জিজ্ঞাসা*','🙏 *General Enquiry*','🙏 *सामान्य पूछताछ*'],
  wa_foot:['(ওয়েবসাইট থেকে পাঠানো)','(Sent from website)','(वेबसाइट से भेजा गया)'],
  slots:[
    ['ভোর (৫টা–৮টা)','সকাল (৮টা–১২টা)','দুপুর (১২টা–৪টা)','বিকেল (৪টা–৭টা)','সন্ধ্যা (৭টা–১০টা)','রাত (১০টার পর)'],
    ['Early Morning (5–8 AM)','Morning (8–12 PM)','Afternoon (12–4 PM)','Evening (4–7 PM)','Night (7–10 PM)','Late Night (after 10 PM)'],
    ['भोर (5–8 बजे)','सुबह (8–12 बजे)','दोपहर (12–4 बजे)','शाम (4–7 बजे)','रात (7–10 बजे)','देर रात (10 के बाद)']
  ],

  cta_title:['শুভ কাজের জন্য আজই যোগাযোগ করুন','Plan your sacred ceremony today','शुभ कार्य के लिए आज ही संपर्क करें'],
  cta_text:['বিশেষ তিথিতে চাহিদা বেশি — আগে থেকে তারিখ নিশ্চিত করুন।','Dates fill fast on auspicious days — confirm yours early.','विशेष तिथियों पर मांग अधिक — पहले से तारीख तय करें।'],
  ft_about:['৩১+ বছরের অভিজ্ঞ বারেন্দ্র কুলীন ব্রাহ্মণ পুরোহিত। বিবাহ, অন্নপ্রাশন, শ্রাদ্ধ সহ সব পূজা ও সংস্কার শাস্ত্রমতে ভক্তি ও নিষ্ঠায় সম্পন্ন করা হয়।','Barendra Kulin Brahmin priest with 31+ years of experience. Weddings, Annaprasana, Shraddha and all pujas performed as per the shastras with devotion.','31+ वर्षों के अनुभवी बारेंद्र कुलीन ब्राह्मण पुरोहित। विवाह, अन्नप्राशन, श्राद्ध सहित सभी पूजा शास्त्रानुसार भक्ति से संपन्न।'],
  ft_services:['আমাদের সেবা','Our Services','हमारी सेवाएं'],
  ft_links:['দ্রুত লিঙ্ক','Quick Links','त्वरित लिंक'],
  ft_contact:['যোগাযোগের তথ্য','Contact Info','संपर्क जानकारी'],
  ft_rights:['সর্বস্বত্ব সংরক্ষিত।','All rights reserved.','सर्वाधिकार सुरक्षित।'],
  doc_title:['পুরোহিত শ্রী সুদর্শন বাগচী | বাঙালি পুরোহিত, সোদপুর, কলকাতা','Purohit Sri Sudarsan Bagchi | Bengali Priest in Sodepur, Kolkata','पुरोहित श्री सुदर्शन बागची | बंगाली पुरोहित, सोदपुर, कोलकाता']
};

/* SERVICES: [image, icon, nameBn, nameEn, nameHi, descBn, descEn, descHi] */
const SERVICES = [
  ['Bengali_Hindu_wedding_DSCN1106_08.jpg','fa-ring','বাঙালি বিবাহ অনুষ্ঠান','Bengali Wedding Ceremony','बंगाली विवाह संस्कार','শাস্ত্রমতে সম্প্রদান, মালাবদল, সাতপাক ও যজ্ঞসহ সম্পূর্ণ বিবাহ।','Complete Vedic wedding with Sampradan, Mala Badal, Saat Paak and Yajna.','शास्त्रानुसार सम्प्रदान, माला बदल, सात फेरे व यज्ञ सहित पूर्ण विवाह।'],
  ['Maa_Manasa_Devi_idol_at_Tribeni,_West_Bengal,_India.jpg','fa-staff-snake','মনসা পূজা','Manasa Puja','मनसा पूजा','সর্পদেবী মা মনসার আরাধনা, পরিবারের সুরক্ষা ও মঙ্গল কামনায়।','Worship of the serpent goddess Maa Manasa for family protection.','परिवार की रक्षा हेतु नाग देवी माँ मनसा की आराधना।'],
  ['Mandal_is_being_decorated_for_pooja.jpg','fa-hands-praying','লোকনাথ পূজা','Loknath Puja','लोकनाथ पूजा','বাবা লোকনাথ ব্রহ্মচারীর পূজা — বিপদে রক্ষা ও আশীর্বাদ লাভে।','Puja of Baba Loknath Brahmachari for protection and blessings.','संकट से रक्षा व आशीर्वाद हेतु बाबा लोकनाथ ब्रह्मचारी की पूजा।'],
  ['Radha_Krishna_(Kolkata).JPG','fa-feather','গোপাল পূজা','Gopal Puja','गोपाल पूजा','বাল গোপালের সেবা ও পূজা — সংসারে আনন্দ ও শান্তির জন্য।','Worship of Bal Gopal for joy and harmony at home.','घर में सुख-शांति हेतु बाल गोपाल की सेवा व पूजा।'],
  ['Biswakarma.jpg','fa-gears','বিশ্বকর্মা পূজা','Biswakarma Puja','विश्वकर्मा पूजा','কারখানা, দোকান ও যন্ত্রপাতির মঙ্গলে দেবশিল্পীর আরাধনা।','For the prosperity of factories, shops, vehicles and machinery.','कारखाने, दुकान, वाहन व मशीनों की मंगलकामना हेतु।'],
  ['Bhoomi_Poojan.jpg','fa-house-chimney','বাস্তু পূজা ও হোম','Vastu Puja & Homa','वास्तु पूजा एवं हवन','গৃহপ্রবেশ, ভূমিপূজা ও বাস্তুদোষ নিবারণে হোম-যজ্ঞ।','Griha Pravesh, Bhoomi Puja and Homa to remove Vastu dosha.','गृह प्रवेश, भूमि पूजन व वास्तु दोष निवारण हेतु हवन।'],
  ['Puja,_a_ritual_prayer_ceremony_India.jpg','fa-om','নারায়ণ পূজা','Narayana Puja','नारायण पूजा','সত্যনারায়ণ ব্রত, পাঁচালী ও শিরনি — সুখ-সমৃদ্ধির জন্য।','Satyanarayan vrat, katha and shinni for happiness and prosperity.','सुख-समृद्धि हेतु सत्यनारायण व्रत, कथा व प्रसाद।'],
  ['Jagaddhatri_Idol_in_Kolkata.jpg','fa-crown','জগদ্ধাত্রী পূজা','Jagadhatri Puja','जगद्धात्री पूजा','শাস্ত্রীয় বিধিতে মা জগদ্ধাত্রীর তিন প্রহরের আরাধনা।','Traditional worship of Maa Jagadhatri as per scriptural rites.','शास्त्रीय विधि से माँ जगद्धात्री की आराधना।'],
  ['Kojagori_Lokkhi_Pujo.jpg','fa-coins','লক্ষ্মী পূজা','Laxmi Puja','लक्ष्मी पूजा','কোজাগরী ও বৃহস্পতিবারের লক্ষ্মী পূজা — ধন ও সৌভাগ্যের জন্য।','Kojagari and Thursday Lakshmi Puja for wealth and fortune.','धन व सौभाग्य हेतु कोजागरी व गुरुवार की लक्ष्मी पूजा।'],
  ['Bama_Kali.jpg','fa-moon','কালী পূজা','Kali Puja','काली पूजा','অমাবস্যার রাতে শাস্ত্রমতে মা শ্যামার আরাধনা।','Night-long worship of Maa Shyama on Amavasya as per tradition.','अमावस्या की रात शास्त्रानुसार माँ श्यामा की आराधना।'],
  ['A_river_and_decorated_Shiva_linga_pooja,_Hindu_rituals.jpg','fa-droplet','রুদ্রাভিষেক','Rudravishekam','रुद्राभिषेक','রুদ্র মন্ত্রে দুধ, মধু ও গঙ্গাজলে শিবলিঙ্গ অভিষেক।','Abhishek of Shiva lingam with milk, honey and Ganga jal with Rudra mantras.','रुद्र मंत्रों से दूध, शहद व गंगाजल द्वारा शिवलिंग अभिषेक।'],
  ['Kojagari_Lakshmi_Puja_-_Bengali_Brahman_Family_-_Howrah_20171005184752.jpg','fa-baby','অন্নপ্রাশন','Annaprasana Rice Ceremony','अन्नप्राशन संस्कार','শিশুর প্রথম অন্নগ্রহণের শুভ সংস্কার, দীর্ঘায়ু কামনায়।','The auspicious first-rice ceremony of your baby.','शिशु के प्रथम अन्न ग्रहण का शुभ संस्कार।'],
  ['2016_Durga_puja_Kolkata_38.jpg','fa-hand-sparkles','দুর্গা পূজা','Durga Puja','दुर्गा पूजा','বাড়ির ও বারোয়ারি দুর্গোৎসবের ষষ্ঠী থেকে দশমী সম্পূর্ণ পৌরোহিত্য।','Complete priestly services for home and community Durga Puja.','घरेलू व सार्वजनिक दुर्गोत्सव में षष्ठी से दशमी तक पौरोहित्य।'],
  ['Mala_Badal_-_Bengali_Hindu_Wedding_-_Howrah_2015-12-06_7697.JPG','fa-dove','শ্রাদ্ধ শান্তি','Shraddha Shanti','श्राद्ध शांति','পিতৃপুরুষের আত্মার শান্তি কামনায় শাস্ত্রীয় শ্রাদ্ধ ও নিয়মভঙ্গ।','Vedic Shraddha rites for the peace of departed souls.','पितरों की आत्मा की शांति हेतु शास्त्रीय श्राद्ध।'],
  ['Ganesha-Pooje.jpg','fa-store','লক্ষ্মী গণেশ পূজা','Laxmi Ganesh Puja','लक्ष्मी गणेश पूजा','নতুন ব্যবসা, হালখাতা ও দীপাবলিতে সিদ্ধি ও সমৃদ্ধির পূজা।','For new business, Halkhata and Diwali — success and prosperity.','नया व्यापार, हालखाता व दीपावली में सिद्धि-समृद्धि हेतु।'],
  ['Durga_Puja,_in_Kolkata,_1995.jpg','fa-book-open','চণ্ডীপাঠ','Chandi Path','चंडी पाठ','শ্রীশ্রী চণ্ডী পাঠ — অশুভ শক্তি নাশ ও মঙ্গল কামনায়।','Recitation of Sri Sri Chandi for protection and well-being.','अशुभ नाश व मंगल हेतु श्री श्री चंडी पाठ।'],
  ['Celebrating_traditional_holi_festival_in_Bangladesh_225.jpg','fa-palette','দোল পূর্ণিমা পূজা','Dol Purnima Puja','डोल पूर्णिमा पूजा','রাধাকৃষ্ণের দোলযাত্রা, আবির ও নারায়ণ পূজা।','Radha-Krishna Dol Yatra with abir and Narayana puja.','राधा-कृष्ण डोल यात्रा, अबीर व नारायण पूजा।'],
  ['Shiva_lingam_dalma_hills.jpg','fa-om','শিব পূজা','Shiva Puja','शिव पूजा','মহাশিবরাত্রি, শ্রাবণ ও নীলষষ্ঠীতে দেবাদিদেবের আরাধনা।','Worship of Lord Shiva on Shivaratri, Shravan and Nil Shashti.','महाशिवरात्रि, सावन व नील षष्ठी पर शिव आराधना।'],
  ['Durga,_Burdwan,_2011.JPG','fa-seedling','বাসন্তী পূজা','Basanti Puja','बासंती पूजा','চৈত্র মাসে বসন্তকালীন দেবী দুর্গার আরাধনা।','Spring-time worship of Goddess Durga in the month of Chaitra.','चैत्र मास में वासंती देवी दुर्गा की आराधना।']
];

/* FAQ: [qBn, qEn, qHi, aBn, aEn, aHi] */
const FAQS = [
  ['পুরোহিত বুক করব কীভাবে?','How do I book the Purohit?','पुरोहित कैसे बुक करें?',
   '98049 58080 নম্বরে সরাসরি ফোন বা হোয়াটসঅ্যাপ করুন, অথবা এই ওয়েবসাইটের বুকিং ফর্ম পূরণ করে "হোয়াটসঅ্যাপে পাঠান" বোতামে চাপুন। আপনার পছন্দের তারিখ ও সময় নিশ্চিত করে জানানো হবে।',
   'Call or WhatsApp 98049 58080 directly, or fill the booking form on this website and tap "Send on WhatsApp". Your preferred date and time will be confirmed.',
   '98049 58080 पर सीधे कॉल या व्हाट्सऐप करें, या इस वेबसाइट का बुकिंग फॉर्म भरकर "व्हाट्सऐप पर भेजें" दबाएं। आपकी पसंदीदा तारीख व समय की पुष्टि की जाएगी।'],
  ['আপনি কোন কোন এলাকায় পূজা করতে যান?','Which areas do you serve?','आप किन क्षेत्रों में पूजा करने जाते हैं?',
   'মূলত সোদপুর, পানিহাটি, আগরপাড়া, খড়দহ, বেলঘরিয়া সহ উত্তর ২৪ পরগনা ও সমগ্র কলকাতায়। দূরের স্থানের জন্য আগে থেকে যোগাযোগ করুন।',
   'Mainly Sodepur, Panihati, Agarpara, Khardah, Belgharia, North 24 Parganas and all of Kolkata. For distant locations, please contact in advance.',
   'मुख्य रूप से सोदपुर, पानीहाटी, आगरपाड़ा, खड़दह, बेलघरिया सहित उत्तर 24 परगना और पूरे कोलकाता में। दूर के स्थानों के लिए पहले संपर्क करें।'],
  ['পূজার সামগ্রী (ফর্দ) কি আপনি দেন?','Do you provide the puja samagri list (phord)?','क्या आप पूजा सामग्री सूची देते हैं?',
   'হ্যাঁ, বুকিং নিশ্চিত হলে পূজার সম্পূর্ণ ফর্দ (সামগ্রীর তালিকা) দেওয়া হয়। প্রয়োজনে সামগ্রী জোগাড়েও সাহায্য করা হয় — বিস্তারিত ফোনে জেনে নিন।',
   'Yes, once the booking is confirmed you receive the complete samagri list. Help with arranging items is also available — ask on call for details.',
   'हाँ, बुकिंग पक्की होने पर पूरी सामग्री सूची दी जाती है। आवश्यकता हो तो सामग्री जुटाने में भी मदद की जाती है — विवरण फोन पर जानें।'],
  ['কত দিন আগে বুকিং করা উচিত?','How far in advance should I book?','कितने दिन पहले बुकिंग करनी चाहिए?',
   'বিবাহ, দুর্গাপূজা, কালীপূজার মতো বড় অনুষ্ঠানের জন্য ১–৩ মাস আগে এবং ছোট পূজার জন্য অন্তত ৩–৭ দিন আগে বুকিং করা ভালো। বিশেষ তিথিতে চাহিদা বেশি থাকে।',
   'For big events like weddings, Durga Puja or Kali Puja, book 1–3 months ahead; for smaller pujas, at least 3–7 days ahead. Demand is high on special tithis.',
   'विवाह, दुर्गा पूजा, काली पूजा जैसे बड़े आयोजनों के लिए 1–3 महीने पहले और छोटी पूजा के लिए कम से कम 3–7 दिन पहले बुक करें। विशेष तिथियों पर मांग अधिक रहती है।'],
  ['শুভ দিন ও মুহূর্ত কি আপনি ঠিক করে দেন?','Do you fix the auspicious date and muhurta?','क्या आप शुभ दिन और मुहूर्त निकालते हैं?',
   'হ্যাঁ, বিশুদ্ধ পঞ্জিকা অনুযায়ী বিবাহ, অন্নপ্রাশন, গৃহপ্রবেশ ও অন্যান্য অনুষ্ঠানের শুভ দিন, লগ্ন ও মুহূর্ত নির্ধারণ করে দেওয়া হয়।',
   'Yes, auspicious dates, lagna and muhurta for weddings, Annaprasana, Griha Pravesh and other ceremonies are set as per the Bishuddha Panjika.',
   'हाँ, विशुद्ध पंचांग के अनुसार विवाह, अन्नप्राशन, गृह प्रवेश आदि के लिए शुभ दिन, लग्न और मुहूर्त निकाले जाते हैं।'],
  ['পূজা কোন রীতি মেনে করা হয়?','Which tradition are the rituals performed in?','पूजा किस परंपरा से की जाती है?',
   'বারেন্দ্র কুলীন ব্রাহ্মণ পরম্পরা এবং বাংলার শাস্ত্রীয় বিধি মেনে, শুদ্ধ বৈদিক ও পৌরাণিক মন্ত্রোচ্চারণে পূজা করা হয়। পরিবারের নিজস্ব কুলাচার থাকলে তাও মেনে চলা হয়।',
   'Following the Barendra Kulin Brahmin tradition and Bengali scriptural rites, with pure Vedic and Puranic mantras. Your family\'s own customs (kulachar) are respected too.',
   'बारेंद्र कुलीन ब्राह्मण परंपरा और बंगाल की शास्त्रीय विधि से, शुद्ध वैदिक व पौराणिक मंत्रों के साथ। परिवार के अपने कुलाचार का भी पालन किया जाता है।'],
  ['দক্ষিণা কত?','What is the dakshina?','दक्षिणा कितनी है?',
   'দক্ষিণা পূজার ধরন, সময়কাল ও আয়োজনের উপর নির্ভর করে। সঠিক তথ্যের জন্য ফোন বা হোয়াটসঅ্যাপে যোগাযোগ করুন।',
   'Dakshina depends on the type of puja, its duration and scale. Please call or WhatsApp for exact details.',
   'दक्षिणा पूजा के प्रकार, अवधि और आयोजन पर निर्भर करती है। सही जानकारी के लिए फोन या व्हाट्सऐप करें।'],
  ['বাড়ি, অফিস বা কারখানায় পূজা করা যায় কি?','Can puja be done at home, office or factory?','क्या घर, दफ्तर या कारखाने में पूजा हो सकती है?',
   'অবশ্যই। বাড়ি, ফ্ল্যাট, অফিস, দোকান, কারখানা, মন্দির বা বারোয়ারি প্যান্ডেল — যেকোনো স্থানে পূজা করা হয়।',
   'Absolutely. Pujas are performed at homes, flats, offices, shops, factories, temples or community pandals.',
   'बिल्कुल। घर, फ्लैट, दफ्तर, दुकान, कारखाना, मंदिर या सार्वजनिक पंडाल — कहीं भी पूजा की जाती है।'],
  ['বাঙালি বিবাহে কত সময় লাগে?','How long does a Bengali wedding take?','बंगाली विवाह में कितना समय लगता है?',
   'লগ্ন ও আচারের উপর নির্ভর করে সাধারণত ৩–৫ ঘণ্টা। গায়ে হলুদ, বৃদ্ধি (নান্দীমুখ) ও কুশণ্ডিকা আলাদা সময়ে হয়।',
   'Usually 3–5 hours depending on the lagna and rituals. Gaye Holud, Briddhi (Nandimukh) and Kushandika are held separately.',
   'लग्न और रस्मों के अनुसार आमतौर पर 3–5 घंटे। गाये होलुद, वृद्धि (नांदीमुख) और कुशंडिका अलग समय पर होते हैं।'],
  ['পুরোহিত আসার আগে কী প্রস্তুতি রাখব?','What should I prepare before the Purohit arrives?','पुरोहित के आने से पहले क्या तैयारी रखें?',
   'পূজার স্থান পরিষ্কার রাখুন, ফর্দ অনুযায়ী সামগ্রী, ফুল, ফল, গঙ্গাজল ও প্রদীপ প্রস্তুত রাখুন। যজমান স্নান সেরে উপবাসে (প্রয়োজনে) থাকবেন।',
   'Keep the puja space clean and have samagri, flowers, fruits, Ganga jal and lamps ready as per the list. The yajaman should bathe and fast if required.',
   'पूजा स्थल साफ रखें, सूची अनुसार सामग्री, फूल, फल, गंगाजल और दीपक तैयार रखें। यजमान स्नान करके (आवश्यक हो तो) उपवास रखें।'],
  ['মন্ত্রের অর্থ কি বুঝিয়ে বলা হয়?','Are the meanings of mantras explained?','क्या मंत्रों का अर्थ समझाया जाता है?',
   'হ্যাঁ, সংস্কৃত মন্ত্রোচ্চারণের পাশাপাশি প্রয়োজনে আচারের তাৎপর্য বাংলা ও হিন্দিতে সহজ করে বুঝিয়ে দেওয়া হয়।',
   'Yes, alongside Sanskrit chanting, the significance of rituals can be explained simply in Bengali and Hindi.',
   'हाँ, संस्कृत मंत्रोच्चार के साथ आवश्यकता होने पर रस्मों का महत्व बंगाली और हिंदी में सरलता से समझाया जाता है।'],
  ['বাংলাদেশের (পূর্ববঙ্গের) রীতিতে পূজা করেন কি?','Do you follow East Bengal (Bangladesh) customs?','क्या आप पूर्वी बंगाल (बांग्लादेश) की रीति से पूजा करते हैं?',
   'বারেন্দ্র ব্রাহ্মণ পরম্পরার শিকড় পশ্চিমবঙ্গ ও বাংলাদেশ — দুই বাংলাতেই। তাই পরিবারের রীতি অনুযায়ী পূজা সম্পন্ন করা হয়।',
   'The Barendra Brahmin lineage is rooted in both West Bengal and Bangladesh, so pujas are performed according to your family\'s customs.',
   'बारेंद्र ब्राह्मण परंपरा की जड़ें पश्चिम बंगाल और बांग्लादेश दोनों में हैं, इसलिए परिवार की रीति के अनुसार पूजा की जाती है।']
];

/* GALLERY images: [file, serviceIndexForCaption, layoutClass] */
const GALLERY = [
  ['Kolkata_Durga_puja_2016_40.jpg',12,'tall'],
  ['Bengali_Hindu_Wedding_Sindoor_Daan_and_Ghomta.jpg',0,''],
  ['Kojagori_Lokkhi_Pujo.jpg',8,''],
  ['Bengal_Kali_Puja.jpg',9,'tall'],
  ['Chadnatala_-_Bengali_Hindu_Wedding_-_Howrah_2015-12-06_7344.JPG',0,'wide'],
  ['Burima,_Krishnanagar.jpg',7,''],
  ['Maa_Manasa_Devi_idol_at_Tribeni,_West_Bengal,_India.jpg',1,''],
  ['2014_Kashi_Bose_Lane_Pandal_Durga_Puja_Kolkata.jpg',12,''],
  ['Biswakarma.jpg',4,'tall'],
  ['Durga_Puja_2018_Kolkata.jpg',12,''],
  ['Jagdharti_maa.jpg',7,''],
  ['108_Shiva_Temple,_Ambika-Kalna,_Bardhaman,_West_Bengal.jpg',17,'wide'],
  ['Bengali_Dipanwita_Lakshmi_Puja.jpg',8,'tall'],
  ['Biggest_Kali_Puja.jpg',9,''],
  ['Bengali_Hindu_wedding_DSCN1106_14.jpg',0,''],
  ['Clay_Shivling_prepared_for_Maha_Shivaratri_ritual_in_Central_India.jpg',17,''],
  ['Durga_Puja_Festival_-_Kolkata_October_2025.jpg',12,'tall'],
  ['Beautiful_alpona.jpg',8,'wide'],
  ['Kolkata_Durga_puja_2016_30.jpg',18,''],
  ['Diwali_Laxmi_devi_pooja.jpg',14,'']
];
const GAL_INITIAL = 8, GAL_STEP = 4;

/* =====================================================================
   HELPERS
   ===================================================================== */
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const LI = { bn: 0, en: 1, hi: 2 };
let lang = (document.documentElement.getAttribute('lang') || 'bn');
if (!(lang in LI)) lang = 'bn';
const t = k => (T[k] ? T[k][LI[lang]] : k);
const bnDigits = s => String(s).replace(/\d/g, d => '০১২৩৪৫৬৭৮৯'[d]);
const num = n => lang === 'bn' ? bnDigits(n) : String(n);
const store = { get(k){ try{return localStorage.getItem(k)}catch(e){return null} }, set(k,v){ try{localStorage.setItem(k,v)}catch(e){} } };

/* Mark broken images so a styled ॐ placeholder shows instead */
document.addEventListener('error', e => {
  if (e.target.tagName === 'IMG') {
    const w = e.target.closest('.img-wrap');
    if (w) w.classList.add('img-failed');
  }
}, true);

/* Static images */
$$('img[data-img]').forEach(img => {
  const key = img.dataset.img;
  img.src = wm(IMAGES[key], key.startsWith('hero') ? 1920 : 1000);
  if (!key.startsWith('hero1')) img.loading = 'lazy';
});

/* =====================================================================
   SERVICES (render once, text updated on language change)
   ===================================================================== */
const svcWrap = $('#servicesWrap');
SERVICES.forEach((s, i) => {
  const slide = document.createElement('div');
  slide.className = 'swiper-slide';
  slide.innerHTML = `
    <article class="svc-card" data-svc="${i}">
      <div class="svc-media">
        <div class="svc-img img-wrap">
          <img src="${wm(s[0], 700)}" alt="${s[3]}" loading="lazy">
          <span class="svc-num">${String(i + 1).padStart(2, '0')}</span>
        </div>
        <span class="svc-ic"><i class="fa-solid ${s[1]}"></i></span>
      </div>
      <div class="svc-body">
        <h3 class="svc-name"></h3>
        <p class="svc-desc"></p>
        <a href="#contact" class="svc-link" data-book-svc="${i}"><span class="svc-btn"></span> <i class="fa-solid fa-arrow-right-long"></i></a>
      </div>
    </article>`;
  svcWrap.appendChild(slide);
});
function updateServicesText() {
  $$('.svc-card').forEach(card => {
    const s = SERVICES[+card.dataset.svc];
    $('.svc-name', card).textContent = s[2 + LI[lang]];
    $('.svc-desc', card).textContent = s[5 + LI[lang]];
    $('.svc-btn', card).textContent = t('svc_book');
  });
  // Footer list
  $('#footerServices').innerHTML = SERVICES.map((s, i) =>
    `<li><a href="#contact" data-book-svc="${i}"><i class="fa-solid fa-chevron-right"></i> ${s[2 + LI[lang]]}</a></li>`).join('');
}

/* =====================================================================
   FAQ
   ===================================================================== */
function renderFAQ() {
  const openIdx = $$('.faq-item').findIndex(el => el.classList.contains('open'));
  $('#faqList').innerHTML = FAQS.map((f, i) => `
    <div class="faq-item">
      <button class="faq-q" aria-expanded="false">
        <span class="q-num">${String(i + 1).padStart(2, '0')}.</span>
        <span class="q-text">${f[LI[lang]]}</span>
        <span class="q-ic"><i class="fa-solid fa-plus"></i></span>
      </button>
      <div class="faq-a"><p>${f[3 + LI[lang]]}</p></div>
    </div>`).join('');
  const items = $$('.faq-item');
  items.forEach(item => {
    $('.faq-q', item).addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      items.forEach(o => { o.classList.remove('open'); $('.faq-a', o).style.maxHeight = null; $('.faq-q', o).setAttribute('aria-expanded', 'false'); });
      if (!isOpen) {
        item.classList.add('open');
        $('.faq-q', item).setAttribute('aria-expanded', 'true');
        const a = $('.faq-a', item); a.style.maxHeight = a.scrollHeight + 'px';
      }
    });
  });
  const target = items[openIdx >= 0 ? openIdx : 0];
  if (target) { target.classList.add('open'); const a = $('.faq-a', target); a.style.maxHeight = a.scrollHeight + 'px'; }
}

/* =====================================================================
   GALLERY + LIGHTBOX
   ===================================================================== */
let galShown = 0;
const galGrid = $('#galleryGrid');
function galCaption(i) { return SERVICES[GALLERY[i][1]][2 + LI[lang]]; }
function loadGallery(count) {
  const end = Math.min(galShown + count, GALLERY.length);
  for (let i = galShown; i < end; i++) {
    const g = GALLERY[i];
    const el = document.createElement('div');
    el.className = 'g-item img-wrap ' + g[2];
    el.dataset.idx = i;
    el.style.animationDelay = ((i - galShown) * 80) + 'ms';
    el.innerHTML = `<img src="${wm(g[0], 800)}" alt="" loading="lazy"><div class="g-cap"><span class="g-cap-t">${galCaption(i)}</span><i class="fa-solid fa-expand"></i></div>`;
    el.addEventListener('click', () => openLB(i));
    galGrid.appendChild(el);
  }
  galShown = end;
  updateLoadMore();
}
function updateLoadMore() {
  const b = $('#loadMore');
  if (galShown >= GALLERY.length) { b.disabled = true; b.style.opacity = .6; b.innerHTML = `<i class="fa-solid fa-check"></i> <span>${t('no_more')}</span>`; }
  else { b.innerHTML = `<i class="fa-solid fa-rotate"></i> <span>${t('load_more')}</span>`; }
}
$('#loadMore').addEventListener('click', () => loadGallery(GAL_STEP));
let lbIdx = 0;
const lb = $('#lightbox');
function openLB(i) { lbIdx = i; showLB(); lb.classList.add('open'); document.body.style.overflow = 'hidden'; }
function showLB() { $('#lbImg').src = wm(GALLERY[lbIdx][0], 1600); $('#lbCap').textContent = galCaption(lbIdx) + '  ·  ' + num(lbIdx + 1) + ' / ' + num(galShown); }
function closeLB() { lb.classList.remove('open'); document.body.style.overflow = ''; }
$('#lbClose').onclick = closeLB;
$('#lbPrev').onclick = e => { e.stopPropagation(); lbIdx = (lbIdx - 1 + galShown) % galShown; showLB(); };
$('#lbNext').onclick = e => { e.stopPropagation(); lbIdx = (lbIdx + 1) % galShown; showLB(); };
lb.addEventListener('click', e => { if (e.target === lb) closeLB(); });
document.addEventListener('keydown', e => {
  if (!lb.classList.contains('open')) return;
  if (e.key === 'Escape') closeLB();
  if (e.key === 'ArrowLeft') $('#lbPrev').click();
  if (e.key === 'ArrowRight') $('#lbNext').click();
});

/* =====================================================================
   MULTI-STEP FORM → WHATSAPP
   ===================================================================== */
const form = $('#enquiryForm');
const state = { step: 1, type: null, date: '', slot: -1 };
let fp = null;

function renderServiceSelect() {
  const sel = $('#fService'); const val = sel.value;
  sel.innerHTML = `<option value="">${t('f_select')}</option>` +
    SERVICES.map((s, i) => `<option value="${i}">${s[2 + LI[lang]]}</option>`).join('') +
    `<option value="other">${t('f_other')}</option>`;
  sel.value = val;
}
function renderSlots() {
  $('#slots').innerHTML = T.slots[LI[lang]].map((s, i) =>
    `<button type="button" class="slot ${state.slot === i ? 'active' : ''}" data-slot="${i}">${s}</button>`).join('');
  $$('.slot').forEach(b => b.addEventListener('click', () => {
    state.slot = +b.dataset.slot;
    $$('.slot').forEach(x => x.classList.toggle('active', x === b));
    $('#timeGroup').classList.remove('invalid');
  }));
}
function fmtDate(str) {
  if (!str) return '';
  const [y, m, d] = str.split('-').map(Number);
  const loc = { bn: 'bn-IN', en: 'en-IN', hi: 'hi-IN' }[lang];
  try { return new Date(y, m - 1, d).toLocaleDateString(loc, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }); }
  catch (e) { return str; }
}
function initCalendar() {
  if (typeof flatpickr === 'undefined') return;
  if (fp) fp.destroy();
  const locale = (lang !== 'en' && flatpickr.l10ns && flatpickr.l10ns[lang]) ? flatpickr.l10ns[lang] : 'default';
  fp = flatpickr('#fDate', {
    inline: true, minDate: 'today', dateFormat: 'Y-m-d', disableMobile: true,
    defaultDate: state.date || null, locale,
    appendTo: $('.cal-wrap'),
    onChange: (d, str) => { state.date = str; $('#pickedDate').textContent = fmtDate(str); $('#dateGroup').classList.remove('invalid'); }
  });
  $('#pickedDate').textContent = fmtDate(state.date);
}
function toggleTypeFields() {
  const booking = state.type === 'booking';
  $$('.only-booking').forEach(el => el.style.display = booking ? '' : 'none');
  $$('.req-booking').forEach(el => el.style.display = booking ? '' : 'none');
  $$('.req-general').forEach(el => el.style.display = booking ? 'none' : '');
}
function setInvalid(el, bad) { el.closest('.f-group').classList.toggle('invalid', bad); return !bad; }
function cleanPhone(v) { let p = v.replace(/[^\d]/g, ''); if (p.length === 12 && p.startsWith('91')) p = p.slice(2); if (p.length === 11 && p.startsWith('0')) p = p.slice(1); return p; }
function validate(step) {
  let ok = true;
  if (step === 1) {
    ok = !!state.type; $('#typeGroup').classList.toggle('invalid', !ok);
  }
  if (step === 2) {
    ok = setInvalid($('#fName'), $('#fName').value.trim().length < 2) && ok;
    ok = setInvalid($('#fPhone'), !/^[6-9]\d{9}$/.test(cleanPhone($('#fPhone').value))) && ok;
    const em = $('#fEmail').value.trim();
    ok = setInvalid($('#fEmail'), em !== '' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)) && ok;
    ok = setInvalid($('#fAddress'), state.type === 'booking' && $('#fAddress').value.trim().length < 4) && ok;
  }
  if (step === 3) {
    if (state.type === 'booking') {
      ok = setInvalid($('#fService'), !$('#fService').value) && ok;
      const dOk = !!state.date; $('#dateGroup').classList.toggle('invalid', !dOk); ok = dOk && ok;
      const tOk = state.slot >= 0 || !!$('#fExactTime').value; $('#timeGroup').classList.toggle('invalid', !tOk); ok = tOk && ok;
      setInvalid($('#fMessage'), false);
    } else {
      setInvalid($('#fService'), false);
      ok = setInvalid($('#fMessage'), $('#fMessage').value.trim().length < 3) && ok;
    }
  }
  if (!ok) {
    const firstBad = $('.f-step.active .invalid');
    if (firstBad) firstBad.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
  return ok;
}
function serviceName() {
  const v = $('#fService').value;
  if (v === '') return '';
  return v === 'other' ? t('f_other') : SERVICES[+v][2 + LI[lang]];
}
function timeText() {
  const parts = [];
  if (state.slot >= 0) parts.push(T.slots[LI[lang]][state.slot]);
  if ($('#fExactTime').value) parts.push($('#fExactTime').value);
  return parts.join(' · ');
}
function collect() {
  const rows = [[t('r_type'), state.type === 'booking' ? t('f_booking') : t('f_general')],
    [t('r_name'), $('#fName').value.trim()], [t('r_phone'), $('#fPhone').value.trim()]];
  if ($('#fEmail').value.trim()) rows.push([t('r_email'), $('#fEmail').value.trim()]);
  if ($('#fAddress').value.trim()) rows.push([t('r_address'), $('#fAddress').value.trim()]);
  if (serviceName()) rows.push([t('r_service'), serviceName()]);
  if (state.type === 'booking') { rows.push([t('r_date'), fmtDate(state.date)]); rows.push([t('r_time'), timeText()]); }
  if ($('#fMessage').value.trim()) rows.push([t('r_msg'), $('#fMessage').value.trim()]);
  return rows;
}
const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
function buildReview() {
  $('#reviewBox').innerHTML = collect().map(r => `<div class="review-row"><b>${r[0]}</b><span>${esc(r[1])}</span></div>`).join('');
}
function goStep(n) {
  state.step = n;
  $$('.f-step').forEach(s => s.classList.toggle('active', +s.dataset.step === n));
  $$('.st').forEach(s => { const k = +s.dataset.st; s.classList.toggle('active', k === n); s.classList.toggle('done', k < n); });
  $('#stepFill').style.width = ((n - 1) / 3 * 84) + '%';
  $('#prevBtn').style.display = n > 1 ? '' : 'none';
  $('#nextBtn').style.display = n < 4 ? '' : 'none';
  $('#sendBtn').style.display = n === 4 ? '' : 'none';
  if (n === 3) { toggleTypeFields(); if (state.type === 'booking' && !fp) initCalendar(); }
  if (n === 4) buildReview();
}
$$('input[name="etype"]').forEach(r => r.addEventListener('change', () => {
  state.type = r.value; $('#typeGroup').classList.remove('invalid'); toggleTypeFields();
  setTimeout(() => { if (state.step === 1) goStep(2); }, 350);
}));
$('#nextBtn').addEventListener('click', () => { if (validate(state.step)) goStep(state.step + 1); });
$('#prevBtn').addEventListener('click', () => goStep(state.step - 1));
$$('.f-control').forEach(el => el.addEventListener('input', () => el.closest('.f-group').classList.remove('invalid')));
$('#fExactTime').addEventListener('input', () => $('#timeGroup').classList.remove('invalid'));
form.addEventListener('submit', e => {
  e.preventDefault();
  if (!validate(2) || !validate(3)) return;
  const head = state.type === 'booking' ? t('wa_head_booking') : t('wa_head_general');
  const body = collect().slice(1).map(r => `*${r[0]}:* ${r[1]}`).join('\n');
  const msg = `${head}\n\n${body}\n\n${t('wa_foot')}`;
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
  const win = window.open(url, '_blank');
  if (!win) window.location.href = url;
});

/* Book buttons: preselect booking + service, jump to form */
document.addEventListener('click', e => {
  const svcBtn = e.target.closest('[data-book-svc]');
  const bookBtn = e.target.closest('[data-book]');
  if (!svcBtn && !bookBtn) return;
  const radio = $('input[name="etype"][value="booking"]');
  radio.checked = true; state.type = 'booking'; toggleTypeFields();
  if (svcBtn) $('#fService').value = svcBtn.dataset.bookSvc;
  if (state.step === 1) goStep(2);
  closeMenu();
});

/* =====================================================================
   LANGUAGE
   ===================================================================== */
function applyLang(l) {
  lang = l; store.set('purohit-lang', l);
  document.documentElement.lang = l;
  document.title = t('doc_title');
  $$('[data-i18n]').forEach(el => { const v = t(el.dataset.i18n); if (typeof v === 'string') el.innerHTML = v; });
  $$('[data-i18n-ph]').forEach(el => el.placeholder = t(el.dataset.i18nPh));
  $('#langLabel').textContent = { bn: 'বাংলা', en: 'English', hi: 'हिन्दी' }[l];
  $$('.lang-menu button').forEach(b => b.classList.toggle('active', b.dataset.lang === l));
  $('#expNum').textContent = num(31) + '+';
  updateServicesText();
  renderFAQ();
  renderServiceSelect();
  renderSlots();
  if (fp) initCalendar();
  $$('.g-item').forEach(el => { $('.g-cap-t', el).textContent = galCaption(+el.dataset.idx); });
  updateLoadMore();
  $$('.counter').forEach(c => { if (c.dataset.done) c.textContent = num(c.dataset.target) + c.dataset.suffix; });
  if (state.step === 4) buildReview();
  if ($('#pickedDate')) $('#pickedDate').textContent = fmtDate(state.date);
}
const langSwitch = $('#langSwitch');
$('#langBtn').addEventListener('click', e => { e.stopPropagation(); langSwitch.classList.toggle('open'); });
$$('.lang-menu button').forEach(b => b.addEventListener('click', () => { applyLang(b.dataset.lang); langSwitch.classList.remove('open'); }));
document.addEventListener('click', e => { if (!langSwitch.contains(e.target)) langSwitch.classList.remove('open'); });

/* =====================================================================
   THEME
   ===================================================================== */
function setThemeIcon() {
  const dark = document.documentElement.getAttribute('data-theme') === 'dark';
  $('#themeToggle').innerHTML = dark ? '<i class="fa-solid fa-sun"></i>' : '<i class="fa-solid fa-moon"></i>';
}
$('#themeToggle').addEventListener('click', () => {
  const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next); store.set('purohit-theme', next); setThemeIcon();
});
setThemeIcon();

/* =====================================================================
   MOBILE MENU
   ===================================================================== */
const mNav = $('#mobileNav'), ov = $('#overlay');
function openMenu() { mNav.classList.add('open'); ov.classList.add('show'); document.body.style.overflow = 'hidden'; }
function closeMenu() { mNav.classList.remove('open'); ov.classList.remove('show'); if (!lb.classList.contains('open')) document.body.style.overflow = ''; }
$('#menuToggle').addEventListener('click', openMenu);
$('#menuClose').addEventListener('click', closeMenu);
ov.addEventListener('click', closeMenu);
$$('.mobile-nav a').forEach(a => a.addEventListener('click', closeMenu));

/* =====================================================================
   SCROLL: sticky header, active nav, back to top
   ===================================================================== */
const header = $('#header'), toTop = $('#toTop'), ring = $('#toTop circle');
window.addEventListener('scroll', () => {
  const y = window.scrollY;
  header.classList.toggle('scrolled', y > 40);
  toTop.classList.toggle('show', y > 500);
  const max = document.documentElement.scrollHeight - innerHeight;
  ring.style.strokeDashoffset = 157 - (157 * (max > 0 ? y / max : 0));
}, { passive: true });
toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
const sections = $$('main section[id]');
const navObs = new IntersectionObserver(entries => {
  entries.forEach(en => {
    if (en.isIntersecting) {
      const id = en.target.id === 'process' ? 'services' : en.target.id;
      $$('.nav a, .mobile-nav ul a').forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + id));
    }
  });
}, { rootMargin: '-45% 0px -50% 0px' });
sections.forEach(s => navObs.observe(s));

/* Counters */
const cObs = new IntersectionObserver(entries => {
  entries.forEach(en => {
    if (!en.isIntersecting) return;
    const el = en.target, target = +el.dataset.target, suf = el.dataset.suffix || '';
    const dur = 1800, start = performance.now();
    const tick = now => {
      const p = Math.min((now - start) / dur, 1), eased = 1 - Math.pow(1 - p, 3);
      el.textContent = num(Math.round(target * eased)) + suf;
      if (p < 1) requestAnimationFrame(tick); else el.dataset.done = '1';
    };
    requestAnimationFrame(tick); cObs.unobserve(el);
  });
}, { threshold: .6 });
$$('.counter').forEach(c => cObs.observe(c));

/* =====================================================================
   INIT
   ===================================================================== */
$('#year').textContent = new Date().getFullYear();
applyLang(lang);
loadGallery(GAL_INITIAL);
goStep(1);

window.addEventListener('load', () => $('#preloader').classList.add('hide'));
setTimeout(() => $('#preloader').classList.add('hide'), 2500);

if (typeof Swiper !== 'undefined') {
  // HERO
  const heroTotal = document.querySelectorAll('.hero-swiper .swiper-slide').length;
  $('#heroTotal').textContent = String(heroTotal).padStart(2, '0');
  new Swiper('.hero-swiper', {
    loop: true, speed: 1300, grabCursor: true,
    effect: 'creative',
    creativeEffect: {
      prev: { shadow: true, translate: ['-25%', 0, -400], opacity: 0.4 },
      next: { translate: ['100%', 0, 0] }
    },
    autoplay: { delay: 6000, disableOnInteraction: false },
    pagination: { el: '.hero-pagination', clickable: true },
    navigation: { nextEl: '.hero-next', prevEl: '.hero-prev' },
    keyboard: { enabled: true },
    on: { slideChange(sw) { $('#heroCur').textContent = String(sw.realIndex + 1).padStart(2, '0'); } }
  });
  // SERVICES – 5-6 in view, auto scroll 1 by 1, pause on hover, arrows
  new Swiper('.services-swiper', {
    loop: true, speed: 700, slidesPerView: 1.25, slidesPerGroup: 1, spaceBetween: 16, grabCursor: true,
    autoplay: { delay: 2200, disableOnInteraction: false, pauseOnMouseEnter: true },
    navigation: { nextEl: '.svc-next', prevEl: '.svc-prev' },
    pagination: { el: '.svc-progress', type: 'progressbar' },
    breakpoints: {
      480: { slidesPerView: 2, spaceBetween: 16 },
      768: { slidesPerView: 3, spaceBetween: 20 },
      1024: { slidesPerView: 4, spaceBetween: 22 },
      1280: { slidesPerView: 5, spaceBetween: 22 },
      1600: { slidesPerView: 6, spaceBetween: 24 }
    }
  });
}
if (typeof AOS !== 'undefined') AOS.init({ duration: 850, once: true, offset: 60, easing: 'ease-out-cubic' });
