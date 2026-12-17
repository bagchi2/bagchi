
/* =====================================================================
   CONFIG — edit these to change phone number and images
   ===================================================================== */
const WHATSAPP_NUMBER = '919804958080';

/* Image helper: Wikimedia Commons file → hotlinkable thumbnail URL.
   To use your own photos, replace any value below with a full image URL (https://...). */
const wm = (file, w = 1000) => file.startsWith('http') ? file :
  'https://commons.wikimedia.org/wiki/Special:FilePath/' + encodeURIComponent(file) + '?width=' + w;

const IMAGES = {"hero1":"Kolkata_Durga_puja_2016_13.jpg","hero2":"Mala_Badal_-_Bengali_Hindu_Wedding_-_Howrah_2015-12-06_7716.JPG","hero3":"Bengal_Kali_Puja.jpg","hero4":"Burima,_Krishnanagar.jpg","about1":"Puja,_a_ritual_prayer_ceremony_India.jpg","about2":"Kojagori_Lokkhi_Pujo.jpg","faq":"Durga_Puja_image.jpg"};
const T = {"top_wa":["হোয়াটসঅ্যাপ","WhatsApp","व्हाट्सऐप"],"top_addr":["সোদপুর ঘোলা পূর্বাঞ্চল ব্লক-বি, পানিহাটি, কলকাতা ৭০০১১১","Sodepur Ghola Purbanchal Block-B, Panihati, Kolkata 700111","सोदपुर घोला पूर्वांचल ब्लॉक-बी, पानीहाटी, कोलकाता 700111"],"top_review":["গুগলে আমাদের দেখুন","Find us on Google","गूगल पर देखें"],"brand_name":["পুরোহিত শ্রী সুদর্শন বাগচী","Purohit Sri Sudarsan Bagchi","पुरोहित श्री सुदर्शन बागची"],"brand_sub":["বাঙালি পুরোহিত · ৩১+ বছরের অভিজ্ঞতা","Bengali Priest · 31+ Years Experience","बंगाली पुरोहित · 31+ वर्षों का अनुभव"],"nav_home":["হোম","Home","होम"],"nav_about":["পরিচিতি","About","परिचय"],"nav_services":["পূজা ও সেবা","Services","पूजा सेवाएं"],"nav_gallery":["গ্যালারি","Gallery","गैलरी"],"nav_faq":["প্রশ্নোত্তর","FAQ","प्रश्नोत्तर"],"nav_contact":["যোগাযোগ","Contact","संपर्क"],"book_now":["বুক করুন","Book Now","बुक करें"],"h1_tag":["৩১+ বছরের অভিজ্ঞতা","31+ Years of Experience","31+ वर्षों का अनुभव"],"h1_title":["শাস্ত্রসম্মত পূজা, <span>ভক্তি ও নিষ্ঠায়<\/span>","Vedic Rituals, Performed with <span>Devotion<\/span>","शास्त्रसम्मत पूजा, <span>भक्ति और निष्ठा से<\/span>"],"h1_text":["বারেন্দ্র কুলীন ব্রাহ্মণ পুরোহিত শ্রী সুদর্শন বাগচী — দুর্গাপূজা থেকে গৃহপ্রবেশ, প্রতিটি অনুষ্ঠান বৈদিক রীতিতে সম্পন্ন।","Barendra Kulin Brahmin priest Sri Sudarsan Bagchi — from Durga Puja to Griha Pravesh, every ceremony performed in true Vedic tradition.","बारेंद्र कुलीन ब्राह्मण पुरोहित श्री सुदर्शन बागची — दुर्गा पूजा से गृह प्रवेश तक, हर अनुष्ठान वैदिक रीति से।"],"h2_tag":["বাঙালি বিবাহ","Bengali Wedding","बंगाली विवाह"],"h2_title":["শুভ বিবাহের প্রতিটি আচার <span>নিখুঁত শাস্ত্রমতে<\/span>","Every Wedding Ritual, <span>Perfectly Performed<\/span>","शुभ विवाह की हर रस्म <span>शास्त्र अनुसार<\/span>"],"h2_text":["আশীর্বাদ, গায়ে হলুদ, সম্প্রদান, মালাবদল, সাতপাক ও সিঁদুরদান — ঐতিহ্য মেনে সম্পূর্ণ বিবাহ অনুষ্ঠান।","Ashirbad, Gaye Holud, Sampradan, Mala Badal, Saat Paak and Sindoor Daan — the complete traditional ceremony.","आशीर्वाद, गाये होलुद, सम्प्रदान, माला बदल, सात फेरे और सिंदूर दान — परंपरा अनुसार संपूर्ण विवाह।"],"h3_tag":["সব পূজা-পার্বণ","All Pujas & Festivals","सभी पूजा-पर्व"],"h3_title":["লক্ষ্মী, কালী, দুর্গা — <span>সব পূজায় পাশে<\/span>","Lakshmi, Kali, Durga — <span>For Every Puja<\/span>","लक्ष्मी, काली, दुर्गा — <span>हर पूजा में साथ<\/span>"],"h3_text":["বাড়ি, অফিস, দোকান বা বারোয়ারি — যেকোনো পূজার জন্য অভিজ্ঞ ও নিষ্ঠাবান পুরোহিত।","Home, office, shop or community pandal — an experienced and devoted priest for every puja.","घर, दफ्तर, दुकान या सार्वजनिक पंडाल — हर पूजा के लिए अनुभवी पुरोहित।"],"h4_tag":["গৃহপ্রবেশ ও হোম","Griha Pravesh & Homa","गृह प्रवेश व हवन"],"h4_title":["নতুন গৃহে <span>মঙ্গল ও শান্তি<\/span>","Blessings & Peace <span>for Your New Home<\/span>","नए घर में <span>मंगल और शांति<\/span>"],"h4_text":["বাস্তু পূজা, হোম-যজ্ঞ ও শান্তি স্বস্ত্যয়ন — প্রতিটি নতুন শুরুর শুভ সূচনা।","Vastu Puja, Homa-Yajna and Shanti Swastyayan — an auspicious beginning for every new start.","वास्तु पूजा, हवन-यज्ञ और शांति स्वस्त्ययन — हर नई शुरुआत का शुभारंभ।"],"hero_btn1":["পূজা বুক করুন","Book a Puja","पूजा बुक करें"],"hero_btn2":["হোয়াটসঅ্যাপ করুন","Chat on WhatsApp","व्हाट्सऐप करें"],"hero_btn3":["সব সেবা দেখুন","View Services","सभी सेवाएं"],"feat1_t":["বৈদিক মন্ত্রোচ্চারণ","Pure Vedic Chanting","वैदिक मंत्रोच्चार"],"feat1_d":["শুদ্ধ উচ্চারণে শাস্ত্রীয় মন্ত্রপাঠ","Authentic Sanskrit mantras, correctly recited","शुद्ध उच्चारण में शास्त्रीय मंत्र"],"feat2_t":["শুভ মুহূর্ত নির্ধারণ","Auspicious Muhurta","शुभ मुहूर्त निर्धारण"],"feat2_d":["পঞ্জিকা মেনে তিথি ও লগ্ন","Tithi & lagna as per the Panjika","पंचांग अनुसार तिथि व लग्न"],"feat3_t":["পূজার ফর্দ সহায়তা","Puja Samagri List","पूजा सामग्री सूची"],"feat3_d":["সম্পূর্ণ সামগ্রী তালিকা আগেই","Complete item list shared in advance","संपूर्ण सामग्री सूची पहले से"],"feat4_t":["সময়মতো উপস্থিতি","Always On Time","समय पर उपस्थिति"],"feat4_d":["নির্ধারিত সময়ে নিষ্ঠার সঙ্গে","Punctual and fully committed","निर्धारित समय पर, निष्ठा से"],"about_tag":["আমার পরিচয়","Who Am I","मेरा परिचय"],"about_role":["বারেন্দ্র কুলীন ব্রাহ্মণ · ৩১+ বছরের অভিজ্ঞ পুরোহিত","Barendra Kulin Brahmin · Priest with 31+ Years Experience","बारेंद्र कुलीन ब्राह्मण · 31+ वर्षों के अनुभवी पुरोहित"],"about_lead":["নমস্কার! আমি পুরোহিত শ্রী সুদর্শন বাগচী। দীর্ঘ ৩১ বছরেরও বেশি সময় ধরে ভক্তি ও নিষ্ঠার সঙ্গে পৌরোহিত্য করে আসছি।","Namaskar! I am Purohit Sri Sudarsan Bagchi, and for more than 31 years I have been serving as a priest with devotion and dedication.","नमस्कार! मैं पुरोहित श्री सुदर्शन बागची हूँ। 31 वर्षों से अधिक समय से भक्ति और निष्ठा के साथ पौरोहित्य कर रहा हूँ।"],"about_p1":["আমি বারেন্দ্র (বরেন্দ্র) শ্রেণির কুলীন ব্রাহ্মণ বংশের সন্তান — যে ঐতিহ্যের শিকড় পশ্চিমবঙ্গ ও বাংলাদেশের মাটিতে। বংশপরম্পরায় পাওয়া শাস্ত্রজ্ঞান ও বৈদিক মন্ত্রোচ্চারণে প্রতিটি পূজা সম্পন্ন করি সঠিক বিধি মেনে।","I belong to the Barendra (Varendra) sect of Kulin Brahmins — a lineage rooted in West Bengal and Bangladesh. With scriptural knowledge passed down through generations, I perform every puja with correct rites and Vedic chanting.","मैं बारेंद्र (वरेंद्र) श्रेणी के कुलीन ब्राह्मण वंश से हूँ — जिसकी जड़ें पश्चिम बंगाल और बांग्लादेश में हैं। पीढ़ियों से प्राप्त शास्त्रज्ञान और वैदिक मंत्रोच्चार से हर पूजा सही विधि से संपन्न करता हूँ।"],"about_p2":["সোদপুর, পানিহাটি সহ কলকাতা ও উত্তর ২৪ পরগনায় বিবাহ, অন্নপ্রাশন, শ্রাদ্ধ, গৃহপ্রবেশ এবং সব ধরনের পূজা-পার্বণে পৌরোহিত্য করি।","I serve Sodepur, Panihati, Kolkata and North 24 Parganas for weddings, Annaprasana, Shraddha, Griha Pravesh and all kinds of pujas and festivals.","सोदपुर, पानीहाटी, कोलकाता और उत्तर 24 परगना में विवाह, अन्नप्राशन, श्राद्ध, गृह प्रवेश और सभी पूजा-पर्वों में पौरोहित्य करता हूँ।"],"about_li1":["বারেন্দ্র কুলীন ব্রাহ্মণ পরম্পরা","Barendra Kulin Brahmin lineage","बारेंद्र कुलीन ब्राह्मण परंपरा"],"about_li2":["শুদ্ধ বৈদিক মন্ত্রোচ্চারণ","Pure Vedic mantra recitation","शुद्ध वैदिक मंत्रोच्चार"],"about_li3":["দুই বাংলার রীতিনীতিতে অভিজ্ঞ","Versed in customs of both Bengals","दोनों बंगाल की रीतियों में अनुभवी"],"about_li4":["পঞ্জিকা মেনে শুভ মুহূর্ত","Muhurta as per the Panjika","पंचांग अनुसार शुभ मुहूर्त"],"exp_label":["বছরের অভিজ্ঞতা","Years Experience","वर्षों का अनुभव"],"stat1":["বছরের অভিজ্ঞতা","Years Experience","वर्ष अनुभव"],"stat2":["পূজা ও সংস্কার","Pujas & Rituals","पूजा व संस्कार"],"stat3":["শাস্ত্রসম্মত","Shastra Based","शास्त्रसम्मत"],"svc_tag":["পূজা ও সেবা","Our Services","हमारी सेवाएं"],"svc_title":["সব ধরনের <span>পূজা ও সংস্কার<\/span>","All <span>Pujas & Sacraments<\/span>","सभी <span>पूजा व संस्कार<\/span>"],"svc_text":["জন্ম থেকে শ্রাদ্ধ — জীবনের প্রতিটি শুভ মুহূর্তে শাস্ত্রমতে পৌরোহিত্য।","From birth to Shraddha — priestly services for every sacred moment of life.","जन्म से श्राद्ध तक — जीवन के हर शुभ क्षण में शास्त्रानुसार पौरोहित्य।"],"svc_book":["বুক করুন","Book Now","बुक करें"],"steps_tag":["সহজ বুকিং","Easy Booking","आसान बुकिंग"],"steps_title":["মাত্র <span>৩টি ধাপে<\/span> পূজা বুক করুন","Book a Puja in Just <span>3 Steps<\/span>","सिर्फ <span>3 चरणों<\/span> में पूजा बुक करें"],"step1_t":["যোগাযোগ করুন","Contact Us","संपर्क करें"],"step1_d":["ফোন, হোয়াটসঅ্যাপ বা নিচের ফর্মে পূজার ধরন ও তারিখ জানান।","Tell us the puja and date by phone, WhatsApp or the form below.","फोन, व्हाट्सऐप या नीचे दिए फॉर्म से पूजा व तारीख बताएं।"],"step2_t":["মুহূর্ত ও ফর্দ","Muhurta & List","मुहूर्त व सूची"],"step2_d":["শুভ মুহূর্ত নিশ্চিত করে পূজার সম্পূর্ণ ফর্দ জেনে নিন।","Confirm the auspicious time and receive the full samagri list.","शुभ मुहूर्त तय करें और पूजा सामग्री की पूरी सूची पाएं।"],"step3_t":["পূজা সম্পন্ন","Puja Performed","पूजा संपन्न"],"step3_d":["নির্দিষ্ট দিনে সময়মতো পৌঁছে শাস্ত্রমতে পূজা সম্পন্ন।","We arrive on time and perform the puja as per the shastras.","निर्धारित दिन समय पर पहुंचकर शास्त्रानुसार पूजा।"],"gal_tag":["ফটো গ্যালারি","Photo Gallery","फोटो गैलरी"],"gal_title":["পূজা ও অনুষ্ঠানের <span>মুহূর্ত<\/span>","Moments of <span>Devotion<\/span>","पूजा और अनुष्ठान के <span>पल<\/span>"],"gal_text":["বাঙালির পূজা ও সংস্কারের প্রতীকী চিত্র।","Illustrative images of Bengali pujas and ceremonies.","बंगाली पूजा और संस्कारों के प्रतीकात्मक चित्र।"],"load_more":["আরও দেখুন","Load More","और देखें"],"no_more":["সব ছবি দেখানো হয়েছে","All photos shown","सभी फोटो दिखाए गए"],"faq_tag":["প্রশ্নোত্তর","FAQ","प्रश्नोत्तर"],"faq_title":["সাধারণ <span>জিজ্ঞাসা<\/span>","Frequently Asked <span>Questions<\/span>","अक्सर पूछे जाने वाले <span>प्रश्न<\/span>"],"faq_text":["পূজা ও বুকিং সম্পর্কে আপনার মনে আসা প্রশ্নের উত্তর।","Answers to common questions about pujas and booking.","पूजा और बुकिंग से जुड़े आम सवालों के जवाब।"],"faq_side_t":["আরও কিছু জানতে চান?","Have more questions?","और कुछ जानना है?"],"faq_side_d":["যেকোনো প্রশ্নের জন্য সরাসরি ফোন বা হোয়াটসঅ্যাপ করুন।","Call or WhatsApp directly for any query.","किसी भी प्रश्न के लिए सीधे फोन या व्हाट्सऐप करें।"],"contact_tag":["যোগাযোগ","Contact","संपर्क"],"contact_title":["পূজা বুকিং ও <span>জিজ্ঞাসা<\/span>","Booking & <span>Enquiry<\/span>","पूजा बुकिंग व <span>पूछताछ<\/span>"],"contact_text":["ফর্ম পূরণ করুন — আপনার বার্তা সরাসরি হোয়াটসঅ্যাপে পৌঁছে যাবে।","Fill the form — your message goes straight to WhatsApp.","फॉर्म भरें — आपका संदेश सीधे व्हाट्सऐप पर पहुंचेगा।"],"ci_phone":["ফোন করুন","Call Us","कॉल करें"],"ci_wa":["হোয়াটসঅ্যাপ","WhatsApp","व्हाट्सऐप"],"ci_addr":["ঠিকানা","Address","पता"],"ci_landmark":["ল্যান্ডমার্ক:","Landmark:","लैंडमार्क:"],"addr_full":["সোদপুর ঘোলা পূর্বাঞ্চল ব্লক - বি, পানিহাটি, উত্তর ২৪ পরগনা, কলকাতা ৭০০১১১, পশ্চিমবঙ্গ","Sodepur Ghola Purbanchal Block - B, Panihati, North 24 Parganas, Kolkata 700111, West Bengal","सोदपुर घोला पूर्वांचल ब्लॉक - बी, पानीहाटी, उत्तर 24 परगना, कोलकाता 700111, पश्चिम बंगाल"],"landmark":["পূর্বাঞ্চল ব্লক - বি শিব মন্দির","Purbanchal Block - B Shib Mandir","पूर्वांचल ब्लॉक - बी शिव मंदिर"],"map_btn":["গুগল ম্যাপে দেখুন","Open in Google Maps","गूगल मैप में देखें"],"form_title":["বুকিং / জিজ্ঞাসা ফর্ম","Booking / Enquiry Form","बुकिंग / पूछताछ फॉर्म"],"form_sub":["৪টি সহজ ধাপে তথ্য দিন","Complete 4 simple steps","4 आसान चरणों में जानकारी दें"],"f_step1":["ধরন","Type","प्रकार"],"f_step2":["আপনার তথ্য","Details","विवरण"],"f_step3":["পূজা","Puja","पूजा"],"f_step4":["পাঠান","Send","भेजें"],"f_q_type":["আপনি কী করতে চান?","What would you like to do?","आप क्या करना चाहते हैं?"],"f_booking":["পূজা বুকিং","Puja Booking","पूजा बुकिंग"],"f_booking_d":["তারিখ ও সময় বেছে পূজা বুক করুন","Pick a date & time to book","तारीख व समय चुनकर बुक करें"],"f_general":["সাধারণ জিজ্ঞাসা","General Enquiry","सामान्य पूछताछ"],"f_general_d":["দক্ষিণা, ফর্দ বা অন্য প্রশ্ন","Dakshina, samagri or other questions","दक्षिणा, सामग्री या अन्य प्रश्न"],"f_name":["আপনার নাম","Your Name","आपका नाम"],"f_phone":["ফোন নম্বর","Phone Number","फोन नंबर"],"f_email":["ইমেইল (ঐচ্ছিক)","Email (optional)","ईमेल (वैकल्पिक)"],"f_address":["ঠিকানা / পূজার স্থান","Address / Puja Venue","पता / पूजा स्थल"],"f_service":["পূজা / সেবা নির্বাচন করুন","Select Puja / Service","पूजा / सेवा चुनें"],"f_select":["— নির্বাচন করুন —","— Select —","— चुनें —"],"f_other":["অন্যান্য","Other","अन्य"],"f_date":["পূজার তারিখ","Puja Date","पूजा की तारीख"],"f_time":["পছন্দের সময়","Preferred Time","पसंदीदा समय"],"f_exact_time":["নির্দিষ্ট সময় / লগ্ন (ঐচ্ছিক)","Exact time / Lagna (optional)","सटीक समय / लग्न (वैकल्पिक)"],"f_message":["বার্তা","Message","संदेश"],"f_prev":["পেছনে","Back","पीछे"],"f_next":["পরবর্তী","Next","आगे"],"f_send":["হোয়াটসঅ্যাপে পাঠান","Send on WhatsApp","व्हाट्सऐप पर भेजें"],"f_review_title":["আপনার তথ্য যাচাই করুন","Review your details","अपनी जानकारी जांचें"],"f_wa_note":["\"হোয়াটসঅ্যাপে পাঠান\" চাপলে হোয়াটসঅ্যাপ খুলবে এবং বার্তা তৈরি থাকবে — শুধু Send চাপুন।","Tapping \"Send on WhatsApp\" opens WhatsApp with your message ready — just press Send.","\"व्हाट्सऐप पर भेजें\" दबाते ही व्हाट्सऐप खुलेगा और संदेश तैयार होगा — बस Send दबाएं।"],"ph_name":["যেমন: রাহুল চট্টোপাধ্যায়","e.g. Rahul Chatterjee","जैसे: राहुल चटर्जी"],"ph_address":["বাড়ি / ফ্ল্যাট নং, এলাকা, শহর, পিন","House / flat no., area, city, PIN","मकान / फ्लैट नं., क्षेत्र, शहर, पिन"],"ph_message":["আপনার প্রশ্ন বা বিশেষ নির্দেশ লিখুন…","Write your question or special instructions…","अपना प्रश्न या विशेष निर्देश लिखें…"],"err_type":["অনুগ্রহ করে একটি বিকল্প বেছে নিন","Please choose an option","कृपया एक विकल्प चुनें"],"err_required":["এই ঘরটি পূরণ করা আবশ্যক","This field is required","यह फ़ील्ड आवश्यक है"],"err_phone":["সঠিক ১০ সংখ্যার মোবাইল নম্বর দিন","Enter a valid 10-digit mobile number","सही 10 अंकों का मोबाइल नंबर दें"],"err_email":["সঠিক ইমেইল দিন","Enter a valid email","सही ईमेल दें"],"err_service":["একটি পূজা নির্বাচন করুন","Please select a puja","कृपया एक पूजा चुनें"],"err_date":["একটি তারিখ বেছে নিন","Please pick a date","कृपया तारीख चुनें"],"err_time":["একটি সময় বেছে নিন","Please pick a time","कृपया समय चुनें"],"r_type":["ধরন","Type","प्रकार"],"r_name":["নাম","Name","नाम"],"r_phone":["ফোন","Phone","फोन"],"r_email":["ইমেইল","Email","ईमेल"],"r_address":["ঠিকানা","Address","पता"],"r_service":["পূজা","Puja","पूजा"],"r_date":["তারিখ","Date","तारीख"],"r_time":["সময়","Time","समय"],"r_msg":["বার্তা","Message","संदेश"],"wa_head_booking":["🙏 *নতুন পূজা বুকিং*","🙏 *New Puja Booking*","🙏 *नई पूजा बुकिंग*"],"wa_head_general":["🙏 *সাধারণ জিজ্ঞাসা*","🙏 *General Enquiry*","🙏 *सामान्य पूछताछ*"],"wa_foot":["(ওয়েবসাইট থেকে পাঠানো)","(Sent from website)","(वेबसाइट से भेजा गया)"],"slots":[["ভোর (৫টা–৮টা)","সকাল (৮টা–১২টা)","দুপুর (১২টা–৪টা)","বিকেল (৪টা–৭টা)","সন্ধ্যা (৭টা–১০টা)","রাত (১০টার পর)"],["Early Morning (5–8 AM)","Morning (8 AM–12 PM)","Afternoon (12–4 PM)","Evening (4–7 PM)","Night (7–10 PM)","Late Night (after 10 PM)"],["भोर (5–8 बजे)","सुबह (8–12 बजे)","दोपहर (12–4 बजे)","शाम (4–7 बजे)","रात (7–10 बजे)","देर रात (10 के बाद)"]],"cta_title":["শুভ কাজের জন্য আজই যোগাযোগ করুন","Plan your sacred ceremony today","शुभ कार्य के लिए आज ही संपर्क करें"],"cta_text":["বিশেষ তিথিতে চাহিদা বেশি — আগে থেকে তারিখ নিশ্চিত করুন।","Dates fill fast on auspicious days — confirm yours early.","विशेष तिथियों पर मांग अधिक — पहले से तारीख तय करें।"],"ft_about":["৩১+ বছরের অভিজ্ঞ বারেন্দ্র কুলীন ব্রাহ্মণ পুরোহিত। বিবাহ, অন্নপ্রাশন, শ্রাদ্ধ সহ সব পূজা ও সংস্কার শাস্ত্রমতে ভক্তি ও নিষ্ঠায় সম্পন্ন করা হয়।","Barendra Kulin Brahmin priest with 31+ years of experience. Weddings, Annaprasana, Shraddha and all pujas performed as per the shastras with devotion.","31+ वर्षों के अनुभवी बारेंद्र कुलीन ब्राह्मण पुरोहित। विवाह, अन्नप्राशन, श्राद्ध सहित सभी पूजा शास्त्रानुसार भक्ति से संपन्न।"],"ft_services":["আমাদের সেবা","Our Services","हमारी सेवाएं"],"ft_links":["দ্রুত লিঙ্ক","Quick Links","त्वरित लिंक"],"ft_contact":["যোগাযোগের তথ্য","Contact Info","संपर्क जानकारी"],"ft_rights":["সর্বস্বত্ব সংরক্ষিত।","All rights reserved.","सर्वाधिकार सुरक्षित।"],"doc_title":["সোদপুর ও কলকাতার বাঙালি পুরোহিত | শ্রী সুদর্শন বাগচী","Bengali Purohit in Kolkata & Sodepur | Sri Sudarsan Bagchi","कोलकाता में बंगाली पुरोहित | श्री सुदर्शन बागची"],"details":["বিস্তারিত ও ফর্দ","Details & checklist","विवरण और सामग्री"],"guidesTitle":["পূজার প্রস্তুতি ও প্রয়োজনীয় ফর্দ","Puja preparation & checklists","पूजा की तैयारी एवं सामग्री"],"guidesLead":["আপনার অনুষ্ঠান বেছে নিন। প্রাথমিক প্রস্তুতির তালিকা দেখুন ও চূড়ান্ত ফর্দের জন্য পুরোহিতের সঙ্গে আলোচনা করুন।","Choose a ceremony to see a preliminary preparation checklist. Confirm the exact list with the priest before buying materials.","अनुष्ठान चुनें और प्रारंभिक तैयारी की सूची देखें। सामग्री खरीदने से पहले पुरोहित से अंतिम सूची की पुष्टि करें।"],"searchServices":["পূজা খুঁজুন…","Search pujas…","पूजा खोजें…"],"searchFAQ":["প্রশ্ন খুঁজুন…","Search questions…","प्रश्न खोजें…"],"none":["কোনও ফল পাওয়া যায়নি।","No matching results.","कोई परिणाम नहीं मिला।"],"commonItems":["পরিষ্কার পূজাস্থল, ফুল, ফল, প্রদীপ, ধূপ, জল ও আসন।","Clean puja space, flowers, fruits, lamp, incense, water and seating.","स्वच्छ पूजा स्थान, फूल, फल, दीपक, धूप, जल और आसन।"],"checklistNote":["এটি প্রাথমিক তালিকা, সম্পূর্ণ শাস্ত্রীয় ফর্দ নয়। পারিবারিক রীতি ও অনুষ্ঠান অনুযায়ী পুরোহিতের থেকে চূড়ান্ত তালিকা নিন।","Preliminary checklist only, not a complete ritual list. Confirm the exact materials for your ceremony and family tradition with the priest.","यह प्रारंभिक सूची है, पूरी शास्त्रीय सामग्री सूची नहीं। अपने अनुष्ठान और परंपरा के अनुसार अंतिम सूची पुरोहित से लें।"],"print":["প্রিন্ট / PDF","Print / save PDF","प्रिंट / PDF"],"shareList":["ফর্দ শেয়ার করুন","Share checklist","सामग्री सूची साझा करें"],"share":["লিঙ্ক শেয়ার","Share link","लिंक साझा करें"],"copied":["লিঙ্ক কপি হয়েছে।","Link copied.","लिंक कॉपी हुआ।"],"copyFallback":["লিঙ্কটি কপি করুন:","Copy this link:","यह लिंक कॉपी करें:"],"calendarTitle":["আগামী পূজা ও উৎসব","Upcoming pujas & festivals","आगामी पूजा एवं त्योहार"],"calendarLead":["কলকাতার ২০২৭ সালের উৎসবের তারিখ; চূড়ান্ত তিথি ও লগ্ন পুরোহিতের সঙ্গে যাচাই করুন।","Kolkata festival dates for 2027. Confirm the final tithi and muhurta with the priest.","कोलकाता के 2027 त्योहारों की तिथियाँ। अंतिम तिथि और मुहूर्त पुरोहित से पुष्टि करें।"],"panjika":["সম্পূর্ণ পঞ্জিকা দেখুন","View Bengali Panjika","बंगाली पंचांग देखें"],"muhurat":["শুভ লগ্নের জন্য যোগাযোগ","Ask about auspicious dates","शुभ मुहूर्त के लिए संपर्क"],"nextFest":["পরবর্তী উৎসব","Next festival","अगला त्योहार"],"days":["দিন","days","दिन"],"hours":["ঘণ্টা","hours","घंटे"],"minutes":["মিনিট","minutes","मिनट"],"seconds":["সেকেন্ড","seconds","सेकंड"],"calendarExpired":["বর্তমান তালিকার পরের বছরের তারিখের জন্য পঞ্জিকা দেখুন।","For dates beyond this calendar, consult the Panjika.","अगले वर्ष की तिथियों के लिए पंचांग देखें।"],"photosNote":["ছবিগুলি প্রতীকী, ব্যক্তিগত অনুষ্ঠানের ছবি নয়।","Illustrative images, not photographs of personally performed ceremonies.","प्रतीकात्मक चित्र हैं, व्यक्तिगत अनुष्ठानों के नहीं।"],"allPhotos":["সব ছবি","All photos","सभी चित्र"],"reviewTitle":["গুগলে অভিজ্ঞতা জানুন","Google Business Profile","गूगल बिज़नेस प्रोफ़ाइल"],"reviewLead":["গুগলে ব্যবসার প্রোফাইল ও প্রকৃত গ্রাহকের রিভিউ দেখুন। নিজের অভিজ্ঞতাও জানাতে পারেন।","View the business profile and real customer reviews on Google, or share your own experience.","गूगल पर व्यवसाय की प्रोफ़ाइल और वास्तविक ग्राहक समीक्षाएँ देखें या अपना अनुभव साझा करें।"],"reviewLink":["রিভিউ দেখুন / লিখুন","View / write a review","समीक्षा देखें / लिखें"],"reviewNoFake":["এই সাইটে কোনও অনুমানভিত্তিক রেটিং বা রিভিউ প্রকাশ করা হয়নি।","No estimated ratings or fabricated testimonials are displayed here.","यहाँ अनुमानित रेटिंग या बनावटी समीक्षाएँ नहीं दी गई हैं।"],"saveContact":["যোগাযোগ সেভ করুন","Save contact","संपर्क सहेजें"],"privacy":["গোপনীয়তা ও বুকিং শর্ত","Privacy & booking terms","गोपनीयता और बुकिंग शर्तें"],"privacyText":["এই সাইটে কোনও ডেটাবেস নেই। ফর্মের তথ্য আপনার ব্রাউজারে থাকে এবং আপনার অনুরোধে WhatsApp-এ পাঠানোর জন্য প্রস্তুত হয়। WhatsApp, Google Maps, CDN ও বাহ্যিক ছবির পরিষেবাগুলি নিজস্ব নীতিমালা অনুযায়ী তথ্য প্রক্রিয়া করতে পারে। নাম, ফোন ও অনুষ্ঠানের প্রয়োজনীয় তথ্য ছাড়া সংবেদনশীল তথ্য দেবেন না।","This site has no database. Form details remain in your browser until a WhatsApp message is prepared at your request. WhatsApp, Google Maps, CDNs and remote image services may process data under their own policies. Do not include sensitive information beyond necessary contact and ceremony details.","इस साइट में डेटाबेस नहीं है। फॉर्म की जानकारी आपके ब्राउज़र में रहती है और आपके अनुरोध पर WhatsApp संदेश तैयार होता है। WhatsApp, Google Maps, CDN और बाहरी चित्र सेवाएँ अपनी नीतियों के अनुसार डेटा संसाधित कर सकती हैं। आवश्यक संपर्क और अनुष्ठान विवरण के अलावा संवेदनशील जानकारी न दें।"],"termsText":["ফর্ম একটি বুকিং অনুরোধ মাত্র। তারিখ, সময়, যাতায়াত ও দক্ষিণা সরাসরি পুরোহিতের সঙ্গে নিশ্চিত করুন। কোনও অনলাইন পেমেন্ট এই সাইটে গ্রহণ করা হয় না।","The form sends a booking request only. Confirm date, time, travel and dakshina directly with the priest. No online payment is collected on this site.","फॉर्म केवल बुकिंग अनुरोध भेजता है। तिथि, समय, यात्रा और दक्षिणा सीधे पुरोहित से सुनिश्चित करें। इस साइट पर ऑनलाइन भुगतान नहीं लिया जाता।"],"consent":["আমি বুঝেছি যে তথ্য WhatsApp-এ পাঠানোর জন্য প্রস্তুত হবে এবং বুকিং নিশ্চিত নয়।","I understand that my details will be prepared for WhatsApp and the booking is not confirmed.","मैं समझता हूँ कि जानकारी WhatsApp के लिए तैयार होगी और बुकिंग पक्की नहीं है।"],"consentError":["অনুগ্রহ করে সম্মতি দিন।","Please give your consent.","कृपया सहमति दें।"],"invalidPast":["অতীতের তারিখ বা সময় বেছে নেওয়া যাবে না।","Choose a future date or time.","अतीत की तिथि या समय नहीं चुन सकते।"],"requestOnly":["সময় ভারতীয় সময় (IST); এটি পছন্দের সময়, লাইভ উপলব্ধতা নয়।","All times are IST; this is a preferred time, not live availability.","सभी समय IST हैं; यह पसंदीदा समय है, लाइव उपलब्धता नहीं।"],"calendarSave":["ক্যালেন্ডারে অনুরোধ রাখুন","Save tentative calendar event","अस्थायी कैलेंडर अनुरोध सहेजें"],"calendarLabel":["পূজার সম্ভাব্য বুকিং (নিশ্চিত নয়)","Tentative puja booking request","अस्थायी पूजा बुकिंग अनुरोध"],"calendarNeed":["ক্যালেন্ডারে রাখতে নির্দিষ্ট তারিখ ও সময় দিন।","Choose an exact date and time to save a calendar event.","कैलेंडर कार्यक्रम के लिए निश्चित तिथि और समय चुनें।"],"illustrative":["প্রতীকী পূজার ছবি","Illustrative puja photograph","प्रतीकात्मक पूजा चित्र"],"directions":["দিকনির্দেশ দেখুন","Get directions","दिशा-निर्देश देखें"],"videoTitle":["পূজার ভিডিও","Puja videos","पूजा वीडियो"],"videoEmpty":["ভিডিও পেতে পুরোহিতের সঙ্গে যোগাযোগ করুন।","Contact the priest for actual ceremony videos.","वास्तविक अनुष्ठान वीडियो के लिए पुरोहित से संपर्क करें।"],"qrTitle":["WhatsApp-এ যোগাযোগ","Contact via WhatsApp","WhatsApp पर संपर्क"],"qrLead":["QR স্ক্যান করুন অথবা WhatsApp খুলুন।","Scan the QR or open WhatsApp.","QR स्कैन करें या WhatsApp खोलें।"],"serviceList":["সমস্ত পূজার তালিকা","All puja guides","सभी पूजा विवरण"],"skip":["মূল বিষয়বস্তুতে যান","Skip to main content","मुख्य सामग्री पर जाएँ"],"pause":["স্লাইড থামান","Pause slides","स्लाइड रोकें"],"resume":["স্লাইড চালান","Resume slides","स्लाइड चलाएँ"],"close":["বন্ধ করুন","Close","बंद करें"],"fallback":["ফর্ম না চললে ফোন বা WhatsApp-এ সরাসরি যোগাযোগ করুন।","If the form is unavailable, call or use WhatsApp directly.","फॉर्म उपलब्ध न होने पर फोन या WhatsApp से संपर्क करें।"]};
const SERVICES = [["Bengali_Hindu_wedding_DSCN1106_08.jpg","fa-ring","বাঙালি বিবাহ অনুষ্ঠান","Bengali Wedding Ceremony","बंगाली विवाह संस्कार","শাস্ত্রমতে সম্প্রদান, মালাবদল, সাতপাক ও যজ্ঞসহ সম্পূর্ণ বিবাহ।","Complete Vedic wedding with Sampradan, Mala Badal, Saat Paak and Yajna.","शास्त्रानुसार सम्प्रदान, माला बदल, सात फेरे व यज्ञ सहित पूर्ण विवाह।"],["Maa_Manasa_Devi_idol_at_Tribeni,_West_Bengal,_India.jpg","fa-staff-snake","মনসা পূজা","Manasa Puja","मनसा पूजा","সর্পদেবী মা মনসার আরাধনা, পরিবারের সুরক্ষা ও মঙ্গল কামনায়।","Worship of the serpent goddess Maa Manasa for family protection.","परिवार की रक्षा हेतु नाग देवी माँ मनसा की आराधना।"],["https://handicraftbazaar.in/cdn/shop/products/IMG_2256copy.jpg?crop=center&height=600&v=1673343978&width=600","fa-hands-praying","লোকনাথ পূজা","Loknath Puja","लोकनाथ पूजा","বাবা লোকনাথ ব্রহ্মচারীর পূজা — বিপদে রক্ষা ও আশীর্বাদ লাভে।","Puja of Baba Loknath Brahmachari for protection and blessings.","संकट से रक्षा व आशीर्वाद हेतु बाबा लोकनाथ ब्रह्मचारी की पूजा।"],["Radha_Krishna_(Kolkata).JPG","fa-feather","গোপাল পূজা","Gopal Puja","गोपाल पूजा","বাল গোপালের সেবা ও পূজা — সংসারে আনন্দ ও শান্তির জন্য।","Worship of Bal Gopal for joy and harmony at home.","घर में सुख-शांति हेतु बाल गोपाल की सेवा व पूजा।"],["Biswakarma.jpg","fa-gears","বিশ্বকর্মা পূজা","Biswakarma Puja","विश्वकर्मा पूजा","কারখানা, দোকান ও যন্ত্রপাতির মঙ্গলে দেবশিল্পীর আরাধনা।","For the prosperity of factories, shops, vehicles and machinery.","कारखाने, दुकान, वाहन व मशीनों की मंगलकामना हेतु।"],["Bhoomi_Poojan.jpg","fa-house-chimney","বাস্তু পূজা ও হোম","Vastu Puja & Homa","वास्तु पूजा एवं हवन","গৃহপ্রবেশ, ভূমিপূজা ও বাস্তুদোষ নিবারণে হোম-যজ্ঞ।","Griha Pravesh, Bhoomi Puja and Homa to remove Vastu dosha.","गृह प्रवेश, भूमि पूजन व वास्तु दोष निवारण हेतु हवन।"],["Puja,_a_ritual_prayer_ceremony_India.jpg","fa-om","নারায়ণ পূজা","Narayana Puja","नारायण पूजा","সত্যনারায়ণ ব্রত, পাঁচালী ও শিরনি — সুখ-সমৃদ্ধির জন্য।","Satyanarayan vrat, katha and shinni for happiness and prosperity.","सुख-समृद्धि हेतु सत्यनारायण व्रत, कथा व प्रसाद।"],["Jagaddhatri_Idol_in_Kolkata.jpg","fa-crown","জগদ্ধাত্রী পূজা","Jagadhatri Puja","जगद्धात्री पूजा","শাস্ত্রীয় বিধিতে মা জগদ্ধাত্রীর তিন প্রহরের আরাধনা।","Traditional worship of Maa Jagadhatri as per scriptural rites.","शास्त्रीय विधि से माँ जगद्धात्री की आराधना।"],["Kojagori_Lokkhi_Pujo.jpg","fa-coins","লক্ষ্মী পূজা","Laxmi Puja","लक्ष्मी पूजा","কোজাগরী ও বৃহস্পতিবারের লক্ষ্মী পূজা — ধন ও সৌভাগ্যের জন্য।","Kojagari and Thursday Lakshmi Puja for wealth and fortune.","धन व सौभाग्य हेतु कोजागरी व गुरुवार की लक्ष्मी पूजा।"],["Bama_Kali.jpg","fa-moon","কালী পূজা","Kali Puja","काली पूजा","অমাবস্যার রাতে শাস্ত্রমতে মা শ্যামার আরাধনা।","Night-long worship of Maa Shyama on Amavasya as per tradition.","अमावस्या की रात शास्त्रानुसार माँ श्यामा की आराधना।"],["A_river_and_decorated_Shiva_linga_pooja,_Hindu_rituals.jpg","fa-droplet","রুদ্রাভিষেক","Rudravishekam","रुद्राभिषेक","রুদ্র মন্ত্রে দুধ, মধু ও গঙ্গাজলে শিবলিঙ্গ অভিষেক।","Abhishek of Shiva lingam with milk, honey and Ganga jal with Rudra mantras.","रुद्र मंत्रों से दूध, शहद व गंगाजल द्वारा शिवलिंग अभिषेक।"],["https://static.wixstatic.com/media/36c8e4_3a55b14167914540b58bc06b3349c24b~mv2.jpg/v1/fill/w_1017%2Ch_667%2Cfp_0.50_0.50%2Cq_90/36c8e4_3a55b14167914540b58bc06b3349c24b~mv2.jpg","fa-baby","অন্নপ্রাশন","Annaprasana Rice Ceremony","अन्नप्राशन संस्कार","শিশুর প্রথম অন্নগ্রহণের শুভ সংস্কার, দীর্ঘায়ু কামনায়।","The auspicious first-rice ceremony of your baby.","शिशु के प्रथम अन्न ग्रहण का शुभ संस्कार।"],["2016_Durga_puja_Kolkata_38.jpg","fa-hand-sparkles","দুর্গা পূজা","Durga Puja","दुर्गा पूजा","বাড়ির ও বারোয়ারি দুর্গোৎসবের ষষ্ঠী থেকে দশমী সম্পূর্ণ পৌরোহিত্য।","Complete priestly services for home and community Durga Puja.","घरेलू व सार्वजनिक दुर्गोत्सव में षष्ठी से दशमी तक पौरोहित्य।"],["Ritual_of_Śrāddha.jpg","fa-dove","শ্রাদ্ধ শান্তি","Shraddha Shanti","श्राद्ध शांति","পিতৃপুরুষের আত্মার শান্তি কামনায় শাস্ত্রীয় শ্রাদ্ধ ও নিয়মভঙ্গ।","Vedic Shraddha rites for the peace of departed souls.","पितरों की आत्मा की शांति हेतु शास्त्रीय श्राद्ध।"],["https://ashopi.com/cdn/shop/files/AA4572PYA_B_large.jpg?v=1772011528","fa-store","লক্ষ্মী গণেশ পূজা","Laxmi Ganesh Puja","लक्ष्मी गणेश पूजा","নতুন ব্যবসা, হালখাতা ও দীপাবলিতে সিদ্ধি ও সমৃদ্ধির পূজা।","For new business, Halkhata and Diwali — success and prosperity.","नया व्यापार, हालखाता व दीपावली में सिद्धि-समृद्धि हेतु।"],["Durga_Puja,_in_Kolkata,_1995.jpg","fa-book-open","চণ্ডীপাঠ","Chandi Path","चंडी पाठ","শ্রীশ্রী চণ্ডী পাঠ — অশুভ শক্তি নাশ ও মঙ্গল কামনায়।","Recitation of Sri Sri Chandi for protection and well-being.","अशुभ नाश व मंगल हेतु श्री श्री चंडी पाठ।"],["Celebrating_traditional_holi_festival_in_Bangladesh_225.jpg","fa-palette","দোল পূর্ণিমা পূজা","Dol Purnima Puja","डोल पूर्णिमा पूजा","রাধাকৃষ্ণের দোলযাত্রা, আবির ও নারায়ণ পূজা।","Radha-Krishna Dol Yatra with abir and Narayana puja.","राधा-कृष्ण डोल यात्रा, अबीर व नारायण पूजा।"],["Shiva_lingam_dalma_hills.jpg","fa-om","শিব পূজা","Shiva Puja","शिव पूजा","মহাশিবরাত্রি, শ্রাবণ ও নীলষষ্ঠীতে দেবাদিদেবের আরাধনা।","Worship of Lord Shiva on Shivaratri, Shravan and Nil Shashti.","महाशिवरात्रि, सावन व नील षष्ठी पर शिव आराधना।"],["Durga,_Burdwan,_2011.JPG","fa-seedling","বাসন্তী পূজা","Basanti Puja","बासंती पूजा","চৈত্র মাসে বসন্তকালীন দেবী দুর্গার আরাধনা।","Spring-time worship of Goddess Durga in the month of Chaitra.","चैत्र मास में वासंती देवी दुर्गा की आराधना।"]];
const FAQS = [["পুরোহিত বুক করব কীভাবে?","How do I book the Purohit?","पुरोहित कैसे बुक करें?","98049 58080 নম্বরে ফোন বা হোয়াটসঅ্যাপ করুন। ফর্মে পূজার তারিখ ও সময় দিয়ে WhatsApp-এ বার্তা পাঠান। পুরোহিতের সঙ্গে কথা বলে উপলব্ধতা ও বুকিং নিশ্চিত করুন।","Call or WhatsApp 98049 58080, or send a booking request using the form. Confirm availability and the booking directly with the priest.","98049 58080 पर फोन या WhatsApp करें अथवा फॉर्म से अनुरोध भेजें। उपलब्धता और बुकिंग सीधे पुरोहित से सुनिश्चित करें।"],["আপনি কোন কোন এলাকায় পূজা করতে যান?","Which areas do you serve?","आप किन क्षेत्रों में पूजा करने जाते हैं?","মূলত সোদপুর, পানিহাটি, আগরপাড়া, খড়দহ, বেলঘরিয়া সহ উত্তর ২৪ পরগনা ও সমগ্র কলকাতায়। দূরের স্থানের জন্য আগে থেকে যোগাযোগ করুন।","Mainly Sodepur, Panihati, Agarpara, Khardah, Belgharia, North 24 Parganas and all of Kolkata. For distant locations, please contact in advance.","मुख्य रूप से सोदपुर, पानीहाटी, आगरपाड़ा, खड़दह, बेलघरिया सहित उत्तर 24 परगना और पूरे कोलकाता में। दूर के स्थानों के लिए पहले संपर्क करें।"],["পূজার সামগ্রী (ফর্দ) কি আপনি দেন?","Do you provide the puja samagri list (phord)?","क्या आप पूजा सामग्री सूची देते हैं?","পূজার ধরন ও পারিবারিক রীতি জানিয়ে পূজার সামগ্রীর চূড়ান্ত তালিকার জন্য সরাসরি আলোচনা করুন।","Discuss the ceremony and family customs with the priest to confirm the exact list of puja materials.","अनुष्ठान और पारिवारिक रीति बताकर पूजा सामग्री की अंतिम सूची पुरोहित से सुनिश्चित करें।"],["কত দিন আগে বুকিং করা উচিত?","How far in advance should I book?","कितने दिन पहले बुकिंग करनी चाहिए?","বিবাহ, দুর্গাপূজা, কালীপূজার মতো বড় অনুষ্ঠানের জন্য ১–৩ মাস আগে এবং ছোট পূজার জন্য অন্তত ৩–৭ দিন আগে বুকিং করা ভালো। বিশেষ তিথিতে চাহিদা বেশি থাকে।","For big events like weddings, Durga Puja or Kali Puja, book 1–3 months ahead; for smaller pujas, at least 3–7 days ahead. Demand is high on special tithis.","विवाह, दुर्गा पूजा, काली पूजा जैसे बड़े आयोजनों के लिए 1–3 महीने पहले और छोटी पूजा के लिए कम से कम 3–7 दिन पहले बुक करें। विशेष तिथियों पर मांग अधिक रहती है।"],["শুভ দিন ও মুহূর্ত কি আপনি ঠিক করে দেন?","Do you fix the auspicious date and muhurta?","क्या आप शुभ दिन और मुहूर्त निकालते हैं?","হ্যাঁ, বিশুদ্ধ পঞ্জিকা অনুযায়ী বিবাহ, অন্নপ্রাশন, গৃহপ্রবেশ ও অন্যান্য অনুষ্ঠানের শুভ দিন, লগ্ন ও মুহূর্ত নির্ধারণ করে দেওয়া হয়।","Yes, auspicious dates, lagna and muhurta for weddings, Annaprasana, Griha Pravesh and other ceremonies are set as per the Bishuddha Panjika.","हाँ, विशुद्ध पंचांग के अनुसार विवाह, अन्नप्राशन, गृह प्रवेश आदि के लिए शुभ दिन, लग्न और मुहूर्त निकाले जाते हैं।"],["পূজা কোন রীতি মেনে করা হয়?","Which tradition are the rituals performed in?","पूजा किस परंपरा से की जाती है?","বারেন্দ্র কুলীন ব্রাহ্মণ পরম্পরা এবং বাংলার শাস্ত্রীয় বিধি মেনে, শুদ্ধ বৈদিক ও পৌরাণিক মন্ত্রোচ্চারণে পূজা করা হয়। পরিবারের নিজস্ব কুলাচার থাকলে তাও মেনে চলা হয়।","Following the Barendra Kulin Brahmin tradition and Bengali scriptural rites, with pure Vedic and Puranic mantras. Your family's own customs (kulachar) are respected too.","बारेंद्र कुलीन ब्राह्मण परंपरा और बंगाल की शास्त्रीय विधि से, शुद्ध वैदिक व पौराणिक मंत्रों के साथ। परिवार के अपने कुलाचार का भी पालन किया जाता है।"],["দক্ষিণা কত?","What is the dakshina?","दक्षिणा कितनी है?","দক্ষিণা পূজার ধরন, সময়কাল ও আয়োজনের উপর নির্ভর করে। সঠিক তথ্যের জন্য ফোন বা হোয়াটসঅ্যাপে যোগাযোগ করুন।","Dakshina depends on the type of puja, its duration and scale. Please call or WhatsApp for exact details.","दक्षिणा पूजा के प्रकार, अवधि और आयोजन पर निर्भर करती है। सही जानकारी के लिए फोन या व्हाट्सऐप करें।"],["বাড়ি, অফিস বা কারখানায় পূজা করা যায় কি?","Can puja be done at home, office or factory?","क्या घर, दफ्तर या कारखाने में पूजा हो सकती है?","অবশ্যই। বাড়ি, ফ্ল্যাট, অফিস, দোকান, কারখানা, মন্দির বা বারোয়ারি প্যান্ডেল — যেকোনো স্থানে পূজা করা হয়।","Absolutely. Pujas are performed at homes, flats, offices, shops, factories, temples or community pandals.","बिल्कुल। घर, फ्लैट, दफ्तर, दुकान, कारखाना, मंदिर या सार्वजनिक पंडाल — कहीं भी पूजा की जाती है।"],["বাঙালি বিবাহে কত সময় লাগে?","How long does a Bengali wedding take?","बंगाली विवाह में कितना समय लगता है?","লগ্ন ও আচারের উপর নির্ভর করে সাধারণত ৩–৫ ঘণ্টা। গায়ে হলুদ, বৃদ্ধি (নান্দীমুখ) ও কুশণ্ডিকা আলাদা সময়ে হয়।","Usually 3–5 hours depending on the lagna and rituals. Gaye Holud, Briddhi (Nandimukh) and Kushandika are held separately.","लग्न और रस्मों के अनुसार आमतौर पर 3–5 घंटे। गाये होलुद, वृद्धि (नांदीमुख) और कुशंडिका अलग समय पर होते हैं।"],["পুরোহিত আসার আগে কী প্রস্তুতি রাখব?","What should I prepare before the Purohit arrives?","पुरोहित के आने से पहले क्या तैयारी रखें?","পূজাস্থল পরিষ্কার রাখুন এবং পুরোহিতের নিশ্চিত করা ফর্দ অনুযায়ী সামগ্রী প্রস্তুত রাখুন।","Keep the puja area clean and prepare the materials from the checklist confirmed by the priest.","पूजा स्थल साफ रखें और पुरोहित द्वारा पुष्टि की गई सूची के अनुसार सामग्री तैयार करें।"],["মন্ত্রের অর্থ কি বুঝিয়ে বলা হয়?","Are the meanings of mantras explained?","क्या मंत्रों का अर्थ समझाया जाता है?","হ্যাঁ, সংস্কৃত মন্ত্রোচ্চারণের পাশাপাশি প্রয়োজনে আচারের তাৎপর্য বাংলা ও হিন্দিতে সহজ করে বুঝিয়ে দেওয়া হয়।","Yes, alongside Sanskrit chanting, the significance of rituals can be explained simply in Bengali and Hindi.","हाँ, संस्कृत मंत्रोच्चार के साथ आवश्यकता होने पर रस्मों का महत्व बंगाली और हिंदी में सरलता से समझाया जाता है।"],["বাংলাদেশের (পূর্ববঙ্গের) রীতিতে পূজা করেন কি?","Do you follow East Bengal (Bangladesh) customs?","क्या आप पूर्वी बंगाल (बांग्लादेश) की रीति से पूजा करते हैं?","বারেন্দ্র ব্রাহ্মণ পরম্পরার শিকড় পশ্চিমবঙ্গ ও বাংলাদেশ — দুই বাংলাতেই। তাই পরিবারের রীতি অনুযায়ী পূজা সম্পন্ন করা হয়।","The Barendra Brahmin lineage is rooted in both West Bengal and Bangladesh, so pujas are performed according to your family's customs.","बारेंद्र ब्राह्मण परंपरा की जड़ें पश्चिम बंगाल और बांग्लादेश दोनों में हैं, इसलिए परिवार की रीति के अनुसार पूजा की जाती है।"]];
const GALLERY = [["Kolkata_Durga_puja_2016_40.jpg",12,"tall"],["Bengali_Hindu_Wedding_Sindoor_Daan_and_Ghomta.jpg",0,""],["Kojagori_Lokkhi_Pujo.jpg",8,""],["Bengal_Kali_Puja.jpg",9,"tall"],["Chadnatala_-_Bengali_Hindu_Wedding_-_Howrah_2015-12-06_7344.JPG",0,"wide"],["Burima,_Krishnanagar.jpg",7,""],["Maa_Manasa_Devi_idol_at_Tribeni,_West_Bengal,_India.jpg",1,""],["2014_Kashi_Bose_Lane_Pandal_Durga_Puja_Kolkata.jpg",12,""],["Biswakarma.jpg",4,"tall"],["Durga_Puja_2018_Kolkata.jpg",12,""],["Jagdharti_maa.jpg",7,""],["108_Shiva_Temple,_Ambika-Kalna,_Bardhaman,_West_Bengal.jpg",17,"wide"],["Bengali_Dipanwita_Lakshmi_Puja.jpg",8,"tall"],["Biggest_Kali_Puja.jpg",9,""],["Bengali_Hindu_wedding_DSCN1106_14.jpg",0,""],["Clay_Shivling_prepared_for_Maha_Shivaratri_ritual_in_Central_India.jpg",17,""],["Durga_Puja_Festival_-_Kolkata_October_2025.jpg",12,"tall"],["Beautiful_alpona.jpg",8,"wide"],["Kolkata_Durga_puja_2016_30.jpg",12,""],["Diwali_Laxmi_devi_pooja.jpg",14,""]];
const SLUGS = ["bengali-wedding","manasa","loknath","gopal","biswakarma","vastu-homa","narayana","jagadhatri","laxmi","kali","rudravishekam","annaprasana","durga","shraddha-shanti","laxmi-ganesh","chandi-path","dol-purnima","shiva","basanti"];
const CHECKLIST = [["টোপর, মালা, পিঁড়ি, যজ্ঞের প্রস্তুতি নিয়ে আলোচনা করুন।","Discuss topor, garlands, piri and sacred-fire preparations.","टोपर, माला, पीढ़ी और हवन की तैयारी पर चर्चा करें।"],["মনসা প্রতিমা বা ঘট ও প্রথাগত নৈবেদ্য প্রস্তুতির বিষয়ে আলোচনা করুন।","Discuss Manasa image or ghat and traditional offerings.","मनसा की प्रतिमा या घट और परंपरागत भोग पर चर्चा करें।"],["লোকনাথ বাবার ছবি/মূর্তি ও ভোগের প্রস্তুতি নিশ্চিত করুন।","Confirm Baba Loknath image/idol and offerings.","बाबा लोकनाथ की तस्वीर/मूर्ति और भोग की तैयारी सुनिश्चित करें।"],["গোপালের মূর্তি, তুলসী, ফল ও ভোগ সম্পর্কে আলোচনা করুন।","Discuss Bal Gopal idol, tulsi, fruits and bhog.","बाल गोपाल की मूर्ति, तुलसी, फल और भोग पर चर्चा करें।"],["যন্ত্রপাতি পরিষ্কার রাখুন ও কারখানা বা কর্মস্থলের নিরাপদ পূজাস্থল নির্ধারণ করুন।","Clean equipment and arrange a safe worship area at the workplace.","मशीनें साफ रखें और कार्यस्थल पर सुरक्षित पूजा स्थान चुनें।"],["ঘট, হোমকুণ্ড, সমিধা ও ঘৃত সম্পর্কে পুরোহিতের সঙ্গে আলোচনা করুন।","Discuss ghat, homa kund, wood and ghee with the priest.","घट, हवन कुंड, समिधा और घी के बारे में पुरोहित से चर्चा करें।"],["নারায়ণের ছবি/শিলা, তুলসী ও শিরনির প্রস্তুতি নিশ্চিত করুন।","Confirm Narayana image or shila, tulsi and shinni offerings.","नारायण की प्रतिमा/शिला, तुलसी और प्रसाद की तैयारी सुनिश्चित करें।"],["প্রতিমা, ঘট, ফুল ও পূজার পৃথক পর্বের সামগ্রী আলোচনা করুন।","Discuss idol, ghat, flowers and materials for each ritual phase.","प्रतिमा, घट, फूल और पूजा के प्रत्येक चरण की सामग्री पर चर्चा करें।"],["আলপনা, লক্ষ্মী প্রতিমা বা ঘট, ফুল ও নৈবেদ্য প্রস্তুত করুন।","Prepare alpana, Lakshmi idol or ghat, flowers and offerings.","अल्पना, लक्ष्मी प्रतिमा या घट, फूल और भोग तैयार करें।"],["মা কালীর প্রতিমা বা ছবি এবং পরিবারের প্রথা অনুযায়ী নৈবেদ্য নিয়ে আলোচনা করুন।","Discuss Kali idol or image and offerings according to family tradition.","काली की प्रतिमा या चित्र और पारिवारिक परंपरा के अनुसार भोग पर चर्चा करें।"],["শিবলিঙ্গ, জল, বেলপাতা ও অভিষেক সামগ্রী নিশ্চিত করুন।","Confirm Shiva lingam, water, bel leaves and abhishek materials.","शिवलिंग, जल, बेलपत्र और अभिषेक सामग्री सुनिश्चित करें।"],["শিশুর আরাম, পরিচ্ছন্ন বাসন ও প্রথম অন্নের প্রস্তুতি নিয়ে আলোচনা করুন।","Discuss the baby's comfort, clean utensils and first-rice preparations.","शिशु की सुविधा, स्वच्छ बर्तन और प्रथम अन्न की तैयारी पर चर्चा करें।"],["প্রতিমা, ঘট, নবপত্রিকা এবং বহুদিনের পূজার পৃথক তালিকা নিন।","Request the separate day-by-day list for idol, ghat and Nabapatrika preparations.","प्रतिमा, घट और नवपत्रिका समेत प्रत्येक दिन की अलग सूची लें।"],["পিতৃপুরুষের তথ্য, তিল, কুশ ও পিণ্ডের সামগ্রী সম্পর্কে চূড়ান্ত নির্দেশ নিন।","Confirm ancestor details and the exact requirements for sesame, kusha and pinda.","पूर्वजों के विवरण, तिल, कुश और पिंड की आवश्यक सामग्री की पुष्टि करें।"],["লক্ষ্মী ও গণেশের প্রতিমা, ফুল, মিষ্টি এবং প্রয়োজন হলে হালখাতা নিয়ে আলোচনা করুন।","Discuss Lakshmi and Ganesh idols, flowers, sweets and Halkhata if relevant.","लक्ष्मी व गणेश की प्रतिमाएँ, फूल, मिठाई और आवश्यक हो तो बहीखाता तैयार करें।"],["চণ্ডীর গ্রন্থ, পরিষ্কার আসন ও পাঠের নির্ধারিত সময় নিয়ে আলোচনা করুন।","Discuss the Chandi scripture, clean seating and reading schedule.","चंडी ग्रंथ, स्वच्छ आसन और पाठ के समय पर चर्चा करें।"],["রাধাকৃষ্ণের ছবি/মূর্তি, ফুল ও আবিরের প্রস্তুতি নিশ্চিত করুন।","Confirm Radha-Krishna image/idols, flowers and abir.","राधा-कृष्ण की तस्वीर/प्रतिमा, फूल और अबीर की तैयारी सुनिश्चित करें।"],["শিবলিঙ্গ বা শিবের ছবি, জল, বেলপাতা ও ফুল প্রস্তুতির বিষয়ে আলোচনা করুন।","Discuss Shiva lingam or image, water, bel leaves and flowers.","शिवलिंग या शिव के चित्र, जल, बेलपत्र और फूल की तैयारी पर चर्चा करें।"],["বাসন্তী পূজার প্রতিমা, ঘট ও অনুষ্ঠানভেদে পৃথক ফর্দ নিন।","Request a ceremony-specific list for the Basanti idol and ghat.","बसंती प्रतिमा, घट और अनुष्ठान के अनुसार अलग सामग्री सूची लें।"]];
const FESTIVALS = [["2027-02-11",["সরস্বতী পূজা","Saraswati Puja","सरस्वती पूजा"],null],["2027-03-06",["মহাশিবরাত্রি","Maha Shivaratri","महाशिवरात्रि"],17],["2027-03-22",["দোল পূর্ণিমা","Dol Purnima","दोल पूर्णिमा"],16],["2027-04-15",["পয়লা বৈশাখ","Pohela Boishakh","पोइला बोइशाख"],14],["2027-10-05",["দুর্গা পূজা (ষষ্ঠী)","Durga Puja (Shashthi)","दुर्गा पूजा (षष्ठी)"],12],["2027-10-14",["কোজাগরী লক্ষ্মী পূজা","Kojagari Lakshmi Puja","कोजागरी लक्ष्मी पूजा"],8],["2027-10-28",["কালী পূজা","Kali Puja","काली पूजा"],9],["2027-11-07",["জগদ্ধাত্রী পূজা","Jagaddhatri Puja","जगद्धात्री पूजा"],7]];
// Per-location translations and FAQ are pre-rendered in HTML and hydrated consistently.
const cityConfig = JSON.parse(document.getElementById('location-data').textContent);
Object.assign(T, cityConfig.translations);
FAQS.splice(0, FAQS.length, ...cityConfig.faqs);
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

$$('img').forEach(img=>{if(img.complete && img.getAttribute('src') && !img.naturalWidth) img.closest('.img-wrap')?.classList.add('img-failed')});
/* Static images */
$$('img[data-img]').forEach(img => {
  const key = img.dataset.img;
  img.src = wm(IMAGES[key], key.startsWith('hero') ? 1920 : 1000);
  if (!key.startsWith('hero1')) img.loading = 'lazy';
  if(img.complete && !img.naturalWidth) img.closest('.img-wrap')?.classList.add('img-failed');
});

/* =====================================================================
   SERVICES (render once, text updated on language change)
   ===================================================================== */
const svcWrap = $('#servicesWrap'); // Pre-rendered service cards, hydrated in place.
function updateServicesText() {
  $$('.svc-card').forEach(card => {
    const s = SERVICES[+card.dataset.svc];
    const svcName=$('.svc-name', card); (svcName.querySelector('a')||svcName).textContent = s[2 + LI[lang]];
    $('.svc-desc', card).textContent = s[5 + LI[lang]];
    $('.svc-btn', card).textContent = t('svc_book');
  });
  // Footer links are pre-rendered, crawlable service URLs.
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
  if (target) { target.classList.add('open'); $('.faq-q',target).setAttribute('aria-expanded','true'); const a = $('.faq-a', target); a.style.maxHeight = a.scrollHeight + 'px'; }
}

/* =====================================================================
   GALLERY + LIGHTBOX
   ===================================================================== */
let galleryFilterValue='all',galleryVisible=Array.from({length:GAL_INITIAL},(_,i)=>i),galShown=GAL_INITIAL;
const galGrid=$('#galleryGrid'); let lbIdx=0,lbLastFocus=null;
const lb=$('#lightbox');
function galCaption(i){return SERVICES[GALLERY[i][1]][2+LI[lang]]}
function filteredGallery(){return GALLERY.map((g,i)=>i).filter(i=>galleryFilterValue==='all'||String(GALLERY[i][1])===galleryFilterValue)}
function bindGallery(){ $$('.g-item',galGrid).forEach(el=>{if(el.dataset.bound)return;el.dataset.bound='1';const b=$('button',el); if(b)b.addEventListener('click',()=>openLB(+el.dataset.idx));}) }
function loadGallery(count){
 const all=filteredGallery(),end=Math.min(galShown+count,all.length);
 for(let pos=galShown;pos<end;pos++){const i=all[pos],g=GALLERY[i],el=document.createElement('div');
 el.className='g-item img-wrap '+g[2];el.dataset.idx=i;el.style.animationDelay=((pos-galShown)*80)+'ms';
 el.innerHTML='<img src="'+wm(g[0],800)+'" alt="'+esc(galCaption(i))+'" loading="lazy"><div class="g-cap"><span class="g-cap-t">'+esc(galCaption(i))+'</span><i class="fa-solid fa-expand"></i></div><button type="button" aria-label="'+esc(galCaption(i))+'"></button>';galGrid.append(el);galleryVisible.push(i)}
 galShown=end;bindGallery();updateLoadMore()
}
function updateLoadMore(){const b=$('#loadMore');const done=galShown>=filteredGallery().length;b.disabled=done;b.style.opacity=done?.6:1;b.innerHTML='<i class="fa-solid fa-'+(done?'check':'rotate')+'"></i> <span>'+t(done?'no_more':'load_more')+'</span>';$('#galleryEmpty').hidden=galShown!==0}
$('#loadMore').addEventListener('click',()=>loadGallery(GAL_STEP));
function openLB(i){if(!galleryVisible.includes(i))return;lbLastFocus=document.activeElement;lbIdx=galleryVisible.indexOf(i);showLB();lb.classList.add('open');lb.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';$('#lbClose').focus()}
function showLB(){let n=galleryVisible[lbIdx];const img=$('#lbImg');img.style.visibility='visible';img.src=wm(GALLERY[n][0],1600);img.alt=galCaption(n);$('#lbCap').textContent=galCaption(n)+' · '+num(lbIdx+1)+' / '+num(galShown)}
function closeLB(){lb.classList.remove('open');lb.setAttribute('aria-hidden','true');document.body.style.overflow=$('#mobileNav').classList.contains('open')?'hidden':'';lbLastFocus?.focus()}
$('#lbClose').onclick=closeLB;
$('#lbPrev').onclick=e=>{e.stopPropagation();lbIdx=(lbIdx-1+galShown)%galShown;showLB()};
$('#lbNext').onclick=e=>{e.stopPropagation();lbIdx=(lbIdx+1)%galShown;showLB()};
$('#lbImg').addEventListener('error',()=>{$('#lbImg').style.visibility='hidden'});
lb.addEventListener('click',e=>{if(e.target===lb)closeLB()});
document.addEventListener('keydown',e=>{if(!lb.classList.contains('open'))return;if(e.key==='Escape')closeLB();if(e.key==='ArrowLeft')$('#lbPrev').click();if(e.key==='ArrowRight')$('#lbNext').click();if(e.key==='Tab'){const a=$$('.lb-btn',lb),first=a[0],last=a.at(-1);if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}}});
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
    state.slot = +b.dataset.slot; $('#fExactTime').value='';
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
function todayIST(){const p=Object.fromEntries(new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Kolkata',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date()).map(x=>[x.type,x.value]));return p.year+'-'+p.month+'-'+p.day}
function initCalendar(){
 const input=$('#fDate');input.min=todayIST();
 if(typeof flatpickr==='undefined'){input.type='date';input.style.display='';input.value=state.date;return}
 try{
  if(fp)fp.destroy();input.type='text';input.style.display='';
  const locale=(lang!=='en'&&flatpickr.l10ns?.[lang])?flatpickr.l10ns[lang]:'default';
  fp=flatpickr(input,{inline:true,minDate:todayIST(),dateFormat:'Y-m-d',disableMobile:true,defaultDate:state.date||null,locale,appendTo:$('.cal-wrap'),onChange:(d,str)=>{state.date=str;$('#pickedDate').textContent=fmtDate(str);$('#dateGroup').classList.remove('invalid')}});
  input.style.display='none';
 }catch(e){input.type='date';input.min=todayIST();input.style.display='';input.value=state.date;fp=null}
 $('#pickedDate').textContent=fmtDate(state.date)
}
$('#fDate').addEventListener('change',e=>{state.date=e.target.value;$('#pickedDate').textContent=fmtDate(state.date);$('#dateGroup').classList.remove('invalid')});
function bookingTimeValid(){if(!/^\d{4}-\d{2}-\d{2}$/.test(state.date)||state.date<todayIST())return false; const exact=$('#fExactTime').value;if(exact)return new Date(state.date+'T'+exact+':00+05:30').getTime()>Date.now();if(state.slot<0)return false;const end=['08:00','12:00','16:00','19:00','22:00','23:59'][state.slot];return new Date(state.date+'T'+end+':00+05:30').getTime()>Date.now()}
function toggleTypeFields() {
  const booking = state.type === 'booking';
  $$('.only-booking').forEach(el => el.style.display = booking ? '' : 'none');
  $$('.req-booking').forEach(el => el.style.display = booking ? '' : 'none');
  $$('.req-general').forEach(el => el.style.display = booking ? 'none' : '');
}
function setInvalid(el,bad){el.closest('.f-group').classList.toggle('invalid',bad);el.setAttribute('aria-invalid',String(bad));return !bad}
function cleanPhone(v) { let p = v.replace(/[০-৯]/g,c=>'০১২৩৪৫৬৭৮৯'.indexOf(c)).replace(/[०-९]/g,c=>'०१२३४५६७८९'.indexOf(c)).replace(/[^\d]/g, ''); if (p.length === 12 && p.startsWith('91')) p = p.slice(2); if (p.length === 11 && p.startsWith('0')) p = p.slice(1); return p; }
function validate(step) {
  let ok = true;
  if (step === 1) {
    ok = !!state.type; $('#typeGroup').classList.toggle('invalid', !ok);
  }
  if (step === 2) {
    ok = setInvalid($('#fName'), $('#fName').value.trim().length < 2) && ok;
    ok=setInvalid($('#fPhone'), !/^[+0-9০-৯०-९ ().-]+$/.test($('#fPhone').value.trim())||!/^[6-9]\d{9}$/.test(cleanPhone($('#fPhone').value)))&&ok;
    const em = $('#fEmail').value.trim();
    ok = setInvalid($('#fEmail'), em !== '' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)) && ok;
    ok = setInvalid($('#fAddress'), state.type === 'booking' && $('#fAddress').value.trim().length < 4) && ok;
  }
  if (step === 3) {
    if (state.type === 'booking') {
      ok = setInvalid($('#fService'), !$('#fService').value) && ok;
      const dOk = !!state.date && state.date>=todayIST(); $('#dateGroup').classList.toggle('invalid', !dOk); ok = dOk && ok;
      const tOk = bookingTimeValid(); $('#timeGroup').classList.toggle('invalid', !tOk); $('#timeGroup .err').textContent=(state.date&&state.slot>=0||$('#fExactTime').value)?t('invalidPast'):t('err_time'); ok = tOk && ok;
      setInvalid($('#fMessage'), false);
    } else {
      setInvalid($('#fService'), false);
      ok = setInvalid($('#fMessage'), $('#fMessage').value.trim().length < 3) && ok;
    }
  }
  if (!ok) {
    const firstBad = $('.f-step.active .invalid');
    if (firstBad) {firstBad.scrollIntoView({ behavior: 'smooth', block: 'center' });firstBad.querySelector('input:not([type=hidden]),select,textarea,button')?.focus({preventScroll:true})}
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
  rows.push([['পরিষেবার এলাকা','Enquiry area','सेवा क्षेत्र'][LI[lang]], cityConfig.names[LI[lang]]]);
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
  n=Math.max(1,Math.min(4,n));state.step = n;
  $$('.f-step').forEach(s => s.classList.toggle('active', +s.dataset.step === n));
  $$('.st').forEach(s => { const k = +s.dataset.st; s.classList.toggle('active', k === n); s.classList.toggle('done', k < n); });
  $('#stepFill').style.width = ((n - 1) / 3 * 84) + '%';
  $('#prevBtn').style.display = n > 1 ? '' : 'none';
  $('#nextBtn').style.display = n < 4 ? '' : 'none';
  $('#sendBtn').style.display = n === 4 ? '' : 'none';
  if (n === 3) { toggleTypeFields(); if (state.type === 'booking' && !fp) initCalendar(); }
  if (n === 4) {buildReview();$('#calendarSave').hidden=state.type!=='booking';$('#consentError').hidden=true}
}
$$('input[name="etype"]').forEach(r => r.addEventListener('change', () => {
  state.type = r.value; $('#typeGroup').classList.remove('invalid'); toggleTypeFields();
  setTimeout(() => { if (state.step === 1 || state.step === 4) goStep(2); }, 350);
}));
$('#nextBtn').addEventListener('click', () => { if (validate(state.step)) goStep(state.step + 1); });
$('#prevBtn').addEventListener('click', () => goStep(state.step - 1));
$$('.f-control').forEach(el => el.addEventListener('input', () => el.closest('.f-group').classList.remove('invalid')));
$('#fExactTime').addEventListener('input', () => {$('#timeGroup').classList.remove('invalid');if($('#fExactTime').value){state.slot=-1;renderSlots()}});
form.addEventListener('submit', e => {
  e.preventDefault();
  if(state.step<4){if(validate(state.step))goStep(state.step+1);return} if(!validate(1)){goStep(1);return} if(!validate(2)){goStep(2);validate(2);return} if(!validate(3)){goStep(3);validate(3);return} if(!$('#consent').checked){$('#consentError').hidden=false;$('#consent').focus();return}
  const head = state.type === 'booking' ? t('wa_head_booking') : t('wa_head_general');
  const body = collect().slice(1).map(r => `*${r[0]}:* ${r[1]}`).join('\n');
  const msg = `${head}\n\n${body}\n\n${t('wa_foot')}`;
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
  window.location.assign(url);
});

/* Book buttons: preselect booking + service, jump to form */
document.addEventListener('click', e => {
  const svcBtn = e.target.closest('[data-book-svc]');
  const bookBtn = e.target.closest('[data-book]');
  if (!svcBtn && !bookBtn) return;
  const radio = $('input[name="etype"][value="booking"]');
  radio.checked = true; state.type = 'booking'; toggleTypeFields();
  if (svcBtn) $('#fService').value = svcBtn.dataset.bookSvc;
  if(state.step!==2)goStep(2);
  closeMenu();
});

/* =====================================================================
   LANGUAGE
   ===================================================================== */
function applyLang(l) {
  lang = l;
  document.documentElement.lang = l;
  document.title = t('doc_title');
  $$('[data-i18n]').forEach(el => { const v = t(el.dataset.i18n); if (typeof v === 'string') el.innerHTML = v; });
  $$('[data-i18n-ph]').forEach(el => el.placeholder = t(el.dataset.i18nPh));
  $('#langLabel').textContent = { bn: 'বাংলা', en: 'English', hi: 'हिन्दी' }[l];
  $$('.lang-menu a').forEach(b => {b.classList.toggle('active',b.dataset.lang===l);if(b.dataset.lang===l)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')});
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
$('#langBtn').addEventListener('click',e=>{e.stopPropagation();langSwitch.classList.toggle('open');$('#langBtn').setAttribute('aria-expanded',String(langSwitch.classList.contains('open')))});
$$('.lang-menu a').forEach(b=>b.addEventListener('click',()=>langSwitch.classList.remove('open')));
document.addEventListener('click',e=>{if(!langSwitch.contains(e.target)){langSwitch.classList.remove('open');$('#langBtn').setAttribute('aria-expanded','false')}});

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
function openMenu(){mNav.classList.add('open');ov.classList.add('show');document.body.style.overflow='hidden';$('#menuToggle').setAttribute('aria-expanded','true');$('#menuClose').focus()}
function closeMenu(){const wasOpen=mNav.classList.contains('open');mNav.classList.remove('open');ov.classList.remove('show');$('#menuToggle').setAttribute('aria-expanded','false');if(!lb.classList.contains('open'))document.body.style.overflow='';if(wasOpen)$('#menuToggle').focus()}
$('#menuToggle').addEventListener('click', openMenu);
$('#menuClose').addEventListener('click', closeMenu);
ov.addEventListener('click', closeMenu);
$$('.mobile-nav a').forEach(a=>a.addEventListener('click',closeMenu));document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(mNav.classList.contains('open'))closeMenu();langSwitch.classList.remove('open');$('#langBtn').setAttribute('aria-expanded','false')}});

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
const Observer=window.IntersectionObserver||class{constructor(cb){this.cb=cb}observe(target){this.cb([{target,isIntersecting:true}])}unobserve(){}};
const navObs = new Observer(entries => {
  entries.forEach(en => {
    if (en.isIntersecting) {
      const id = ['process','puja-guides','festival-calendar'].includes(en.target.id)?'services':en.target.id==='community'?'gallery':en.target.id==='privacy'?'contact':en.target.id;
      $$('.nav a, .mobile-nav ul a').forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + id || (id==='contact' && (a.dataset.i18n==='nav_contact'||a.querySelector('[data-i18n=nav_contact]')))));
    }
  });
}, { rootMargin: '-45% 0px -50% 0px' });
sections.forEach(s => navObs.observe(s));

/* Counters */
const cObs = new Observer(entries => {
  entries.forEach(en => {
    if (!en.isIntersecting) return;
    const el = en.target, target = +el.dataset.target, suf = el.dataset.suffix || '';
    if(matchMedia('(prefers-reduced-motion: reduce)').matches){el.textContent=num(target)+suf;el.dataset.done='1';cObs.unobserve(el);return}
    const dur=1800,start=performance.now();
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
bindGallery();updateLoadMore();
goStep(1);
const requestedService=SLUGS.indexOf(new URLSearchParams(location.search).get('service'));
if(requestedService>=0){
 const radio=$('input[name="etype"][value="booking"]');
 radio.checked=true;state.type='booking';toggleTypeFields();$('#fService').value=String(requestedService);goStep(2);
}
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
    autoplay: matchMedia('(prefers-reduced-motion: reduce)').matches?false:{ delay:6000,disableOnInteraction:false,pauseOnMouseEnter:true },
    pagination: { el: '.hero-pagination', clickable: true },
    navigation: { nextEl: '.hero-next', prevEl: '.hero-prev' },
    keyboard: { enabled: true },
    on: { slideChange(sw) { $('#heroCur').textContent = String(sw.realIndex + 1).padStart(2, '0'); } }
  });
  // SERVICES – 5-6 in view, auto scroll 1 by 1, pause on hover, arrows
  new Swiper('.services-swiper', {
    loop: true, speed: 700, slidesPerView: 1.25, slidesPerGroup: 1, spaceBetween: 16, grabCursor: true,
    autoplay: matchMedia('(prefers-reduced-motion: reduce)').matches?false:{ delay:2200,disableOnInteraction:false,pauseOnMouseEnter:true },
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
if(typeof AOS!=='undefined'&&!matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.classList.add('aos-ready');AOS.init({duration:850,once:true,offset:60,easing:'ease-out-cubic'})}

/* Extra features: all visible content was pre-rendered by the static build. */
const extraRoot = document.documentElement.dataset.root || './';
const extraReduced = matchMedia('(prefers-reduced-motion: reduce)');
const lazyVideoConfig = []; // Add verified YouTube VIDEO IDs, with localized titles: {id:'...',title:['বাংলা','English','हिन्दी']}.
function announce(message){const el=$('#liveStatus'); el.textContent=message; el.classList.add('visible'); clearTimeout(announce.timer);announce.timer=setTimeout(()=>el.classList.remove('visible'),3000)}
function copyOrShare(url,title){if(navigator.share){navigator.share({title,url}).catch(e=>{if(e.name!=='AbortError')copyLink(url)});}else copyLink(url)}
function copyLink(url){if(navigator.clipboard&&window.isSecureContext){navigator.clipboard.writeText(url).then(()=>announce(t('copied'))).catch(()=>prompt(t('copyFallback'),url))}else prompt(t('copyFallback'),url)}
function urlShare(hash){return new URL(hash, location.href.split('#')[0]).href}
$('#shareSite').addEventListener('click',()=>copyOrShare(location.href.split('#')[0],document.title));
function setFilter(input,items,noResult){const query=input.value.trim().toLocaleLowerCase(); let count=0;items.forEach(el=>{const match=el.textContent.toLocaleLowerCase().includes(query);el.hidden=!match;if(match)count++});noResult.hidden=count>0}
$('#guideSearch').addEventListener('input',e=>setFilter(e.target,$$('.guide-card'),$('#guideEmpty')));
$('#faqSearch').addEventListener('input',e=>setFilter(e.target,$$('.faq-item'),$('#faqEmpty')));
function shareGuide(i){const card=$('#puja-'+SLUGS[i]);copyOrShare(urlShare('#'+card.id),SERVICES[i][2+LI[lang]])}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-guide-share]');if(b)shareGuide(+b.dataset.guideShare);
 const p=e.target.closest('[data-guide-print]');if(p){const card=$('#puja-'+SLUGS[+p.dataset.guidePrint]);card.open=true;document.body.classList.add('print-guide');card.classList.add('print-target');window.print();card.classList.remove('print-target');document.body.classList.remove('print-guide')}
 const w=e.target.closest('[data-guide-wa]');if(w){const i=+w.dataset.guideWa, msg=[SERVICES[i][2+LI[lang]],t('commonItems'),CHECKLIST[i][LI[lang]],t('checklistNote'),urlShare('#puja-'+SLUGS[i])].join('\n');window.open('https://wa.me/?text='+encodeURIComponent(msg),'_blank','noopener,noreferrer')}
});
function openGuideFromHash(){const id=location.hash.slice(1);if(id.startsWith('puja-')){const c=document.getElementById(id);if(c){c.open=true;c.hidden=false}}}
window.addEventListener('hashchange',openGuideFromHash);openGuideFromHash();
/* Gallery filter: retain original masonry layout and load-more behavior. */
const galFilter=$('#galleryFilter');
galFilter.addEventListener('change',()=>{galleryFilterValue=galFilter.value;galShown=0;galleryVisible=[];galGrid.innerHTML='';loadGallery(GAL_INITIAL)});
/* Upcoming festivals (calendar dates, never live availability). */
function tickCountdown(){
 const now=Date.now(),event=FESTIVALS.find(f=>new Date(f[0]+'T23:59:59+05:30').getTime()>=now);
 if(!event){$('#countdownName').textContent=t('calendarExpired');$('#countdownDigits').hidden=true;return}
 $('#countdownName').textContent=event[1][LI[lang]];
 const d=Math.max(0,Math.floor((new Date(event[0]+'T00:00:00+05:30').getTime()-now)/1000));
 const vals=[Math.floor(d/86400),Math.floor(d/3600)%24,Math.floor(d/60)%60,d%60];
 $$('#countdownDigits strong').forEach((x,i)=>x.textContent=num(String(vals[i]).padStart(2,'0')));
}
tickCountdown();setInterval(tickCountdown,1000);
function dlFile(filename,text,type){const blob=new Blob([text],{type}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=filename;a.click();setTimeout(()=>URL.revokeObjectURL(url),2000)}
function icsEscape(v){return String(v).replace(/\\/g,'\\\\').replace(/\r?\n/g,'\\n').replace(/;/g,'\\;').replace(/,/g,'\\,')}
$('#calendarSave').addEventListener('click',()=>{
 if(state.type!=='booking'||!state.date||!$('#fExactTime').value){announce(t('calendarNeed'));return}
 const start=new Date(state.date+'T'+$('#fExactTime').value+':00+05:30');if(!Number.isFinite(start.getTime())||start.getTime()<=Date.now()){announce(t('invalidPast'));return}
 const stamp=d=>d.toISOString().replace(/[-:]/g,'').replace(/\.\d{3}/,'');
 const text=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Bagchi.org//Puja Booking//EN','BEGIN:VEVENT','UID:'+Date.now()+'@bagchi.org','DTSTAMP:'+stamp(new Date()),'DTSTART:'+stamp(start),'SUMMARY:'+icsEscape(t('calendarLabel')+' — '+serviceName()),'DESCRIPTION:'+icsEscape(t('requestOnly')),'STATUS:TENTATIVE','END:VEVENT','END:VCALENDAR'].join('\r\n')+'\r\n';
 dlFile('puja-request.ics',text,'text/calendar;charset=utf-8');
});
/* Verified actual video IDs can be configured without loading any player initially. */
if(lazyVideoConfig.length){
 $('#videoEmpty').hidden=true;
 for(const v of lazyVideoConfig){
 if(!/^[\w-]{11}$/.test(v.id))continue;
 const card=document.createElement('div');card.className='extra-card';const name=document.createElement('h3');name.textContent=v.title[LI[lang]];card.append(name);
 const button=document.createElement('button');button.type='button';button.className='btn btn-primary';button.textContent='▶ '+v.title[LI[lang]];
 button.addEventListener('click',()=>{const iframe=document.createElement('iframe');iframe.src='https://www.youtube-nocookie.com/embed/'+v.id;iframe.title=v.title[LI[lang]];iframe.loading='lazy';iframe.allowFullscreen=true;iframe.referrerPolicy='strict-origin-when-cross-origin';button.replaceWith(iframe)});
 card.append(button);$('#videoGrid').append(card);
 }
}
const themeButton=$('#themeToggle');function syncThemeAria(){themeButton.setAttribute('aria-pressed',String(document.documentElement.dataset.theme==='dark'))}themeButton.addEventListener('click',syncThemeAria);syncThemeAria();
/* Pause both carousels for users who prefer not to have an automatic moving interface. */
function installPause(selector,btnSel){const button=$(btnSel),swiper=$(selector)?.swiper;if(!button||!swiper?.autoplay){if(button)button.hidden=true;return}
 let paused=extraReduced.matches;if(paused)swiper.autoplay.stop();function sync(){button.setAttribute('aria-pressed',String(paused));button.setAttribute('aria-label',t(paused?'resume':'pause'));button.innerHTML='<i class="fa-solid fa-'+(paused?'play':'pause')+'"></i>'}
 button.addEventListener('click',()=>{paused=!paused;paused?swiper.autoplay.stop():swiper.autoplay.start();sync()});sync();
}
installPause('.hero-swiper','#heroPause');installPause('.services-swiper','#svcPause');
/* Optional analytics: set a real GA4 measurement ID, only after updating your privacy notice and consent requirements. */
const GA4_ID=''; 
if(/^G-[A-Z0-9]+$/.test(GA4_ID)){
 const ga=document.createElement('script');ga.async=true;ga.src='https://www.googletagmanager.com/gtag/js?id='+encodeURIComponent(GA4_ID);document.head.append(ga);
 window.dataLayer=window.dataLayer||[];function gtag(){window.dataLayer.push(arguments)}gtag('js',new Date());gtag('config',GA4_ID,{anonymize_ip:true});
}
/* Keep an expanded FAQ readable after viewport changes and open privacy terms from deep links. */
function refreshOpenFAQs(){for(const el of $$('.faq-item.open')){const a=$('.faq-a',el);a.style.maxHeight=a.scrollHeight+'px'}}
window.addEventListener('resize',refreshOpenFAQs,{passive:true});
document.fonts?.ready.then(refreshOpenFAQs);
document.addEventListener('click',e=>{if(e.target.closest('a[href="#privacy"]'))$('#privacy details').open=true});
$('#consent').addEventListener('change',()=>{$('#consentError').hidden=true});
