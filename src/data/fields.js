const f = (mr, en, sample = '') => ({ id: en, mr, en, value: '', sample });
export const marathiTitle = (title) =>
  typeof title === 'string' && title.trim().toLowerCase() === 'marriage biodata' ? 'परिचयपत्र' : title;
export const SECTIONS = [
  { id: 'personal', mr: 'वैयक्तिक माहिती', en: 'Personal Details', fields: [
    f('नाव','Name','कु. स्नेहा सुरेश पाटील'), f('जन्म तारीख','Date of Birth','१२ मार्च १९९८'), f('जन्म वेळ','Birth Time','सकाळी ७:४५'),
    f('जन्म ठिकाण','Birth Place','पुणे'), f('रास','Rashi','कन्या'), f('नक्षत्र','Nakshatra','हस्त'), f('गण','Gan','देव'), f('नाडी','Nadi','आद्य'),
    f('देवक','Devak','पंचपल्लव'), f('कुलदैवत','Kuldaivat','खंडोबा, जेजुरी'), f('धर्म / जात','Religion / Caste','हिंदू - मराठा'),
    f('उंची','Height','५ फूट ४ इंच'), f('वर्ण','Complexion','गोरा'), f('रक्तगट','Blood Group','बी पॉझिटिव्ह'),
    f('शिक्षण','Education','संगणक अभियांत्रिकी पदवी'), f('नोकरी / व्यवसाय','Occupation','सॉफ्टवेअर अभियंता'), f('वार्षिक उत्पन्न','Annual Income','८ लाख रुपये') ] },
  { id: 'family', mr: 'कौटुंबिक माहिती', en: 'Family Details', fields: [
    f('वडिलांचे नाव','Father','श्री. सुरेश पाटील'), f('वडिलांचा व्यवसाय','Father’s Occupation','शिक्षक'), f('आईचे नाव','Mother','सौ. सुनीता पाटील'),
    f('भाऊ','Brothers','१ (अविवाहित)'), f('बहीण','Sisters','१ (विवाहित)'), f('मामा','Maternal Uncle','श्री. विजय जाधव, सातारा'), f('नातेसंबंध','Relatives','जाधव, शिंदे, मोरे') ] },
  { id: 'contact', mr: 'संपर्क', en: 'Contact', fields: [
    f('पत्ता','Address','कोथरूड, पुणे - ४११०३८'), f('मोबाईल','Mobile','९८००००००१०'), f('अपेक्षा','Expectations','सुशिक्षित आणि सुसंस्कृत') ] },
];
const sampleById = new Map(SECTIONS.flatMap(section => section.fields).map(field => [field.id, field.sample]));
export const marathiSample = (field) => sampleById.get(field.id) ?? field.sample;
export const marathiSampleValue = (field) =>
  field.sample && field.value === field.sample ? marathiSample(field) : field.value;
export const MANTRAS = ['॥ श्री गणेशाय नमः ॥','॥ श्री गजानन प्रसन्न ॥','॥ श्री स्वामी समर्थ ॥','॥ जय भवानी ॥','ॐ',''];
