const f = (mr, en, sample = '') => ({ id: en, mr, en, value: '', sample });
export const SECTIONS = [
  { id: 'personal', mr: 'वैयक्तिक माहिती', en: 'Personal Details', fields: [
    f('नाव','Name','Miss Sneha Suresh Patil'), f('जन्म तारीख','Date of Birth','12 March 1998'), f('जन्म वेळ','Birth Time','7:45 AM'),
    f('जन्म ठिकाण','Birth Place','Pune'), f('रास','Rashi','Virgo'), f('नक्षत्र','Nakshatra','Hasta'), f('गण','Gan','Deva'), f('नाडी','Nadi','Adi'),
    f('देवक','Devak','Panchpallav'), f('कुलदैवत','Kuldaivat','Khandoba, Jejuri'), f('धर्म / जात','Religion / Caste','Hindu - Maratha'),
    f('उंची','Height','5 ft 4 in'), f('वर्ण','Complexion','Fair'), f('रक्तगट','Blood Group','B+'),
    f('शिक्षण','Education','B.E. (Computer)'), f('नोकरी / व्यवसाय','Occupation','Software Engineer'), f('वार्षिक उत्पन्न','Annual Income','₹8 lakh') ] },
  { id: 'family', mr: 'कौटुंबिक माहिती', en: 'Family Details', fields: [
    f('वडिलांचे नाव','Father','Mr. Suresh Patil'), f('वडिलांचा व्यवसाय','Father’s Occupation','Teacher'), f('आईचे नाव','Mother','Mrs. Sunita Patil'),
    f('भाऊ','Brothers','1 (Unmarried)'), f('बहीण','Sisters','1 (Married)'), f('मामा','Maternal Uncle','Mr. Vijay Jadhav, Satara'), f('नातेसंबंध','Relatives','Jadhav, Shinde, More') ] },
  { id: 'contact', mr: 'संपर्क', en: 'Contact', fields: [
    f('पत्ता','Address','Kothrud, Pune - 411038'), f('मोबाईल','Mobile','98XXXXXX10'), f('अपेक्षा','Expectations','Educated and well mannered') ] },
];
export const MANTRAS = ['॥ श्री गणेशाय नमः ॥','॥ श्री गजानन प्रसन्न ॥','॥ श्री स्वामी समर्थ ॥','॥ जय भवानी ॥','ॐ',''];
