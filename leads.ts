import { initializeApp } from 'firebase/app';
import { getFirestore, collection, addDoc, getDocs } from 'firebase/firestore';
import axios from 'axios';

const firebaseConfig = {
  apiKey: "YOUR_FIREBASE_API_KEY",
  authDomain: "YOUR_FIREBASE_AUTH_DOMAIN",
  projectId: "YOUR_FIREBASE_PROJECT_ID",
  storageBucket: "YOUR_FIREBASE_STORAGE_BUCKET",
  messagingSenderId: "YOUR_FIREBASE_SENDER_ID",
  appId: "YOUR_FIREBASE_APP_ID"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export async function handler(req: Request) {
  const leadsRef = collection(db, 'leads');

  if (req.method === 'POST') {
    const data = await req.json();

    const enriched = await axios.get(`https://person.clearbit.com/v2/people/find?email=${data.email}`, {
      headers: { Authorization: `Bearer YOUR_CLEARBIT_API_KEY` },
    }).then(res => res.data).catch(() => null);

    const leadScore = enriched?.employment?.name ? 90 : 50;

    const enrichedData = {
      ...data,
      enriched,
      leadScore,
    };

    await addDoc(leadsRef, enrichedData);

    if (leadScore >= 80) {
      console.log(`High-value lead added: ${enrichedData.name}`);
      await axios.post('https://api.sendgrid.com/v3/mail/send', {
        personalizations: [{
          to: [{ email: enrichedData.email }],
          subject: 'Thank you for your interest!'
        }],
        from: { email: 'noreply@lynqbot.com' },
        content: [{ type: 'text/plain', value: `Hi ${enrichedData.name}, thanks for your interest. Our team will follow up shortly.` }]
      }, {
        headers: {
          Authorization: `Bearer YOUR_SENDGRID_API_KEY`,
          'Content-Type': 'application/json'
        }
      });
    }

    return new Response(JSON.stringify({ status: 'added' }), { status: 200 });
  }

  if (req.method === 'GET') {
    const snapshot = await getDocs(leadsRef);
    const leads = snapshot.docs.map(doc => doc.data());
    return new Response(JSON.stringify(leads), { status: 200 });
  }

  return new Response('Method Not Allowed', { status: 405 });
}