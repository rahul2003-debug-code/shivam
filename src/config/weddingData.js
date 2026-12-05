// Centralized Wedding Configuration for Shivam Shukla & Purnima Pandey
// Built from physical wedding card & couple photos

export const BASE_URL = import.meta.env.BASE_URL || '/';
const BASE = (import.meta.env.BASE_URL || '/').replace(/\/+$/, '') + '/';

export const WEDDING_DATA = {
  couple: {
    groom: {
      firstName: 'शिवम',
      fullName: 'चि० शिवम शुक्ला',
      nameEn: 'Shivam Shukla',
      title: 'वर (दूल्हा)',
      badge: 'वर (दूल्हा) • Groom',
      parentsLabel: 'S/o Mrs. Sarita Shukla & Mr. Pramod Kumar Shukla',
      parents: 'श्रीमती सरिता शुक्ला एवं श्री प्रमोद कुमार शुक्ला',
      sender: 'श्री विनोद शुक्ला (Mr. Vinod Shukla)',
      address: 'नकहा रेलवे स्टेशन रोड, बरगदवा, गोरखपुर (उ. प्र.)',
      addressEn: 'Nakaha Railway Station Road, Bargadwa, Gorakhpur',
      photo: `${BASE}images/groom.jpg`,
      quote: 'दो दिलों का पावन संगम, प्रेम, विश्वास और मर्यादा का अटूट बंधन।'
    },
    bride: {
      firstName: 'पूर्णिमा',
      fullName: 'आयु० पूर्णिमा पाण्डेय',
      nameEn: 'Purnima Pandey',
      title: 'वधू (दुल्हन)',
      badge: 'वधू (दुल्हन) • Bride',
      parentsLabel: 'D/o Mrs. Mithlesh Pandey & Mr. Dayanand Pandey',
      parents: 'श्रीमती मिथिलेश पाण्डेय एवं श्री दयानंद पाण्डेय',
      address: 'अम्बेडकर तिराहा, आनन्द नगर, महाराजगंज (उ. प्र.)',
      addressEn: 'Ambedkar Tiraha, Anand Nagar, Maharajganj',
      photo: `${BASE}images/bride-portrait.jpg`,
      quote: 'सात फेरों के संग नई शुरुआत, जीवन भर का अटूट साथ और शुभाशीर्वाद।'
    }
  },

  invitationHeader: {
    mangalAmantran: '॥ मंगल आमंत्रण ॥',
    ganeshMantra: '॥ श्री गणेशाय नमः ॥',
    ganeshDoha: 'वक्रतुण्ड महाकाय सूर्यकोटि समप्रभः ।\nनिर्विघ्नं कुरु मे देव सर्व कार्येषु सर्वदा ॥',
    ganeshSecondDoha: 'विघ्न हरण मंगल करण श्री गणपति महाराज ।\nप्रथम निमंत्रण आपको पूरण करियो काज ॥',
    welcomeText: 'Celebrating Love and Happiness — आप सपरिवार सादर आमंत्रित हैं',
    sadaMangalam: '॥ सदा मंगलम् ॥'
  },

  invitationBody: {
    bondTitle: '॥ शुभ परिणय बंधन ॥',
    coupleNames: 'शिवम संग पूर्णिमा',
    coupleSubtitle: 'Shivam weds Purnima',
    tagline: 'Celebrating Love and Happiness',
    opening: 'श्रीमती सरिता शुक्ला एवं श्री प्रमोद कुमार शुक्ला (Mrs. Sarita Shukla & Mr. Pramod Kumar Shukla)',
    requestMessage:
      'आप सभी स्नेही स्वजनों एवं मित्रों से सविनय अनुरोध करते हैं कि हमारे प्रिय सुपुत्र चि० शिवम शुक्ला एवं आयु० पूर्णिमा पाण्डेय के शुभ विवाह समारोह (शुक्रवार, 11 दिसम्बर 2026) में सपरिवार पधारकर वर-वधू को अपना स्नेह एवं शुभाशीर्वाद प्रदान करें।',
    requestMessageEn:
      'Request the honour of your presence and blessings on the auspicious occasion of the Wedding Ceremony of their beloved son Shivam Shukla with Purnima Pandey.',
    specialNote:
      'बारात हमारे निवास स्थान (नकहा रेलवे स्टेशन रोड, बरगदवा, गोरखपुर) से अपराह्न 3:00 बजे अपेक्षा पैलेस, बरधैया बाजार, महाराजगंज रोड, फरेंदा के लिए प्रस्थान करेगी तथा वहाँ से कृष्णा पैलेस पहुँचेगी।',
    specialNoteEn:
      'Barat will depart from our residence to Apeksha Palace, Bardhaiya Bazar, Maharajganj Road, Pharenda at 3:00 p.m. and will proceed to Krishna Palace.',
    invitedBy: 'R.S.V.P. : श्री प्रमोद कुमार शुक्ला • From : श्री विनोद शुक्ला',
    shayariAagrah: {
      title: ':: स्नेह भरा विशेष आग्रह ::',
      line1: 'भूल न जाना शादी का Date, आना मेरे Gate,',
      line2: 'शिवम की शादी है, हम करेंगे आपका Wait......'
    }
  },

  events: [
    {
      id: 'haldi-sangeet',
      badge: 'कार्यक्रम 1 • Programme',
      title: 'शुभ हल्दी एवं संगीत (Haldi / Sangeet)',
      date: '10 दिसम्बर 2026',
      fullDate: 'गुरुवार, 10 दिसम्बर 2026 (Thursday, 10th December 2026)',
      day: 'गुरुवार',
      time: 'शुभ पारिवारिक उत्सव',
      location: 'निवास स्थान: नकहा रेलवे स्टेशन रोड, बरगदवा, गोरखपुर',
      description:
        'हल्दी के पावन रंग, मंगल गीतों की मधुर गूँज एवं संगीत संध्या के साथ वैवाहिक उत्सव का शुभारंभ।',
      symbol: '🌼',
      isHighlight: false,
      calendarEvent: {
        title: 'शिवम संग पूर्णिमा - शुभ हल्दी एवं संगीत',
        start: '20261210T110000',
        end: '20261210T210000',
        location: 'नकहा रेलवे स्टेशन रोड, बरगदवा, गोरखपुर'
      }
    },
    {
      id: 'wedding',
      badge: 'कार्यक्रम 2 • मुख्य विवाह',
      title: 'शुभ विवाह (Wedding Ceremony)',
      date: '11 दिसम्बर 2026',
      fullDate: 'शुक्रवार, 11 दिसम्बर 2026 (Friday, 11th December 2026)',
      day: 'शुक्रवार',
      time: 'रात्रि 8:00 बजे से (8:00 p.m. onwards)',
      location: 'कृष्णा पैलेस, प्रेम पोखरा रोड, आनन्द नगर, महाराजगंज',
      description:
        'पवित्र अग्नि के समक्ष जयमाला, पाणिग्रहण संस्कार, सात फेरे एवं प्रीतिभोज।',
      specialNotice:
        'बारात प्रस्थान: अपराह्न 3:00 बजे निवास स्थान से अपेक्षा पैलेस (बरधैया बाजार, फरेंदा) होते हुए कृष्णा पैलेस।',
      symbol: '💍',
      isHighlight: true,
      calendarEvent: {
        title: 'शिवम संग पूर्णिमा - शुभ विवाह (Wedding)',
        start: '20261211T200000',
        end: '20261212T040000',
        location: 'Krishna Palace, Prem Pokhra Road, Anand Nagar, Maharajganj'
      }
    },
    {
      id: 'vidaai',
      badge: 'कार्यक्रम 3 • मंगल विदाई',
      title: 'शुभ विदाई (Vidaai)',
      date: '12 दिसम्बर 2026',
      fullDate: 'शनिवार, 12 दिसम्बर 2026 (Saturday, 12th December 2026)',
      day: 'शनिवार',
      time: 'प्रातः काल (Early Morning)',
      location: 'कृष्णा पैलेस, आनन्द नगर, महाराजगंज',
      description:
        'स्नेह, भावुक पलों और बड़े-बुजुर्गों के असीम शुभाशीर्वाद के साथ नवदम्पति की मंगलमय विदाई।',
      symbol: '🌸',
      isHighlight: false,
      calendarEvent: {
        title: 'शिवम संग पूर्णिमा - शुभ विदाई (Vidaai)',
        start: '20261212T060000',
        end: '20261212T100000',
        location: 'Krishna Palace, Prem Pokhra Road, Anand Nagar, Maharajganj'
      }
    }
  ],

  venue: {
    name: 'कृष्णा पैलेस (Krishna Palace)',
    locationDetails: 'प्रेम पोखरा रोड, आनन्द नगर, महाराजगंज (उ. प्र.)',
    locationDetailsEn: 'Prem Pokhra Road, Anand Nagar, Maharajganj',
    shortCity: 'आनन्द नगर, महाराजगंज',
    mapsQuery: 'Krishna Palace Prem Pokhra Road Anand Nagar Maharajganj',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Krishna+Palace+Prem+Pokhra+Road+Anand+Nagar+Maharajganj',
    baratHaltName: 'अपेक्षा पैलेस (Apeksha Palace)',
    baratHaltDetails: 'बरधैया बाजार, महाराजगंज रोड, फरेंदा (अपराह्न 3:00 बजे)',
    baratHaltMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Apeksha+Palace+Bardhaiya+Bazar+Pharenda+Maharajganj',
    venueNote:
      'समस्त वैवाहिक कार्यक्रम कृष्णा पैलेस, प्रेम पोखरा रोड, आनन्द नगर, महाराजगंज में सम्पन्न होंगे।',
    directionsNote:
      'बारात हमारे निवास स्थान (नकहा रेलवे स्टेशन रोड, बरगदवा, गोरखपुर) से अपराह्न 3:00 बजे अपेक्षा पैलेस, बरधैया बाजार, फरेंदा पहुँचेगी और वहाँ से कृष्णा पैलेस के लिए प्रस्थान करेगी।'
  },

  family: {
    darshanabhilashiTitle: '॥ दर्शनाभिलाषी / Compliments From ॥',
    darshanabhilashiFamily: 'शुक्ला परिवार एवं समस्त मित्रगण',
    darshanabhilashi: [
      'रमेश शुक्ला (Ramesh Shukla)',
      'मनोज (Manoj)',
      'राकेश (Rakesh)',
      'मनीष (Manish)',
      'विवान (Vivaan)',
      'वेदांश शुक्ला (Vedaansh Shukla)',
      'एवं समस्त शुक्ला परिवार (Shukla Family)'
    ],
    vineet: {
      rsvpName: 'श्री प्रमोद कुमार शुक्ला (Mr. Pramod Kumar Shukla)',
      name: 'श्री प्रमोद कुमार शुक्ला एवं श्री विनोद शुक्ला',
      fromName: 'श्री विनोद शुक्ला (Mr. Vinod Shukla)',
      address: 'नकहा रेलवे स्टेशन रोड, बरगदवा, गोरखपुर (उ. प्र.)'
    },
    contacts: [
      {
        name: 'पारिवारिक संपर्क — 1 (गोरखपुर)',
        number: '8303270935',
        displayNumber: '+91 83032 70935',
        label: 'मुख्य संपर्क एवं स्वागत'
      },
      {
        name: 'पारिवारिक संपर्क — 2 (गोरखपुर)',
        number: '8081798075',
        displayNumber: '+91 80817 98075',
        label: 'अतिथि सत्कार एवं बारात'
      },
      {
        name: 'पारिवारिक संपर्क — 3 (गोरखपुर)',
        number: '9628684030',
        displayNumber: '+91 96286 84030',
        label: 'वैवाहिक व्यवस्था एवं मार्गदर्शन'
      }
    ]
  },

  momentsGallery: [
    {
      id: 'couple-moments',
      title: 'शिवम एवं पूर्णिमा — मधुर स्मृतियाँ',
      subtitle: 'Forever Together • लवेंडर व आइवरी परिधान में युगल झलक',
      src: `${BASE}images/couple-collage.jpg`,
      aspect: 'portrait'
    },
    {
      id: 'family-blessing',
      title: 'समारोह की पावन पारिवारिक छवि',
      subtitle: 'Family & Elders Blessings • परिवारजनों के साथ शुभ क्षण',
      src: `${BASE}images/family-stage.jpg`,
      aspect: 'landscape'
    }
  ],

  scannedCards: [
    {
      id: 'envelope-front',
      shortLabel: 'लिफाफा (मुख्य)',
      name: 'शुभ विवाह निमंत्रण लिफाफा (Front Cover)',
      description: '11 Dec 2026 • Shivam weds Purnima — Celebrating Love and Happiness',
      src: `${BASE}images/card-envelope-front.jpg`
    },
    {
      id: 'gatefold',
      shortLabel: 'शाही आवरण',
      name: 'स्वर्ण मुकुट आवरण (Purnima Weds Shivam)',
      description: 'गोल्डन क्रेस्ट गेटफोल्ड कवर — Purnima Weds Shivam',
      src: `${BASE}images/card-gatefold.jpg`
    },
    {
      id: 'invitation',
      shortLabel: 'निमंत्रण पत्र',
      name: 'मुख्य विवाह निमंत्रण पत्र (Wedding Ceremony)',
      description: 'वर-वधू, माता-पिता, दर्शनाभिलाषी एवं R.S.V.P. विवरण',
      src: `${BASE}images/card-invitation.jpg`
    },
    {
      id: 'programme',
      shortLabel: 'कार्यक्रम',
      name: 'मांगलिक कार्यक्रम एवं स्थल (Programme)',
      description: 'हल्दी/संगीत (10 Dec), विवाह (11 Dec), विदाई (12 Dec) एवं कृष्णा पैलेस',
      src: `${BASE}images/card-programme.jpg`
    },
    {
      id: 'envelope-back',
      shortLabel: 'प्रेषक पृष्ठ',
      name: 'प्रेषक विवरण (From: Mr. Vinod Shukla)',
      description: 'नकहा रेलवे स्टेशन रोड, बरगदवा, गोरखपुर • मो. 8303270935, 8081798075, 9628684030',
      src: `${BASE}images/card-envelope-back.jpg`
    }
  ],

  musicTracks: [
    {
      id: 'hamari-shaadi',
      title: 'हमारी शादी में... (विवाह स्पेशल)',
      artist: 'Vivah Special Song',
      src: `${BASE}audio/hamari-shaadi-mein.mp3`
    },
    {
      id: 'shehnai',
      title: 'शुभ विवाह मंगल शहनाई',
      artist: 'Royal Wedding Shehnai',
      src: `${BASE}audio/wedding-song.mp3`
    }
  ],

  weddingTimestamp: new Date('2026-12-11T20:00:00+05:30').getTime(),
  websiteUrl: 'https://rahul2003-debug-code.github.io/shivam/'
};
